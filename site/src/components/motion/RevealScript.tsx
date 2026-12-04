// Kaydırınca beliren öğeler. Bilerek React'ten bağımsız, satır içi bir betik:
// JavaScript paketleri yüklenmese de içerik görünür kalır (gizleme yalnızca html[data-js] varken),
// React'in yönetmediği data-in özniteliğini kullanır, böylece yeniden çizimler durumu silmez.
const SCRIPT = `(function(){
var d=document.documentElement;d.setAttribute('data-js','');
var io=null;
function scan(){
  var els=document.querySelectorAll('[data-reveal]:not([data-in]):not([data-watch])');
  if(!('IntersectionObserver' in window)){for(var i=0;i<els.length;i++)els[i].setAttribute('data-in','');return}
  if(!io)io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.setAttribute('data-in','');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:0.06});
  for(var j=0;j<els.length;j++){els[j].setAttribute('data-watch','');io.observe(els[j])}
}
function start(){scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
setTimeout(function(){var a=document.querySelectorAll('[data-reveal]:not([data-in])');for(var k=0;k<a.length;k++){var r=a[k].getBoundingClientRect();if(r.top<innerHeight)a[k].setAttribute('data-in','')}},1800);
})();`;

export function RevealScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
