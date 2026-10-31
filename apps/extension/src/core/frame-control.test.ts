import { afterEach, expect, it, vi } from 'vitest';
import type { ControlCommand, Presentation } from '@ghostpair/protocol';
import { FrameControl } from './frame-control';
import { pageMessages } from './page-messages';

function event() {
  const listeners: ((value: any) => void)[] = [];
  return { addListener: (fn: (value: any) => void) => listeners.push(fn), emit: (value: any) => listeners.forEach(fn => fn(value)) };
}
const p: Presentation = { captureId: 'capture', tabId: 12, documentId: 'root', generation: 3, viewportWidth: 900, viewportHeight: 700, offsetLeft: 0, offsetTop: 0, scale: 1 };
function harness() {
  const frame = (frameId: number, documentId: string, parentFrameId = 0, parentDocumentId = 'root') => ({ frameId, documentId, parentFrameId, parentDocumentId, documentLifecycle: 'active', url: 'https://identical.example/child' });
  const topology = [frame(0, 'root', -1, ''), frame(1, 'a'), frame(2, 'b'), frame(3, 'nested', 2, 'b')];
  const indices = new Map([['a', 0], ['b', 1], ['nested', 0]]);
  const routes = new Map<string, { index: number; x?: number; y?: number }>([['root', { index: 1, x: 0.5, y: 0.25 }], ['b', { index: 0, x: 0.25, y: 0.5 }]]);
  const operations: { id: string; message: any }[] = [];
  const prepared = new Map<string, any>();
  const committed: { id: string; command: any }[] = [];
  const navigation = { onBeforeNavigate: event(), onCommitted: event(), onErrorOccurred: event(), onCompleted: event(), getAllFrames: vi.fn(async () => topology.map(f => ({ ...f }))) };
  const sendMessage = vi.fn(async (_tab: number, message: any, target: { documentId: string }): Promise<any> => {
    const id = target.documentId; operations.push({ id, message });
    if (message.operation === 'describe') return { ok: true, index: indices.get(id), viewportWidth: 200, viewportHeight: 100 };
    if (message.operation === 'prepare') { prepared.set(id, message.command); return { ok: true, token: `token-${id}`, child: routes.get(id) }; }
    if (message.operation === 'commit') committed.push({ id, command: prepared.get(id) });
    if (message.operation === 'command') committed.push({ id, command: message.command });
    return { ok: true };
  });
  const scripting = { executeScript: vi.fn(async (args: any) => [{ documentId: args.target.documentIds[0], result: {} }]) };
  vi.stubGlobal('chrome', { webNavigation: navigation, tabs: { sendMessage }, scripting });
  let usable = true;
  const error = vi.fn();
  const control = new FrameControl(() => usable, error);
  const input = (type = 'pointer', extras: object = {}): any => type === 'pointer' ? { ...p, controlRevision: 0, type, event: 'down', x: 450, y: 175, button: 'left', buttons: 1, modifiers: 0, clickCount: 1, ...extras } : { ...p, controlRevision: 0, type, text: 'hello', ...extras };
  const key = (event: 'down' | 'up', extras: object = {}): Extract<ControlCommand, { type: 'key' }> => ({ ...p, type: 'key', controlRevision: 0, event, key: 'Shift', code: 'ShiftLeft', keyCode: 16, modifiers: 8, repeat: false, ...extras });
  const live = { mode: 'live' as const, revision: 0, preferences: { notices: false, clickAnimations: true, showInteractions: true, showHostPanel: true, text: { duration: 'persistent' as const, seconds: 10 }, other: { duration: 'persistent' as const, seconds: 3 }, accentColor: '#7871e8' } };
  void control.configure(live);
  return { control, topology, frame, routes, indices, operations, committed, sendMessage, scripting, navigation, input, key, error, disable: () => { usable = false; } };
}
afterEach(() => vi.unstubAllGlobals());

it('localizes authorized frames without releasing held input or changing control revisions', async () => {
  const h = harness(); await h.control.bind(p);
  await h.control.execute(h.input()); await h.control.execute(h.key('down'));
  h.operations.length = 0;
  const messages = pageMessages('es');
  await h.control.setLanguage(messages);
  expect(h.operations.map(entry => entry.id).sort()).toEqual(['a', 'b', 'nested', 'root']);
  expect(h.operations.every(entry => entry.message.operation === 'localize' && entry.message.controlRevision === 0 && entry.message.messages === messages)).toBe(true);
  await h.control.execute(h.input('pointer', { event: 'up', buttons: 0 }));
  await h.control.execute(h.key('up'));
  expect(h.committed.slice(-2).map(entry => [entry.id, entry.command.event])).toEqual([['nested', 'up'], ['nested', 'up']]);
  await h.control.clear();
});

