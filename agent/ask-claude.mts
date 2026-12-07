import { spawnSync } from 'node:child_process';

function askClaude(prompt: string): string {
  // Remove API credentials for this call, to avoid using API billing by accident.
  const env = { ...process.env };
  delete env.ANTHROPIC_API_KEY;
  delete env.ANTHROPIC_AUTH_TOKEN;

  const run = spawnSync(
    'claude',
    [
      '-p',
      '--model', 'sonnet',
      '--tools', '',
      '--safe-mode',
      '--strict-mcp-config',
      '--no-session-persistence',
    ],
    { input: prompt, env, encoding: 'utf-8', timeout: 120_000 },
  );

  if (run.status !== 0) {
    throw new Error(run.error?.message || run.stderr || run.stdout);
  }

  return run.stdout.trim();
}

console.log(askClaude('Reply with only these words: Connection works'));
