/* Bearing catalogue download 20261231 */
(function(){
var L={en:"Download Bearing Catalogue (PDF)",zh:"下载轴承宣传册 (PDF)",ko:"베어링 카탈로그 다운로드 (PDF)",ja:"ベアリングカタログをダウンロード (PDF)",es:"Descargar catálogo de rodamientos (PDF)",ru:"Скачать каталог подшипников (PDF)",pt:"Baixar catálogo de rolamentos (PDF)",fr:"Télécharger le catalogue de roulements (PDF)",id:"Unduh Katalog Bearing (PDF)",vi:"Tải catalogue vòng bi (PDF)",th:"ดาวน์โหลดแคตตาล็อกตลับลูกปืน (PDF)",ms:"Muat turun Katalog Bearing (PDF)",ar:"تنزيل كتالوج المحامل (PDF)",bn:"বেয়ারিং ক্যাটালগ ডাউনলোড (PDF)",fa:"دانلود کاتالوگ بلبرینگ (PDF)",ha:"Sauke Katalog Bearing (PDF)",hi:"बेयरिंग कैटलॉग डाउनलोड करें (PDF)",sw:"Pakua Katalogi ya Bearing (PDF)",ta:"பேரிங் கேட்டலாக் பதிவிறக்கம் (PDF)",te:"బేరింగ్ కేటలాగ్ డౌన్‌లోడ్ (PDF)",tl:"I-download ang Bearing Catalogue (PDF)",ur:"بیرنگ کیٹلاگ ڈاؤن لوڈ کریں (PDF)"};
var lang=(document.documentElement.lang||"en").slice(0,2).toLowerCase();
var label=L[lang]||L.en;
function link(cls){var a=document.createElement("a");a.href="https://qdplasticbox.cn/Hengtuo-Bearing-Catalogue.pdf";a.download="Hengtuo-Bearing-Catalogue.pdf";a.className=cls;a.textContent="⬇ "+label;a.setAttribute("aria-label",label);return a;}
function run(){
 if(document.querySelector(".catalogue-download"))return;
 var hero=document.querySelector(".hero-btns");
 if(hero){var h=link("hero-btn catalogue-download");h.style.cssText="display:inline-flex;align-items:center;gap:6px;background:#c96a1b;color:#fff;border:2px solid #c96a1b;border-radius:999px;padding:10px 20px;font-weight:700;text-decoration:none";hero.appendChild(h);}
 var sec=document.querySelector(".site-footer .footer-section");
 if(sec){var p=document.createElement("p");var f=link("catalogue-download");f.style.cssText="display:inline-flex;align-items:center;gap:6px;background:#c96a1b;color:#fff;border-radius:999px;padding:8px 16px;font-weight:700;text-decoration:none;margin-top:10px";p.appendChild(f);sec.appendChild(p);}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
})();