it('keeps preview expiry deadlines when the language changes', async () => {
  vi.useFakeTimers();
  try {
    const h = harness(); await h.control.bind(p); h.routes.clear();
    await h.control.configure({ mode: 'visual', revision: 1, preferences: { notices: false, clickAnimations: true, showInteractions: true, showHostPanel: true, text: { duration: 'temporary', seconds: 1 }, other: { duration: 'persistent', seconds: 3 }, accentColor: '#7871e8' } });
    const original = h.sendMessage.getMockImplementation()!;
    h.sendMessage.mockImplementation(async (...args) => ({ ...await original(...args), ...(args[1].operation === 'commit' ? { visualActivity: { category: 'text', kind: 'typing' } } : {}) }));
    await h.control.execute({ ...h.input('text'), controlRevision: 1 });
    h.operations.length = 0;
    await vi.advanceTimersByTimeAsync(300);
    await h.control.setLanguage(pageMessages('es'));
    await vi.advanceTimersByTimeAsync(699);
    expect(h.operations.some(entry => entry.message.operation === 'visual.clear')).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(h.operations.filter(entry => entry.message.operation === 'visual.clear')).toHaveLength(4);
    await h.control.clear();
  } finally { vi.useRealTimers(); }
});

it('applies the latest language after a delayed child injection', async () => {
  const h = harness(), entered = Promise.withResolvers<void>(), gate = Promise.withResolvers<void>();
  const original = h.scripting.executeScript.getMockImplementation()!;
  h.scripting.executeScript.mockImplementation(async (...args) => { entered.resolve(); await gate.promise; return original(...args); });
  const binding = h.control.bind(p); await entered.promise;
  const messages = pageMessages('es'); await h.control.setLanguage(messages);
  gate.resolve(); await binding;
  expect(h.operations.filter(entry => entry.message.operation === 'localize').map(entry => entry.id).sort()).toEqual(['a', 'b', 'nested', 'root']);
  expect(h.operations.every(entry => entry.message.operation !== 'localize' || entry.message.messages === messages)).toBe(true);
  await h.control.clear();
});

it.each(['discovery', 'rebind'])('reconciles repeated configuration changes during child %s', async path => {
  const h = harness();
  if (path === 'rebind') await h.control.bind(p);
  const next = path === 'rebind' ? { ...p, generation: p.generation + 1 } : p;
  const entered = Promise.withResolvers<void>(), injected = Promise.withResolvers<void>();
  const configuring = Promise.withResolvers<void>(), configured = Promise.withResolvers<void>();
  const originalInjection = h.scripting.executeScript.getMockImplementation()!;
  const originalMessage = h.sendMessage.getMockImplementation()!;
  h.scripting.executeScript.mockImplementation(async (...args) => {
    if (args[0].target.documentIds[0] === 'a') { entered.resolve(); await injected.promise; }
    return originalInjection(...args);
  });
  h.sendMessage.mockImplementation(async (...args) => {
    if (args[2].documentId === 'a' && args[1].operation === 'configure') { configuring.resolve(); await configured.promise; }
    return originalMessage(...args);
  });
  const binding = h.control.bind(next); await entered.promise;
  const initial = h.scripting.executeScript.mock.calls.at(-1)![0].args[3];
  const first = { ...initial, mode: 'visual' as const, revision: 1, preferences: { ...initial.preferences, showInteractions: false } };
  await h.control.configure(first); injected.resolve(); await configuring.promise;
  const latest = { ...first, revision: 2, preferences: { ...first.preferences, clickAnimations: false } };
  await h.control.configure(latest); await h.control.setLanguage(pageMessages('es')); configured.resolve(); await binding;
  const updates = h.operations.filter(entry => entry.id === 'a' && entry.message.operation === 'configure');
  expect(updates.slice(-2).map(entry => entry.message.configuration)).toEqual([first, latest]);
  expect(h.operations.filter(entry => entry.id === 'a' && ['configure', 'localize'].includes(entry.message.operation)).map(entry => entry.message.operation)).toEqual(['configure', 'configure', 'localize']);
  expect(h.operations.some(entry => entry.id === 'a' && entry.message.operation === 'dispose' && entry.message.generation === next.generation)).toBe(false);
  h.routes.set('root', { index: 0, x: 0.5, y: 0.5 });
  await h.control.execute({ ...h.input(), generation: next.generation, controlRevision: 2 });
  expect(h.committed.at(-1)?.id).toBe('a'); expect(h.error).not.toHaveBeenCalled();
  await h.control.clear();
});

