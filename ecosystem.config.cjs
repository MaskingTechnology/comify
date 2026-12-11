module.exports = {
  apps: [
    {
      name: "gateway",
      script: "./node_modules/jitar/dist/cli.js",
      args: "start --env-file=development.env --service=deployment/services/production/gateway.json",
      interpreter: "node",
      pmx: false,
    },
    {
      name: "bff",
      script: "./node_modules/jitar/dist/cli.js",
      args: "start --env-file=development.env --service=deployment/services/production/bff.json",
      interpreter: "node",
      pmx: false,
      autorestart: true,
      restart_delay: 1000
    },
    {
      name: "notification",
      script: "./node_modules/jitar/dist/cli.js",
      args: "start --env-file=development.env --service=deployment/services/production/notification.json",
      interpreter: "node",
      pmx: false,
      autorestart: true,
      restart_delay: 1000
    },
    {
      name: "reads",
      script: "./node_modules/jitar/dist/cli.js",
      args: "start --env-file=development.env --service=deployment/services/production/reads.json",
      interpreter: "node",
      pmx: false,
      autorestart: true,
      restart_delay: 1000
    },
    {
      name: "writes",
      script: "./node_modules/jitar/dist/cli.js",
      args: "start --env-file=development.env --service=deployment/services/production/writes.json",
      interpreter: "node",
      pmx: false,
      autorestart: true,
      restart_delay: 1000
    },
    {
      name: "social-app",
      script: "./node_modules/jitar/dist/cli.js",
      args: "start --env-file=development.env --service=deployment/services/production/social-app.json",
      interpreter: "node",
      pmx: false,
      autorestart: true,
      restart_delay: 1000
    },
    {
      name: "proxy",
      script: "./node_modules/jitar/dist/cli.js",
      args: "start --env-file=development.env --service=deployment/services/production/proxy.json",
      interpreter: "node",
      pmx: false,
      autorestart: true,
      restart_delay: 1000
    }
  ]
};