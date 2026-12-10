const CONFIG = {
  whatsapp: "91XXXXXXXXXX", // Replace with country code + number; digits only.
  phoneDisplay: "Add restaurant phone number",
  address: "Add verified restaurant address",
  mapsEmbed: "", // Paste a verified Google Maps embed URL here.
  instagram: "https://www.instagram.com/serima_garden_restaurant/"
};

const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
function waLink(message="Hello Serima Garden Restaurant, I would like to make an enquiry.") {
  const number = CONFIG.whatsapp.replace(/\D/g,"");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
function initHeader(){
  const header=$(".site-header"), toggle=$(".menu-toggle"), nav=$(".nav-links");
  const update=()=>header?.classList.toggle("scrolled",window.scrollY>40);
  window.addEventListener("scroll",update,{passive:true}); update();
  toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰";});
  $$(".nav-links a").forEach(a=>a.addEventListener("click",()=>nav?.classList.remove("open")));
  const page=location.pathname.split("/").pop()||"index.html";
  $$(".nav-links a").forEach(a=>{if(a.getAttribute("href")===page)a.classList.add("active");});
}
function initReveal(){
  const items=$$(".reveal");
  if(!("IntersectionObserver" in window)){items.forEach(x=>x.classList.add("visible"));return;}
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target);}}),{threshold:.12});
  items.forEach(x=>io.observe(x));
}
function initLoader(){
  const loader=$(".loader"); if(!loader)return;
  window.addEventListener("load",()=>setTimeout(()=>loader.classList.add("done"),350));
  setTimeout(()=>loader.classList.add("done"),1800);
}
function initWhatsApp(){
  $$(".whatsapp-link").forEach(a=>a.href=waLink(a.dataset.message||undefined));
  const floating=$(".whatsapp-float"); if(floating)floating.href=waLink();
  $$(".phone-display").forEach(el=>el.textContent=CONFIG.phoneDisplay);
  $$(".address-display").forEach(el=>el.textContent=CONFIG.address);
  const map=$("#map-frame"); if(map&&CONFIG.mapsEmbed)map.src=CONFIG.mapsEmbed;
}
function initBackTop(){
  const btn=$(".back-top"); if(!btn)return;
  window.addEventListener("scroll",()=>btn.classList.toggle("show",window.scrollY>500),{passive:true});
  btn.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
}
function initLightbox(){
  const box=$(".lightbox"); if(!box)return;
  const image=$("img",box);
  $$("[data-lightbox]").forEach(link=>link.addEventListener("click",e=>{e.preventDefault();image.src=link.dataset.lightbox;image.alt=link.dataset.alt||"Gallery photograph";box.classList.add("open");document.body.style.overflow="hidden";}));
  const close=()=>{box.classList.remove("open");document.body.style.overflow="";};
  $("button",box)?.addEventListener("click",close);
  box.addEventListener("click",e=>{if(e.target===box)close();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
}
function initMenuFilters(){
  const buttons=$$(".filter-btn"), cards=$$(".menu-item[data-category]");
  buttons.forEach(btn=>btn.addEventListener("click",()=>{buttons.forEach(b=>b.classList.remove("active"));btn.classList.add("active");const cat=btn.dataset.filter;cards.forEach(card=>card.hidden=cat!=="all"&&card.dataset.category!==cat);}));
}
function initForms(){
  $$("form[data-whatsapp-form]").forEach(form=>form.addEventListener("submit",e=>{
    e.preventDefault(); if(!form.reportValidity())return;
    const data=new FormData(form), type=form.dataset.whatsappForm;
    let msg=`Hello Serima Garden Restaurant, I would like to send a ${type} enquiry.\n\n`;
    for(const [key,value] of data.entries())if(String(value).trim())msg+=`${key.replace(/[_-]/g," ")}: ${value}\n`;
    msg+="\nPlease contact me with the details. Thank you.";
    if(CONFIG.whatsapp.includes("X")){alert("Please add the restaurant WhatsApp number in js/script.js before using enquiries.");return;}
    window.open(waLink(msg),"_blank","noopener");
    const status=$(".form-status",form); if(status)status.textContent="Your WhatsApp enquiry is ready. Please press Send in WhatsApp.";
    form.reset();
  }));
}
function initYear(){ $$(".year").forEach(el=>el.textContent=new Date().getFullYear()); }
document.addEventListener("DOMContentLoaded",()=>{initHeader();initReveal();initLoader();initWhatsApp();initBackTop();initLightbox();initMenuFilters();initForms();initYear();});