it.each(['navigation', 'clear'])('does not register a child whose configuration finishes after %s', async cancellation => {
  const h = harness(), entered = Promise.withResolvers<void>(), injected = Promise.withResolvers<void>();
  const configuring = Promise.withResolvers<void>(), configured = Promise.withResolvers<void>();
  const originalInjection = h.scripting.executeScript.getMockImplementation()!;
  const originalMessage = h.sendMessage.getMockImplementation()!;
  h.scripting.executeScript.mockImplementation(async (...args) => {
    if (args[0].target.documentIds[0] === 'a') { entered.resolve(); await injected.promise; }
    return originalInjection(...args);
  });
  h.sendMessage.mockImplementation(async (...args) => {
    if (args[2].documentId === 'a' && args[1].operation === 'configure') { configuring.resolve(); await configured.promise; }
    return originalMessage(...args);
  });
  const binding = h.control.bind(p); await entered.promise;
  const initial = h.scripting.executeScript.mock.calls.at(-1)![0].args[3];
  await h.control.configure({ ...initial, preferences: { ...initial.preferences, showInteractions: false } });
  injected.resolve(); await configuring.promise;
  if (cancellation === 'clear') await h.control.clear();
  else h.navigation.onBeforeNavigate.emit({ tabId: p.tabId, frameId: 1 });
  configured.resolve(); await binding;
  expect(h.operations.some(entry => entry.id === 'a' && entry.message.operation === 'dispose')).toBe(true);
  expect(h.error).not.toHaveBeenCalled();
  h.routes.set('root', { index: 0, x: 0.5, y: 0.5 });
  await expect(h.control.execute(h.input())).rejects.toThrow('changed');
  await h.control.clear();
});

it('reports a rejected child configuration and keeps its controller unavailable', async () => {
  const h = harness(), entered = Promise.withResolvers<void>(), injected = Promise.withResolvers<void>();
  const originalInjection = h.scripting.executeScript.getMockImplementation()!;
  const originalMessage = h.sendMessage.getMockImplementation()!;
  h.scripting.executeScript.mockImplementation(async (...args) => {
    if (args[0].target.documentIds[0] === 'a') { entered.resolve(); await injected.promise; }
    return originalInjection(...args);
  });
  const binding = h.control.bind(p); await entered.promise;
  const initial = h.scripting.executeScript.mock.calls.at(-1)![0].args[3];
  await h.control.configure({ ...initial, preferences: { ...initial.preferences, showInteractions: false } });
  h.sendMessage.mockImplementation(async (...args) => args[2].documentId === 'a' && args[1].operation === 'configure' ? { ok: false } : originalMessage(...args));
  injected.resolve(); await binding;
  expect(h.error).toHaveBeenCalledWith('Could not configure the shared page. Try again.');
  expect(h.operations.some(entry => entry.id === 'a' && entry.message.operation === 'dispose')).toBe(true);
  h.routes.set('root', { index: 0, x: 0.5, y: 0.5 });
  await expect(h.control.execute(h.input())).rejects.toThrow('Site access');
  h.routes.clear(); await h.control.execute(h.input()); expect(h.committed.at(-1)?.id).toBe('root');
  await h.control.clear();
});

it('keeps a delayed child usable when only its language update fails', async () => {
  const h = harness(), entered = Promise.withResolvers<void>(), injected = Promise.withResolvers<void>();
  const originalInjection = h.scripting.executeScript.getMockImplementation()!;
  const originalMessage = h.sendMessage.getMockImplementation()!;
  h.scripting.executeScript.mockImplementation(async (...args) => {
    if (args[0].target.documentIds[0] === 'a') { entered.resolve(); await injected.promise; }
    return originalInjection(...args);
  });
  const binding = h.control.bind(p); await entered.promise;
  await h.control.setLanguage(pageMessages('es'));
  h.sendMessage.mockImplementation(async (...args) => args[2].documentId === 'a' && args[1].operation === 'localize' ? { ok: false } : originalMessage(...args));
  injected.resolve(); await binding;
  expect(h.error).toHaveBeenCalledWith('Could not update page controls. Try again.');
  h.routes.set('root', { index: 0, x: 0.5, y: 0.5 });
  await h.control.execute(h.input()); expect(h.committed.at(-1)?.id).toBe('a');
  await h.control.clear();
});

