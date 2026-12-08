# Development Workflow

## Read the context

Read these files in order before implementing a feature or making an architectural decision.

1. [Project overview](project-overview.md) for product goals, scope, and release criteria.
2. [Architecture context](architecture-context.md) for system boundaries and data invariants.
3. [UI context](ui-context.md) for design tokens, layout, and component conventions.
4. [Code standards](code-standards.md) for coding and verification rules.
5. [Development workflow](ai-workflow-rules.md) for scoping and delivery.
6. [Progress tracker](progress-tracker.md) for verified work, open questions, and the next unit.

## Scope one unit

- Choose one feature or subsystem and identify the relevant requirement IDs or business rules. Define how the unit will be verified before starting.
- Split unrelated API routes, broad UI work, external integrations, and background processing into separate units. Break down any change whose outcome is difficult to verify end to end.
- Follow the supplied MVP requirements for product behavior. The UI context can guide layout and interaction design. Route examples and proposed components in that document do not add product scope.
- When a requirement is missing, record it in the tracker. Resolve ambiguity in the relevant context file before implementing the behavior it affects.

## Protect foundations

Keep generated third-party foundation components and library internals untouched unless the task explicitly requires edits. Compose them from application-level components. Keep business rules in the responsible domain service.

## Finish and record

1. Verify the unit through its intended entry point and exercise relevant failure cases.
2. Check business isolation, authorization, and transaction behavior when the unit touches protected data or writes.
3. Update the applicable context file before continuing if architecture, storage boundaries, feature scope, or code standards changed.
4. Update the tracker with completed work, verification performed, and any remaining questions. Move to the next unit once the current one meets its acceptance criteria.
