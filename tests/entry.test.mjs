import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

function solve(inputText) {
  const dir = mkdtempSync(join(tmpdir(), 'tiny-lis-'));
  const input = join(dir, 'input');
  const output = join(dir, 'output');
  mkdirSync(input);
  mkdirSync(output);
  writeFileSync(join(input, 'case.in'), inputText);
  const run = spawnSync('python3', [join(root, 'main.py')], {
    env: { ...process.env, I: input, O: output },
    encoding: 'utf8',
  });
  assert.equal(run.status, 0, run.stderr);
  return readFileSync(join(output, 'case.out'), 'utf8');
}

test('sample cases give 3, 1, 5', () => {
  const input = ['3', '3', '1 2 3', '3', '3 2 1', '5', '1 2 3 4 5', ''].join('\n');
  assert.equal(solve(input), '3\n1\n5\n');
});

test('strictly increasing: duplicates do not extend, classic case works', () => {
  // 10 9 2 5 3 7 101 18 -> LIS 2 3 7 18 (length 4); 7 7 7 7 -> 1
  const input = ['2', '8', '10 9 2 5 3 7 101 18', '4', '7 7 7 7', ''].join('\n');
  assert.equal(solve(input), '4\n1\n');
});

test('handles a large decreasing case quickly', () => {
  const n = 50000;
  const values = Array.from({ length: n }, (_, i) => n - i).join(' ');
  assert.equal(solve(`1\n${n}\n${values}\n`), '1\n');
});