it('retains usable control after a page rejects a language update', async () => {
  const h = harness(); await h.control.bind(p);
  const original = h.sendMessage.getMockImplementation()!;
  h.sendMessage.mockImplementation(async (...args) => args[1].operation === 'localize' && args[2].documentId === 'a' ? { ok: false, error: 'The shared page changed. Try again.' } : original(...args));
  h.operations.length = 0;
  await expect(h.control.setLanguage(pageMessages('es'))).rejects.toThrow('Could not update page controls. Try again.');
  expect(h.operations.every(entry => entry.message.operation === 'localize')).toBe(true);
  await h.control.execute(h.input());
  expect(h.committed.at(-1)?.id).toBe('nested');
  await h.control.clear();
});

it('updates click visibility throughout authorized frames without releasing virtual state', async () => {
  const h = harness(); await h.control.bind(p);
  const preferences = { notices: false, clickAnimations: true, showInteractions: true, showHostPanel: true, text: { duration: 'persistent' as const, seconds: 10 }, other: { duration: 'persistent' as const, seconds: 3 }, accentColor: '#7871e8' };
  await h.control.configure({ mode: 'visual', revision: 1, preferences });
  await h.control.execute({ ...h.input(), controlRevision: 1 });
  h.operations.length = 0;
  await h.control.configure({ mode: 'visual', revision: 1, preferences: { ...preferences, clickAnimations: false, showInteractions: false } });
  expect(h.operations.map(e => e.id).sort()).toEqual(['a', 'b', 'nested', 'root']);
  expect(h.operations.every(e => e.message.operation === 'configure' && e.message.configuration.revision === 1 && e.message.configuration.preferences.clickAnimations === false)).toBe(true);
  expect(h.operations.every(e => e.message.configuration.preferences.showInteractions === false)).toBe(true);
  await h.control.execute({ ...h.input('text'), controlRevision: 1 });
  expect(h.committed.at(-1)?.id).toBe('nested');
  await h.control.clear();
});

it('cancels an in-flight route and queued or delayed input before changing mode', async () => {
  const h = harness(); await h.control.bind(p); h.routes.clear();
  const gate = Promise.withResolvers<any>(), entered = Promise.withResolvers<void>(), original = h.sendMessage.getMockImplementation()!;
  h.sendMessage.mockImplementation(async (...args) => {
    if (args[1].operation === 'prepare' && args[1].controlRevision === 0) { entered.resolve(); return gate.promise; }
    return original(...args);
  });
  const first = h.control.execute(h.input()).catch(error => error);
  await entered.promise;
  const queued = h.control.execute(h.input('text')).catch(error => error);
  await h.control.configure({ mode: 'visual', revision: 1, preferences: { notices: false, clickAnimations: true, showInteractions: true, showHostPanel: true, text: { duration: 'persistent', seconds: 10 }, other: { duration: 'persistent', seconds: 3 }, accentColor: '#7871e8' } });
  gate.resolve({ ok: true, token: 'old' });
  expect(await first).toBeInstanceOf(Error); expect(await queued).toBeInstanceOf(Error);
  await expect(h.control.execute(h.input('text'))).rejects.toThrow('mode changed');
  expect(h.committed).toEqual([]);
  await h.control.execute({ ...h.input('text'), controlRevision: 1 }); expect(h.committed).toHaveLength(1);
  expect(h.committed[0]!.command.controlRevision).toBe(1);
});

