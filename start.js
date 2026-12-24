// Local/fork wrapper startup (same-origin only).
// Loaded as an external script so index.html can use script-src 'self'
// without 'unsafe-inline'. Telemetry is forced off before the chain boots.
(function () {
  window.PROBE_SEND = false;
  var script = document.createElement('script');
  script.src = 'src/main.js?v=' + Date.now();
  script.async = false;
  script.referrerPolicy = 'no-referrer';
  document.body.appendChild(script);
})();
