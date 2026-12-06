// PM2 process file — pm2 start ecosystem.config.js && pm2 save
const path = require('path');
const root = __dirname;
const baseEnv = {
  NODE_ENV: 'production',
  PATH: (process.env.PATH || '') + ':/www/server/nodejs/v22.11.0/bin',
};

const NEXT_BIN = path.join(
  root,
  'node_modules/.pnpm/next@16.2.4_react-dom@19.2.5_react@19.2.5__react@19.2.5/node_modules/next/dist/bin/next',
);
const NODE = '/www/server/nodejs/v22.11.0/bin/node';

module.exports = {
  apps: [
    {
      name: 'cahaya-api',
      cwd: path.join(root, 'apps/api'),
      script: 'dist/main.js',
      interpreter: NODE,
      env: { ...baseEnv, PORT: 4000 },
      max_memory_restart: '512M',
    },
    {
      name: 'cahaya-web',
      cwd: path.join(root, 'apps/web'),
      script: NEXT_BIN,
      args: 'start -p 3000',
      interpreter: NODE,
      env: baseEnv,
      max_memory_restart: '512M',
    },
    {
      name: 'cahaya-admin',
      cwd: path.join(root, 'apps/admin'),
      script: NEXT_BIN,
      args: 'start -p 3001',
      interpreter: NODE,
      env: baseEnv,
      max_memory_restart: '512M',
    },
    {
      name: 'cahaya-portal',
      cwd: path.join(root, 'apps/portal'),
      script: NEXT_BIN,
      args: 'start -p 3002',
      interpreter: NODE,
      env: baseEnv,
      max_memory_restart: '512M',
    },
  ],
};
