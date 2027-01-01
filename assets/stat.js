/* Our own visitor count: page, language, referring site's name, device type and time zone. No cookie, nothing kept on the device. */
(()=>{const E='https://demouksfoxvbvtknorll.supabase.co/functions/v1/gmk-visit',n=performance.getEntriesByType('navigation')[0];
if(location.hostname!='gmkooo.com'||navigator.webdriver||!navigator.sendBeacon||/[?&]nocount\b/.test(location.search)||(n&&n.type!='navigate'))return;
let on=0;const go=()=>{if(on||document.prerendering||document.visibilityState!='visible')return;on=1;setTimeout(()=>{if(document.visibilityState!='visible'){on=0;return}
document.removeEventListener('visibilitychange',go);let r='',z='';try{r=new URL(document.referrer).hostname}catch(e){}try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
const u=navigator.userAgent,t=/iPad|Tablet|PlayBook|Silk/i.test(u)||(/Android/i.test(u)&&!/Mobile/i.test(u))||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1);
navigator.sendBeacon(E,JSON.stringify({p:location.pathname,l:document.documentElement.lang=='en'?'en':'ar',r,z,d:t?'tablet':/Mobi|iPhone|Android/i.test(u)?'phone':'desktop'}))},1500)};
document.addEventListener('visibilitychange',go);document.addEventListener('prerenderingchange',go);go()})();