it('tracks virtual iframe focus and expires categories independently', async () => {
  vi.useFakeTimers();
  try {
    const h = harness(); await h.control.bind(p);
    const preferences = { notices: true, clickAnimations: true, showInteractions: true, showHostPanel: true, text: { duration: 'temporary' as const, seconds: 1 }, other: { duration: 'temporary' as const, seconds: 0.5 }, accentColor: '#7871e8' };
    await h.control.configure({ mode: 'visual', revision: 1, preferences });
    const original = h.sendMessage.getMockImplementation()!, types = new Map<string, string>();
    h.sendMessage.mockImplementation(async (...args) => {
      if (args[1].operation === 'prepare') types.set(args[2].documentId, args[1].command.type);
      return { ...await original(...args), ...(args[1].operation === 'commit' ? { visualActivity: { category: types.get(args[2].documentId) === 'text' ? 'text' : 'other', kind: 'click' } } : {}) };
    });
    await h.control.execute({ ...h.input(), controlRevision: 1 });
    expect(h.operations.filter(e => e.message.operation === 'virtual.focus').map(e => e.id)).toEqual(['root', 'b']);
    await vi.advanceTimersByTimeAsync(300);
    await h.control.execute({ ...h.input('text'), controlRevision: 1 });
    await vi.advanceTimersByTimeAsync(200);
    const clears = () => h.operations.filter(e => e.message.operation === 'visual.clear');
    expect(clears()).toHaveLength(4); expect(clears().every(e => e.message.category === 'other')).toBe(true);
    await vi.advanceTimersByTimeAsync(799); expect(clears()).toHaveLength(4);
    await vi.advanceTimersByTimeAsync(1); expect(clears().filter(e => e.message.category === 'text')).toHaveLength(4);
    await h.control.clear(); expect(vi.getTimerCount()).toBe(0);
  } finally { vi.useRealTimers(); }
});

it('recalculates lifetime changes without clearing persistent categories', async () => {
  vi.useFakeTimers();
  try {
    const h = harness(); await h.control.bind(p); h.routes.clear();
    const preferences = { notices: false, clickAnimations: true, showInteractions: true, showHostPanel: true, text: { duration: 'persistent' as const, seconds: 10 }, other: { duration: 'temporary' as const, seconds: 2 }, accentColor: '#7871e8' };
    await h.control.configure({ mode: 'visual', revision: 1, preferences });
    const original = h.sendMessage.getMockImplementation()!;
    h.sendMessage.mockImplementation(async (...args) => ({ ...await original(...args), ...(args[1].operation === 'commit' ? { visualActivity: { category: 'other', kind: 'click' } } : {}) }));
    await h.control.execute({ ...h.input(), controlRevision: 1 });
    await vi.advanceTimersByTimeAsync(300);
    await h.control.configure({ mode: 'visual', revision: 1, preferences: { ...preferences, other: { duration: 'temporary', seconds: 0.5 } } });
    await vi.advanceTimersByTimeAsync(199); expect(h.operations.some(e => e.message.operation === 'visual.clear')).toBe(false);
    await vi.advanceTimersByTimeAsync(1); expect(h.operations.filter(e => e.message.operation === 'visual.clear').every(e => e.message.category === 'other')).toBe(true);
    await h.control.clear(); expect(vi.getTimerCount()).toBe(0);
  } finally { vi.useRealTimers(); }
});

it('cancels temporary expiry when previews become persistent and restores the configured lifetime', async () => {
  vi.useFakeTimers();
  try {
    const h = harness(); await h.control.bind(p); h.routes.clear();
    const preferences = { notices: false, clickAnimations: true, showInteractions: true, showHostPanel: true, text: { duration: 'persistent' as const, seconds: 0.5 }, other: { duration: 'temporary' as const, seconds: 0.5 }, accentColor: '#7871e8' };
    await h.control.configure({ mode: 'visual', revision: 1, preferences });
    const original = h.sendMessage.getMockImplementation()!;
    h.sendMessage.mockImplementation(async (...args) => ({ ...await original(...args), ...(args[1].operation === 'commit' ? { visualActivity: { category: 'other', kind: 'click' } } : {}) }));
    await h.control.execute({ ...h.input(), controlRevision: 1 });
    await vi.advanceTimersByTimeAsync(300);
    await h.control.configure({ mode: 'visual', revision: 1, preferences: { ...preferences, other: { duration: 'persistent', seconds: 0.5 } } });
    await vi.advanceTimersByTimeAsync(3000);
    const clears = () => h.operations.filter(e => e.message.operation === 'visual.clear');
    expect(clears()).toHaveLength(0);
    await h.control.configure({ mode: 'visual', revision: 1, preferences: { ...preferences, other: { duration: 'temporary', seconds: 10 } } });
    await vi.advanceTimersByTimeAsync(6699); expect(clears()).toHaveLength(0);
    await vi.advanceTimersByTimeAsync(1);
    expect(clears()).toHaveLength(4); expect(clears().every(e => e.message.category === 'other')).toBe(true);
    await h.control.clear(); expect(vi.getTimerCount()).toBe(0);
  } finally { vi.useRealTimers(); }
});

