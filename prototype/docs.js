// The live values on the documentation page (which AI is switched on, and its limits).
(function(){
  function set(id,text,cls){var el=document.getElementById(id);if(!el)return;el.textContent=text;if(cls)el.className=cls;}
  function fail(ids){ids.forEach(function(id){set(id,'Unavailable','warn');});}
  fetch('/api/status',{cache:'no-store'}).then(function(r){if(!r.ok)throw Error();return r.json();}).then(function(s){
    var g=s&&s.groq;if(!g||typeof g.model!=='string')throw Error();
    set('live-groq',g.configured?'Yes':'No (AI features show a “not configured” notice)',g.configured?'ok':'warn');
    set('live-model',g.model);
    var b=Array.isArray(s.backups)?s.backups.map(function(x){return x.model;}):[];set('live-backup',b.length?b.join(', then '):'None configured');
  }).catch(function(){fail(['live-groq','live-model','live-backup']);});
  fetch('/api/cpp/tutor/config',{cache:'no-store'}).then(function(r){if(!r.ok)throw Error();return r.json();}).then(function(c){
    if(!c||!Number.isInteger(c.inputChars))throw Error();
    set('live-input',c.inputChars.toLocaleString('en')+' characters');
    set('live-history','Up to '+c.historyMessages+' messages, '+c.historyChars.toLocaleString('en')+' characters');
    set('live-timeout',(c.timeoutMs/1000)+' seconds');
  }).catch(function(){fail(['live-input','live-history','live-timeout']);});
})();
