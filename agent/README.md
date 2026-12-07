# Test-generation agent

Small scripts that use the Claude Code CLI (`claude -p`) to draft Playwright tests.
They are an experiment around the test suite, not part of it: nothing here runs in CI.

## What each script does

| Script | Purpose |
|---|---|
| `ask-claude.mts` | Connection check. Sends one prompt and prints the reply. |
| `generate.mts` | Turns a plain-English scenario into one draft Playwright test for the [TodoMVC demo](https://demo.playwright.dev/todomvc/). |
| `agent.mts` | The agent's first tool: runs one Playwright spec in Chromium and reports pass or fail. |

```
node agent/ask-claude.mts
node agent/generate.mts "user can mark a todo as completed"
node agent/agent.mts
```

## Guardrails that exist today

- **One attempt per run.** `generate.mts` makes a single call to Claude and never retries or loops. There is no attempt counter because there is no loop yet.
- **Claude gets no tools.** It runs with `--tools ''`, `--safe-mode`, no MCP servers and no saved session, so it can only return text. It cannot read files, run commands or browse.
- **120 second timeout** on every call.
- **No API billing by accident.** `ANTHROPIC_API_KEY` and `ANTHROPIC_AUTH_TOKEN` are removed from the environment before calling the CLI.
- **Drafts stay out of the suite.** Output goes to `agent/generated/` (git-ignored, outside `testDir`), so Playwright and CI never pick it up automatically. The script never overwrites an existing draft.
- **A human reviews everything.** A draft is only a starting point. Read it, run it, give it a `TC-xx` ID and move it into `tests/<site>/` yourself.

## Not built yet

- **No automatic code check.** Nothing type-checks or runs a generated draft before you see it. After moving a draft into `tests/`, `npm run typecheck` and the CI run are the checks.
- **No feedback loop.** `agent.mts` can run a test, but nothing feeds a failure back to Claude to fix the draft. If that loop is added, it needs a hard attempt limit.
