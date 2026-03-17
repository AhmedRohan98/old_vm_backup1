var Service = require('node-windows').Service;

var svc = new Service({
  name:'newfoalarms',
  description: 'Fiber optic alarms',
  script: 'C:\\LIVE_ALARMS_WEB\\server.js',
});

svc.on('install',function(){
  svc.start();
});

svc.install();