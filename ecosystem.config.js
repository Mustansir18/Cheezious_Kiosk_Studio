
module.exports = {
  apps : [{
    name   : "cheezious-kiosk",
    script : "./node_modules/next/dist/bin/next",
    args   : "start -p 9002",
    env_production: {
       NODE_ENV: "production"
    }
  }]
}