it('routes identical-URL siblings and nested documents by browser identities and window indices', async () => {
  const h = harness(); await h.control.bind(p); await h.control.execute(h.input());
  expect(h.committed).toEqual([{ id: 'nested', command: expect.objectContaining({ x: 50, y: 50 }) }]);
  expect(h.operations.at(-1)).toMatchObject({ id: 'nested', message: { operation: 'commit', indices: [1, 0] } });
  expect(h.scripting.executeScript.mock.calls.every(([args]) => args.world === 'ISOLATED' && args.args[2] === false)).toBe(true);
});

it('isolates denied injection and keeps the root and other siblings usable', async () => {
  const h = harness(); h.scripting.executeScript.mockImplementation(async args => {
    if (args.target.documentIds[0] === 'a') throw new Error('permission denied');
    return [{ documentId: args.target.documentIds[0], result: {} }];
  });
  await h.control.bind(p); await h.control.execute(h.input()); expect(h.committed[0]?.id).toBe('nested');
  h.routes.set('root', { index: 0, x: 0.5, y: 0.5 });
  await expect(h.control.execute(h.input())).rejects.toThrow('Site access');
  h.routes.delete('root'); await h.control.execute(h.input()); expect(h.committed.at(-1)?.id).toBe('root');
});

it('discovers inserted frames and rejects reordered mappings during a gesture', async () => {
  const h = harness(); await h.control.bind(p); await h.control.execute(h.input());
  h.indices.set('b', 0); h.indices.set('a', 1); h.routes.set('root', { index: 0, x: 0.5, y: 0.5 });
  await expect(h.control.execute(h.input('pointer', { event: 'up', buttons: 0 }))).rejects.toThrow('changed');
  expect(h.committed).toHaveLength(1);
  h.topology.push(h.frame(4, 'dynamic')); h.indices.set('dynamic', 2); h.routes.set('root', { index: 2, x: 0.5, y: 0.5 });
  await h.control.execute(h.input()); expect(h.committed.at(-1)?.id).toBe('dynamic');
});

it('follows child focus for text and returns keyup to the original document', async () => {
  const h = harness(); await h.control.bind(p); await h.control.execute(h.input('text')); await h.control.execute(h.key('down'));
  h.routes.clear(); await h.control.execute(h.key('up'));
  expect(h.committed.map(c => c.id)).toEqual(['nested', 'nested', 'nested']);
});

it('retires a navigating subtree without redirecting pointerup or keyup to its replacement', async () => {
  const h = harness(); await h.control.bind(p); await h.control.execute(h.input()); await h.control.execute(h.key('down'));
  h.navigation.onBeforeNavigate.emit({ tabId: 12, frameId: 2 });
  h.topology.splice(2, 2, h.frame(2, 'replacement')); h.indices.set('replacement', 1);
  h.navigation.onCommitted.emit({ tabId: 12, frameId: 2 });
  await expect(h.control.execute(h.input('pointer', { event: 'up', buttons: 0 }))).rejects.toThrow('changed');
  await h.control.execute(h.key('up')); expect(h.committed).toHaveLength(2);
  expect(h.operations.some(o => o.id === 'nested' && o.message.operation === 'dispose')).toBe(true);
  await h.control.execute(h.input()); expect(h.committed.at(-1)?.id).toBe('replacement');
});

it('cancels an in-flight preparation and queued text when control is released', async () => {
  const h = harness(); await h.control.bind(p); const gate = Promise.withResolvers<any>(), entered = Promise.withResolvers<void>();
  const original = h.sendMessage.getMockImplementation()!;
  h.sendMessage.mockImplementation(async (...args) => {
    if (args[1].operation === 'prepare' && args[2].documentId === 'root') { entered.resolve(); return gate.promise; }
    return original(...args);
  });
  const first = h.control.execute(h.input()).catch(error => error);
  const second = h.control.execute(h.input('text')).catch(error => error);
  await entered.promise; h.disable(); await h.control.release(); gate.resolve({ ok: true, token: 'late' });
  expect(await first).toBeInstanceOf(Error); expect(await second).toBeInstanceOf(Error); expect(h.committed).toEqual([]);
  expect(new Set(h.operations.filter(o => o.message.operation === 'release').map(o => o.id))).toEqual(new Set(['root', 'a', 'b', 'nested']));
});

