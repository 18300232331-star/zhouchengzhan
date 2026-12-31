/* Bearing catalogue download 20270101rbv4: PDF shipped as base64 text
   (push channel is UTF-8 only); fetched on click, saved as PDF blob. */
(function(){
var L={en:"Download Bearing Catalogue (PDF)",zh:"下载轴承宣传册 (PDF)",ko:"베어링 카탈로그 다운로드 (PDF)",ja:"ベアリングカタログをダウンロード (PDF)",es:"Descargar catálogo de rodamientos (PDF)",ru:"Скачать каталог подшипников (PDF)",pt:"Baixar catálogo de rolamentos (PDF)",id:"Unduh Katalog Bearing (PDF)",vi:"Tải catalogue vòng bi (PDF)",th:"ดาวน์โหลดแคตตาล็อกตลับลูกปืน (PDF)",ms:"Muat turun Katalog Bearing (PDF)",ar:"تنزيل كتالوج المحامل (PDF)"};
var lang=(document.documentElement.lang||"en").slice(0,2).toLowerCase();
var label=L[lang]||L.en;
function link(cls){var a=document.createElement("a");a.href="#";a.setAttribute("data-catdl","");a.className=cls;a.textContent="⬇ "+label;a.setAttribute("aria-label",label);return a;}
var cache=null;
function download(){
 if(!cache){cache=fetch("/Hengtuo-Bearing-Catalogue.b64.txt?v=20270101rbv4").then(function(r){if(!r.ok)throw new Error(r.status);return r.text();}).then(function(t){
  var bin=atob(t.replace(/\s/g,"")),bytes=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  return new Blob([bytes],{type:"application/pdf"});});}
 cache.then(function(blob){
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download="Hengtuo-Bearing-Catalogue.pdf";document.body.appendChild(a);a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},4000);
 }).catch(function(){cache=null;});
}
document.addEventListener("click",function(e){
 var a=e.target.closest?e.target.closest("[data-catdl]"):null;
 if(a){e.preventDefault();download();}
});
function run(){
 if(document.querySelector(".catalogue-download"))return;
 var hero=document.querySelector(".hero-btns");
 if(hero){var h=link("hero-btn catalogue-download");h.style.cssText="display:inline-flex;align-items:center;gap:6px;background:#c96a1b;color:#fff;border:2px solid #c96a1b;border-radius:999px;padding:10px 20px;font-weight:700;text-decoration:none";hero.appendChild(h);}
 var sec=document.querySelector(".site-footer .footer-section");
 if(sec){var p=document.createElement("p");var f=link("catalogue-download");f.style.cssText="display:inline-flex;align-items:center;gap:6px;background:#c96a1b;color:#fff;border-radius:999px;padding:8px 16px;font-weight:700;text-decoration:none;margin-top:10px";p.appendChild(f);sec.appendChild(p);}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
})();
