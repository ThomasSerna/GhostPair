# Repository workflow

- Work directly on `main` and create commits on `main` unless the user explicitly requests another branch.
- For every feature or change, create a corresponding commit with an English Conventional Commit message in the format `type(scope): description`, for example `feat(signaling): add connection retries`. Use the appropriate type, such as `feat`, `fix`, `docs`, `refactor`, or `chore`, and a scope identifying the affected area.
- Production signaling uses Heroku with PostgreSQL at `https://ghostpair-3c9f3903aad3.herokuapp.com`. The 0.7.1 GitHub release does not require a server deployment; deploy it separately only if requested. Keep credentials out of Git and public `VITE_*` variables.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost). Updates can collapse repaired parallel relationships; verify their preservation afterward.
- Keep graphify-out/ and .codex/ local and untracked.
