
module.exports = {
  apps : [{
    name   : "cheezious-kiosk",
    script : "npm",
    args   : "start",
    env_production: {
       NODE_ENV: "production"
    }
  }]
}
