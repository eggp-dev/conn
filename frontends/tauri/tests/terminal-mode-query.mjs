import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { build } from 'vite';

const root = fileURLToPath(new URL('../', import.meta.url));
// Use the same xterm entry and the same production Vite config as the app.
// The normal UI unit tests import the unbundled library and miss this failure.
const requireUI = createRequire(new URL('../../../packages/ui/package.json', import.meta.url));
const pkg = requireUI.resolve('@xterm/xterm/package.json');
const entry = resolve(dirname(pkg), JSON.parse(readFileSync(pkg, 'utf8')).module);
const fixture = '\0conn-terminal-query-fixture';
const bundles = await build({
  root,
  configFile: resolve(root, 'vite.config.ts'),
  plugins: [{
    name: 'conn-terminal-query-fixture',
    resolveId(id) { if (id === fixture) return id; },
    load(id) {
      if (id !== fixture) return;
      return `import { Terminal } from ${JSON.stringify(entry)};
        const term = new Terminal({ allowProposedApi: true });
        const replies = [];
        term.onData(data => replies.push(data));
        term.write("\\x1b[8$p\\x1b[?1007$p", () => {
          term.write("AFTER_MODE_QUERY", () => {
            const line = term.buffer.active.getLine(0).translateToString(true);
            globalThis.result = { replies, line };
            term.dispose();
          });
        });`;
    },
  }],
  build: { write: false, rollupOptions: { input: fixture, output: { format: 'iife' } } },
});
const code = (Array.isArray(bundles) ? bundles[0] : bundles).output.find(output => output.type === 'chunk' && output.isEntry).code;
// xterm schedules parser work via setTimeout. Run it deterministically so a
// thrown parser error fails this test rather than leaving a hanging promise.
const timers = [];
const enqueue = callback => timers.push(callback);
const sandbox = {
  performance,
  document: {},
  navigator: { userAgent: '', platform: '', language: 'en-US' },
  queueMicrotask: enqueue,
  setTimeout: enqueue,
  clearTimeout() {},
};
sandbox.self = sandbox;
sandbox.window = sandbox;
runInNewContext(code, sandbox);
for (let limit = 0; timers.length && limit < 100; limit++) timers.shift()();
assert.equal(sandbox.result?.line, 'AFTER_MODE_QUERY');
assert.deepEqual(Array.from(sandbox.result.replies), ['\x1b[8;0$y', '\x1b[?1007;0$y']);
console.log('PASS: production desktop bundle answers terminal mode queries and draws subsequent output');
