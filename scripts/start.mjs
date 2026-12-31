import { spawn } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const mode = process.argv[2];
if (!['dev', 'start'].includes(mode)) throw Error('Use npm run dev or npm start');

const origin = 'http://localhost:3000';
let response;
try {
  response = await fetch(origin, { signal: AbortSignal.timeout(1800) });
} catch (error) {
  if (error.name === 'TimeoutError') {
    console.error('Port 3000 did not respond. No process was changed.');
    process.exit(1);
  }
}

if (response) {
  if (response.status === 200 && response.headers.get('x-cookie-demo') === 'cookie-demo-v1') {
    console.log('DEMO KUE already available: ' + origin + ' | cookie-demo-v1');
    process.exit(0);
  }
  console.error('Port 3000 is used by another app/version. No process was stopped.');
  process.exit(1);
}

const allowedKeys = [
  'SystemRoot', 'WINDIR', 'TEMP', 'TMP', 'PATH', 'LOCALAPPDATA',
  'APPDATA', 'USERPROFILE', 'HOME', 'COMSPEC',
];
const env = Object.fromEntries(
  allowedKeys.filter(key => process.env[key]).map(key => [key, process.env[key]]),
);

console.log('Starting DEMO KUE at ' + origin);
const child = spawn(
  process.execPath,
  [resolve(root, 'node_modules/next/dist/bin/next'), mode, '--hostname', '127.0.0.1', '--port', '3000'],
  {
    cwd: root,
    env: {
      ...env,
      NEXT_TELEMETRY_DISABLED: '1',
      NODE_ENV: mode === 'dev' ? 'development' : 'production',
    },
    stdio: 'inherit',
  },
);

child.once('error', () => {
  console.error('Local Next.js dependencies are unavailable.');
  process.exitCode = 1;
});
child.once('exit', code => {
  process.exitCode = code ?? 1;
});
