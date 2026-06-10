# CLAUDE.md

See [.agents/AGENTS.md](.agents/AGENTS.md) for the full contract on how to work
in this repo. It is the single source of truth for rules, layout, commands, and
the AI agent skill catalog.

## Skills

Task skills live in `.agents/skills/` (`apply-design-system`, `add-ui-primitive`,
`add-island`, `add-content-doc`, `keep-audit-green`). They are committed to the
repo and need no install. To register them as Claude Code project skills:

```bash
mkdir -p .claude/skills && cp -r .agents/skills/* .claude/skills/
```

When a task matches a skill, read that `.agents/skills/<name>/SKILL.md` before
writing code. Always read `apply-design-system` before building or restyling UI.
