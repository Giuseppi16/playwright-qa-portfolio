import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

type TestResult = {
  passed: boolean;
  output: string;
};

// The agent's first tool: run a test file and report what happened.
function runTest(file: string): TestResult {
  const cli = require.resolve('@playwright/test/cli');

  const run = spawnSync(
    process.execPath,
    [cli, 'test', file, '--project=chromium', '--reporter=line'],
    { encoding: 'utf-8', timeout: 120_000 },
  );

  return {
    passed: run.status === 0,
    output: `${run.stdout ?? ''}${run.stderr ?? ''}${run.error?.message ?? ''}`,
  };
}

const result = runTest('tests/todo/add-task.spec.ts');

console.log(result.output);
console.log(result.passed ? 'RESULT: PASSED' : 'RESULT: FAILED');
process.exitCode = result.passed ? 0 : 1;