it('never commits after a parent verification reports replacement', async () => {
  const h = harness(); await h.control.bind(p); const original = h.sendMessage.getMockImplementation()!;
  h.sendMessage.mockImplementation(async (...args) => args[1].operation === 'verify' && args[2].documentId === 'root' ? { ok: false, error: 'The embedded page changed.' } : original(...args));
  await expect(h.control.execute(h.input())).rejects.toThrow('changed'); expect(h.committed).toEqual([]);
});

it('does not release a new generation when an old in-flight route fails', async () => {
  const h = harness(); await h.control.bind(p);
  const gate = Promise.withResolvers<any>(), entered = Promise.withResolvers<void>(), original = h.sendMessage.getMockImplementation()!;
  h.sendMessage.mockImplementation(async (...args) => {
    if (args[1].operation === 'prepare' && args[1].generation === p.generation && args[2].documentId === 'root') { entered.resolve(); return gate.promise; }
    return original(...args);
  });
  const old = h.control.execute(h.input()).catch(error => error);
  await entered.promise; await h.control.clear();
  const next = { ...p, generation: p.generation + 1 };
  await h.control.bind(next);
  const fresh = h.control.execute({ ...h.input(), generation: next.generation });
  gate.resolve({ ok: true, token: 'old' });
  expect(await old).toBeInstanceOf(Error); await fresh;
  expect(h.committed).toHaveLength(1);
  expect(h.operations.some(o => o.message.operation === 'release' && o.message.generation === next.generation)).toBe(false);
});

it('disposes every document on clear with the original presentation generation', async () => {
  const h = harness(); await h.control.bind(p); await h.control.clear();
  expect(new Set(h.operations.filter(o => o.message.operation === 'dispose' && o.message.generation === 3).map(o => o.id))).toEqual(new Set(['root', 'a', 'b', 'nested']));
  await expect(h.control.execute(h.input())).rejects.toThrow('changed');
});

it.each(['clear', 'navigation'])('disposes a delayed revision-zero installation after a mode change and %s', async cancellation => {
  const h = harness(), gate = Promise.withResolvers<any>(), entered = Promise.withResolvers<void>();
  let disposed = false;
  const original = h.sendMessage.getMockImplementation()!;
  h.sendMessage.mockImplementation(async (...args) => {
    const [, message, target] = args;
    if (target.documentId === 'a' && message.operation === 'dispose') {
      if (message.captureId !== p.captureId || message.generation !== p.generation || message.controlRevision !== undefined && message.controlRevision !== 0) return { ok: false };
      disposed = true;
    }
    return original(...args);
  });
  h.scripting.executeScript.mockImplementation(async args => {
    if (args.target.documentIds[0] === 'a') { entered.resolve(); return gate.promise; }
    return [{ documentId: args.target.documentIds[0], result: {} }];
  });
  const binding = h.control.bind(p); await entered.promise;
  const initial = h.scripting.executeScript.mock.calls.at(-1)![0].args[3];
  await h.control.configure({ ...initial, mode: 'visual', revision: 1 });
  if (cancellation === 'clear') await h.control.clear();
  else h.navigation.onBeforeNavigate.emit({ tabId: p.tabId, frameId: 1 });
  gate.resolve([{ documentId: 'a', result: {} }]); await binding;
  expect(disposed).toBe(true);
  expect(h.operations.some(o => o.id === 'a' && o.message.operation === 'dispose' && o.message.generation === p.generation && o.message.controlRevision === undefined)).toBe(true);
  await expect(h.control.execute(h.input())).rejects.toThrow('changed'); expect(h.committed).toEqual([]);
  await h.control.clear();
});

it('keeps a newer installation when a delayed old installation requests disposal', async () => {
  const h = harness(), gate = Promise.withResolvers<any>(), entered = Promise.withResolvers<void>();
  let installedGeneration = p.generation;
  let staleDisposalRejected = false;
  h.scripting.executeScript.mockImplementation(async args => {
    const documentId = args.target.documentIds[0];
    if (documentId === 'a') {
      installedGeneration = args.args[1];
      if (installedGeneration === p.generation) { entered.resolve(); return gate.promise; }
    }
    return [{ documentId, result: {} }];
  });
  const original = h.sendMessage.getMockImplementation()!;
  h.sendMessage.mockImplementation(async (...args) => {
    if (args[2].documentId === 'a' && args[1].operation === 'dispose') {
      if (args[1].generation !== installedGeneration) { staleDisposalRejected = true; return { ok: false }; }
      installedGeneration = -1;
    }
    return original(...args);
  });
  const binding = h.control.bind(p); await entered.promise; await h.control.clear();
  const next = { ...p, generation: p.generation + 1 };
  const rebinding = h.control.bind(next); installedGeneration = next.generation;
  gate.resolve([{ documentId: 'a', result: {} }]); await Promise.all([binding, rebinding]);
  expect(staleDisposalRejected).toBe(true);
  expect(installedGeneration).toBe(next.generation);
  expect(h.sendMessage).toHaveBeenCalledWith(p.tabId, expect.objectContaining({ operation: 'dispose', captureId: p.captureId, generation: p.generation }), { documentId: 'a' });
  await h.control.clear();
});

