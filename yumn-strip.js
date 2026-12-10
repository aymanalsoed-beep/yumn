/* شريط «من مواقع يُمن» — يُضاف في أسفل أي موقع تابع بسطر واحد:
   <script src="https://aaas.sa/yumn-strip.js" defer></script>
   لا يغيّر شيئًا في تصميم الموقع؛ يضيف شريطًا رفيعًا بلوني يُمن في آخر الصفحة. */
(function(){
  var SITES=[['دوّن','dawwin'],['لُقَط','luqat'],['مرقوم','marqum'],['دبّرها','dabbirha']];
  var here=location.hostname.split('.')[0];
  var links=SITES.filter(function(s){return s[1]!==here}).map(function(s){
    return '<a href="https://'+s[1]+'.aaas.sa" style="color:inherit;text-decoration:none;margin:0 8px">'+s[0]+'</a>';}).join('·');
  var el=document.createElement('div');
  el.setAttribute('dir','rtl');el.setAttribute('lang','ar');
  el.style.cssText='background:#4a1519;color:#e0c27a;font:14px/1.8 "IBM Plex Sans Arabic",Tahoma,sans-serif;text-align:center;padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px))';
  el.innerHTML='<a href="https://aaas.sa" style="color:inherit;font-weight:700;text-decoration:none">من مواقع يُمن</a> &nbsp;|&nbsp; '+links;
  (document.body||document.documentElement).appendChild(el);
})();
