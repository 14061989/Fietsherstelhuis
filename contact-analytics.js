"use strict";
// Add the real measurement ID only after reviewing consent, privacy and GA4 settings.
// Empty ID disables all analytics and leaves the UI unchanged.
const FHN_GA4_ID = "G-WJB7YYSG1X";
function contactType(href) {
  if (/^tel:/i.test(href)) return "phone_click";
  if (/^mailto:/i.test(href)) return "email_click";
  if (/^https:\/\/(?:wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)(?:[/?#]|$)/i.test(href)) return "whatsapp_click";
  return null;
}
function install(w,d,id) {
  "use strict";
  if (!/^G-[A-Z0-9]+$/.test(id) || w.__fhnAnalytics) return;
  w.__fhnAnalytics=true;
  const key="fhn_analytics_consent_v1";
  let choice=null, loaded=false;
  try { choice=w.localStorage.getItem(key); } catch (_) {}
  if (choice!=="granted" && choice!=="denied") choice=null;
  function start() {
    if (choice!=="granted") return;
    w["ga-disable-"+id]=false;
    if (loaded) {
      w.gtag("consent","update",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
      return;
    }
    loaded=true;
    w.dataLayer=w.dataLayer||[];
    w.gtag=w.gtag||function(){w.dataLayer.push(arguments);};
    w.gtag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    w.gtag("js",new Date());
    const page=w.location.origin+w.location.pathname;
    w.gtag("config",id,{allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:false,page_location:page});
    let referrer="";
    try { if(d.referrer) referrer=new URL(d.referrer).origin; } catch (_) {}
    w.gtag("event","page_view",{send_to:id,page_location:page,page_referrer:referrer});
    const tag=d.createElement("script");tag.async=true;tag.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(id);d.head.appendChild(tag);
  }
  d.addEventListener("click",function(e){
    if(choice!=="granted"||!loaded)return;
    const link=e.target&&e.target.closest&&e.target.closest("a[href]");
    if(!link)return;
    const type=contactType(link.getAttribute("href")||"");
    if(!type)return;
    const placement=link.closest(".mobile-contact-bar")?"mobile_contact_bar":link.closest("header")?"header":link.closest(".hero")?"hero":link.closest("footer")?"footer":"content";
    w.gtag("event",type,{send_to:id,contact_placement:placement,page_path:w.location.pathname,page_location:w.location.origin+w.location.pathname});
  },true);
  const css=d.createElement("style");
  css.textContent=".fhn-analytics-panel[hidden]{display:none!important}.fhn-analytics-panel{position:fixed;z-index:10000;top:12px;right:12px;width:min(410px,calc(100% - 24px));max-height:calc(100vh - 24px);overflow:auto;background:#fff;color:#111;border:1px solid #444;border-radius:12px;padding:16px;box-shadow:0 6px 24px #0005;font:15px/1.5 Arial,sans-serif}.fhn-analytics-panel h2{font:700 19px/1.2 Arial,sans-serif;margin:0 0 8px}.fhn-analytics-panel p{margin:0 0 12px}.fhn-analytics-panel .fhn-choice{display:flex;flex-wrap:wrap;gap:8px}.fhn-analytics-panel button{flex:1;min-height:44px;background:#fff;color:#111;border:1px solid #444;border-radius:6px;padding:8px;font:inherit;cursor:pointer}.fhn-cookie-settings{background:none;color:inherit;border:0;text-decoration:underline;padding:8px;font:inherit;cursor:pointer}.fhn-analytics-panel button:focus-visible,.fhn-cookie-settings:focus-visible{outline:3px solid #527900;outline-offset:3px}";
  d.head.appendChild(css);
  const panel=d.createElement("aside");panel.className="fhn-analytics-panel";panel.setAttribute("aria-label","Keuze voor analytische cookies");panel.hidden=choice!==null;
  const heading=d.createElement("h2");heading.textContent="Uw privacykeuze";
  const explanation=d.createElement("p");explanation.textContent="Met uw toestemming gebruiken wij Google Analytics om te meten welke pagina’s worden bezocht en hoe vaak bezoekers op WhatsApp, bellen en e-mail klikken. Google verwerkt daarbij bezoekgegevens en gebruikt analytische cookies. We gebruiken dit niet voor advertentiepersonalisatie. Weigeren heeft geen gevolgen voor de website. U kunt uw keuze later wijzigen.";
  const controls=d.createElement("div");controls.className="fhn-choice";
  function choose(value){
    choice=value;try{w.localStorage.setItem(key,value);}catch(_){}
    panel.hidden=true;
    if(value==="granted"){start();return;}
    if(!loaded)return;
    w["ga-disable-"+id]=true;
    w.gtag("consent","update",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    for(const cookie of d.cookie.split(";")){
      const name=cookie.split("=")[0].trim();
      if(!/^_ga(?:_|$)/.test(name))continue;
      d.cookie=name+"=; Max-Age=0; Path=/";
      d.cookie=name+"=; Max-Age=0; Path=/; Domain=.fietsherstelhuis.nl";
    }
  }
  for(const [label,value] of [["Weigeren","denied"],["Toestaan","granted"]]){
    const button=d.createElement("button");button.type="button";button.textContent=label;button.addEventListener("click",()=>choose(value));controls.appendChild(button);
  }
  const policy=d.createElement("a");policy.href="/privacyverklaring.html";policy.textContent="Lees onze privacy- en cookieverklaring";policy.style.cssText="display:block;color:#3f5f00;text-decoration:underline;margin:0 0 12px";
  panel.appendChild(heading);panel.appendChild(explanation);panel.appendChild(policy);panel.appendChild(controls);d.body.appendChild(panel);
  const settings=d.createElement("button");settings.type="button";settings.className="fhn-cookie-settings";settings.textContent="Privacy- en cookie-instellingen";settings.addEventListener("click",()=>{panel.hidden=false;controls.querySelector("button").focus();});(d.querySelector("footer")||d.body).appendChild(settings);
  if(choice==="granted")start();
}
install(window,document,FHN_GA4_ID);
