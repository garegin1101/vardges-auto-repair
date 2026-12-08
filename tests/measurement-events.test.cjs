// Offline regression tests. No browser navigation, Google requests or real phone calls.
// Run: node --test tests/measurement-events.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'..','measurement-events.js'),'utf8');
const fake='G-OFFLINETEST';
const key='starline_analytics_consent_v1';
function simulate({useRealSource=false,host='starlinecollision.com',consent=null,lang='en',blocked=false,storageWriteFails=false,ready='complete',pathname='/free-estimate/'}={}){
 const scripts=[], events={}, windowEvents={}; let saved=consent,reloads=0;
 function element(tag){return {tag,children:[],style:{},listeners:{},appendChild(n){n.parent=this;this.children.push(n);},setAttribute(){},addEventListener(t,fn){this.listeners[t]=fn;},remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);}};}
 const body=element('body'), footer=element('footer');body.appendChild(footer);
 const location={hostname:host,origin:'https://'+host,pathname,href:'https://'+host+pathname+'?email=fake%40example.invalid#private',reload(){reloads++;}};
 const window={location,addEventListener(t,fn){windowEvents[t]=fn;}};
 function find(node,id){if(node.id===id)return node;for(const child of node.children){const f=find(child,id);if(f)return f;}return null;}
 const document={readyState:ready,body,head:{appendChild(s){scripts.push(s.src);}},documentElement:{lang},createElement:element,querySelector(s){return s==='footer'?footer:null;},getElementById(id){return find(body,id);},addEventListener(t,fn){(events[t]??=[]).push(fn);}};
 const localStorage={getItem(){if(blocked)throw Error('blocked');return saved;},setItem(k,v){if(blocked||storageWriteFails)throw Error('blocked');saved=v;}};
 const context=vm.createContext({window,document,location,localStorage});
 const code=useRealSource?source:source.replace('var ID=""','var ID="'+fake+'"');
 assert.ok(useRealSource||code!==source,'Update fixture explicitly if the staged ID declaration changes');
 const start=()=>vm.runInContext(code,context);start();
 return {window,scripts,document,events,start,footer,body,get reloads(){return reloads;},get saved(){return saved;},setConsent(v){saved=v;windowEvents.storage?.({key});},ready(){for(const f of events.DOMContentLoaded??[])f();},choose(value){const b=document.getElementById('starline-analytics-banner');assert.ok(b);b.children[value==='yes'?2:1].listeners.click();},preferences(){footer.children[0].listeners.click();},click(href){for(const f of events.click??[])f({target:{closest(){return href.startsWith('tel:')?{getAttribute(){return href;}}:null;}}});},calls(){return (window.dataLayer??[]).map(a=>Array.from(a));},phone(){return this.calls().filter(a=>a[0]==='event'&&a[1]==='starline_phone_click');}};
}
test('actual staged source remains inert even with consent',()=>{const a=simulate({useRealSource:true,consent:'yes'});a.click('tel:+13236774777');assert.equal(a.scripts.length,0);assert.equal(a.phone().length,0);});
test('non-production hostname is denied even with a fixture ID',()=>{const a=simulate({host:'preview.example.invalid',consent:'yes'});assert.equal(a.scripts.length,0);assert.equal(a.phone().length,0);});
test('before consent and after decline: no analytics',()=>{const a=simulate();a.click('tel:+13236774777');a.choose('no');a.click('tel:+13236774777');assert.equal(a.saved,'no');assert.equal(a.scripts.length,0);assert.equal(a.phone().length,0);});
test('accepted consent queues exactly one event per matching phone-link click',()=>{const a=simulate();a.choose('yes');a.click('tel:+1 (323) 677-4777');assert.equal(a.phone().length,1);a.click('tel:3236774777');assert.equal(a.phone().length,2);assert.equal(a.scripts.length,1);assert.equal(a.phone()[0][2].send_to,fake);assert.equal(a.phone()[0][2].contact_method,'telephone');assert.equal(a.phone()[0][2].page_location,'https://starlinecollision.com/free-estimate/');assert.deepEqual(Object.keys(a.phone()[0][2]).sort(),['contact_method','page_location','page_path','send_to']);});
test('irrelevant links do not record phone intent',()=>{const a=simulate({consent:'yes'});for(const href of ['tel:5550100','mailto:fake@example.invalid','/free-estimate/'])a.click(href);assert.equal(a.phone().length,0);});
test('duplicate script evaluation does not register duplicate tracking',()=>{const a=simulate({consent:'yes'});a.start();a.click('tel:+13236774777');assert.equal(a.scripts.length,1);assert.equal(a.phone().length,1);});
test('withdrawal stops phone events and regrant requests reload',()=>{const a=simulate({consent:'yes'});a.preferences();a.choose('no');assert.equal(a.window['ga-disable-'+fake],true);a.click('tel:+13236774777');assert.equal(a.phone().length,0);a.preferences();a.choose('yes');assert.equal(a.reloads,1);});
test('cross-tab withdrawal disables recording',()=>{const a=simulate({consent:'yes'});a.setConsent('no');a.click('tel:+13236774777');assert.equal(a.window['ga-disable-'+fake],true);assert.equal(a.phone().length,0);});
test('storage errors fail closed',()=>{for(const opt of [{blocked:true},{storageWriteFails:true}]){const a=simulate(opt);a.choose('yes');a.click('tel:+13236774777');assert.equal(a.scripts.length,0);assert.equal(a.phone().length,0);}});
test('Spanish preferences and deferred DOM initialization',()=>{const a=simulate({lang:'es',ready:'loading'});assert.equal(a.footer.children.length,0);a.ready();assert.equal(a.footer.children[0].textContent,'Preferencias de analítica');assert.equal(a.document.getElementById('starline-analytics-banner').children[2].textContent,'Aceptar');});
test('no ads config and no lead event from direct confirmation-page visits',()=>{for(const pathname of ['/estimate-received/','/es/solicitud-recibida/']){const a=simulate({consent:'yes',pathname});assert.equal(a.calls().filter(x=>x[0]==='config').length,1);assert.equal(a.calls().find(x=>x[0]==='config')[1],fake);assert.equal(a.calls().filter(x=>x[0]==='event').length,0);}});
