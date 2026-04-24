import * as http from 'http';

process.env.FIRESTORE_EMULATOR_HOST = 'firebase-emulator:8080';
process.env.FIREBASE_AUTH_EMULATOR_HOST = 'firebase-emulator:9099';
process.env.FIREBASE_AUTH_EMULATOR_UI = 'firebase-emulator:4000';
process.env.PROJECT_ID = 'note-board-3aa9d';

const EMULATOR_HOST = process.env.FIRESTORE_EMULATOR_HOST ?? 'localhost:8080';
const EMULATOR_UI = process.env.FIREBASE_AUTH_EMULATOR_UI ?? 'localhost:4000';
const EMULATOR_AUTH_HOST = process.env.FIREBASE_AUTH_EMULATOR_HOST ?? 'localhost:9099';
const PROJECT_ID = process.env.PROJECT_ID ?? 'note-board-3aa9d';
const TIMEOUT_MS = 60000; // 60 seconds max
const INTERVAL_MS = 1000;  // check every 1 second

interface WaitOptions {
  host: string;
  path: string;
  name: string;
}

function waitForService({ host, path, name }: WaitOptions): Promise<void> {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();

    const check = () => {
      const [hostname, portStr] = host.split(':');
      const port = parseInt(portStr, 10) || (host.includes('9099') ? 9099 : 8080);

      const options: http.RequestOptions = {
        hostname,
        port,
        path,
        method: 'GET',
        timeout: 2000,
      };

      const req = http.request(options, (res) => {
        if (res.statusCode === 200) {
          console.log(`✅ ${name} is ready at ${host}`);
          resolve();
        } else {
          retry();
        }
      });

      req.on('error', () => retry());
      req.end();
    };

    const retry = () => {
      if (Date.now() - startTime > TIMEOUT_MS) {
        reject(new Error(`Timeout waiting for ${name} at ${host}`));
      } else {
        setTimeout(check, INTERVAL_MS);
      }
    };

    check();
  });
}

async function waitForEmulator(): Promise<void> {
  console.log('⏳ Waiting for Firebase Emulators...');

  await waitForService({
    host: EMULATOR_UI,
    path: `/`,
    name: 'UI Emulator',
  });

  // await waitForService({
  //   host: EMULATOR_HOST,
  //   path: `/`,
  //   name: 'Firestore Emulator',
  // });

  console.log('🚀 Emulators are ready!');
}

if (require.main === module) {
  waitForEmulator()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('❌ Failed to wait for emulators:', err.message);
      process.exit(1);
    });
}