async function localHarness() {
  const h = harness(); await h.control.bind(p);
  await h.control.configure({ mode: 'visual', revision: 1, preferences: { notices: false, clickAnimations: true, showInteractions: true, showHostPanel: true, text: { duration: 'temporary', seconds: 1 }, other: { duration: 'persistent', seconds: 3 }, accentColor: '#7871e8' } });
  const local = (operation: string, fields: object = {}, documentId = 'a', frameId = 1) => h.control.localVisual({ ...p, controlRevision: 1, operation, ...fields }, { tab: { id: p.tabId } as chrome.tabs.Tab, documentId, frameId });
  return { ...h, local };
}

it('accepts host text activity only from the current authorized document', async () => {
  vi.useFakeTimers();
  try {
    const h = await localHarness(), activity = { category: 'text', kind: 'typing' };
    await expect(h.local('activity', { activity }, 'foreign')).rejects.toThrow('changed');
    await expect(h.local('activity', { activity, generation: 0 })).rejects.toThrow('changed');
    await expect(h.local('activity', { activity }, 'a', 2)).rejects.toThrow('changed');
    await h.local('activity', { activity });
    await vi.advanceTimersByTimeAsync(700); await h.local('activity', { activity });
    await vi.advanceTimersByTimeAsync(999); expect(h.operations.some(e => e.message.operation === 'visual.clear')).toBe(false);
    await vi.advanceTimersByTimeAsync(1); expect(h.operations.filter(e => e.message.operation === 'visual.clear' && e.message.category === 'text')).toHaveLength(4);
    await h.control.clear();
  } finally { vi.useRealTimers(); }
});

it('moves text across frames only after destination insertion and rejects replay', async () => {
  const h = await localHarness(), original = h.sendMessage.getMockImplementation()!;
  h.sendMessage.mockImplementation(async (...args) => ({ ...await original(...args), ...(args[1].operation === 'visual.drag.read' ? { text: 'shared 🙂', sourceId: 'source' } : {}) }));
  const token = '11111111-1111-1111-1111-111111111111';
  await h.local('drag.start', { token });
  await h.local('drag.drop', { token, targetId: 'target', revision: 0, offset: 0, copy: false }, 'b', 2);
  expect(h.operations.filter(e => e.message.operation.startsWith('visual.drag.')).map(e => [e.id, e.message.operation])).toEqual([
    ['a', 'visual.drag.read'], ['b', 'visual.drag.insert'], ['a', 'visual.drag.delete'], ['a', 'visual.drag.finish'],
  ]);
  await expect(h.local('drag.drop', { token, targetId: 'target', revision: 0, offset: 0, copy: false }, 'b', 2)).rejects.toThrow('changed');
  await h.control.clear();
});

it('preserves drag source when insertion fails or navigation invalidates the transfer', async () => {
  const h = await localHarness(), original = h.sendMessage.getMockImplementation()!;
  h.sendMessage.mockImplementation(async (...args) => ({ ...await original(...args), ...(args[1].operation === 'visual.drag.read' ? { text: 'keep', sourceId: 'source' } : args[1].operation === 'visual.drag.insert' ? { ok: false, error: 'Destination changed' } : {}) }));
  const token = '11111111-1111-1111-1111-111111111111';
  await h.local('drag.start', { token });
  await expect(h.local('drag.drop', { token, targetId: 'target', revision: 0, offset: 0, copy: false }, 'b', 2)).rejects.toThrow('Destination changed');
  expect(h.operations.some(e => e.message.operation === 'visual.drag.delete')).toBe(false);
  await h.local('drag.start', { token });
  h.navigation.onBeforeNavigate.emit({ tabId: p.tabId, frameId: 1 });
  await expect(h.local('drag.drop', { token, targetId: 'target', revision: 0, offset: 0, copy: false }, 'b', 2)).rejects.toThrow('changed');
  await h.control.clear();
});
