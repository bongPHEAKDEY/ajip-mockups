# Project Rules

## Critical File Protection
- **NEVER** delete, rename, or fundamentally restructure critical project files and directories (`package.json`, `/app`, `/components`, `/lib`, `/hooks`, `/public`, `metadata.json`, etc.) unless explicitly requested by the user for a specific feature or refactoring task.
- Before performing any major restructuring, explicit user confirmation MUST be sought.
- All code changes must be surgical and focused. Do not alter files outside the scope of the current request, especially files housing established layouts, shared logic, or configuration unless necessary.
- Accidental deletions are prohibited. Always verify file paths before executing any file operations.
