module.exports = {
  apps: [
    {
      name: 'beamwallet-backend',
      script: 'server.js',
      cwd: '../',
      exec_mode: 'fork',
      instances: 1,
      watch: false,
      autorestart: true,
      max_memory_restart: '300M',
      env: {
        NODE_ENV: 'production',
        PORT: process.env.PORT || 3001,
      },
      env_production: {
        NODE_ENV: 'production',
      },
      merge_logs: true,
      time: true,
      error_file: './server.log',
      out_file: './server.log',
    },
  ],
};