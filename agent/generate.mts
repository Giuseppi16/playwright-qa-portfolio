import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

function askClaude(prompt: string): string {
  const env = { ...process.env };
  delete env.ANTHROPIC_API_KEY;
  delete env.ANTHROPIC_AUTH_TOKEN;

  const run = spawnSync(
    'claude',
    ['-p', '--model', 'sonnet', '--tools', '', '--safe-mode',
      '--strict-mcp-config', '--no-session-persistence'],
    { input: prompt, env, encoding: 'utf-8', timeout: 120_000 },
  );

  if (run.status !== 0) {
    throw new Error(run.error?.message || run.stderr || run.stdout);
  }

  return run.stdout.trim();
}

const scenario = process.argv[2];

if (!scenario) {
  throw new Error('Describe the test: node agent/generate.mts "your scenario"');
}

const prompt = `
Write one Playwright test in TypeScript.
Page: https://demo.playwright.dev/todomvc/#/
Scenario: ${scenario}

Rules:
- Import only from @playwright/test.
- Prefer user-facing locators or test ids.
- Assert only what the scenario requires.
- Do not use fixed waits.
- Return only the code, with no explanation and no Markdown.
`;

// Remove Markdown code fences in case Claude adds them anyway.
const code = askClaude(prompt)
  .replace(/^```[a-z]*\s*/i, '')
  .replace(/\s*```$/, '');

// Written outside tests/ on purpose: Playwright and CI never run it until a human
// reviews it and moves it into tests/. 'wx' stops the script overwriting a file.
const OUTPUT = 'agent/generated/generated.spec.ts';
mkdirSync('agent/generated', { recursive: true });
writeFileSync(OUTPUT, `${code}\n`, { flag: 'wx' });

console.log(`Saved to ${OUTPUT}. Review it before moving it into tests/.`);
