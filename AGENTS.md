# Repository workflow

- Work directly on `main` and create commits on `main` unless the user explicitly requests another branch.
- For every feature or change, create a corresponding commit with an English Conventional Commit message in the format `type(scope): description`, for example `feat(signaling): add connection retries`. Use the appropriate type, such as `feat`, `fix`, `docs`, `refactor`, or `chore`, and a scope identifying the affected area.
- Production signaling uses Heroku with PostgreSQL at `https://ghostpair-3c9f3903aad3.herokuapp.com`. The 0.7.1 GitHub release does not require a server deployment; deploy it separately only if requested. Keep credentials out of Git and public `VITE_*` variables.
