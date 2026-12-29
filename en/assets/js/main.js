/* inquiry-api switch 20261229: Formspree blocked, rewrite to self-hosted */
(function(){var API="https://www.cmwuzi.com/api/inquiry";
function rw(){document.querySelectorAll('form[action*="formspree.io"]').forEach(function(f){f.action=API;});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",rw);else rw();
var of=window.fetch;window.fetch=function(u,o){if(typeof u==="string"&&u.indexOf("formspree.io")!==-1)u=API;return of.call(this,u,o);};
})();
/**
 * Safety Boots Export Pro - main.js v1.0.3
 */

(function() {
    'use strict';

    // ========== åå°é¡¶é¨ï¼ç«å³ç»å®ï¼ä¸ä¾èµ DOMContentLoadedï¼ ==========
    function initBackToTop() {
        var btn = document.getElementById('backToTop');
        if (!btn) {
            // å¦ææé®è¿æ²¡æ¸²æï¼ç­ DOM å è½½å®åæ¾
            document.addEventListener('DOMContentLoaded', function() {
                var b = document.getElementById('backToTop');
                if (b) bindBackToTop(b);
            });
            return;
        }
        bindBackToTop(btn);
    }

    function bindBackToTop(btn) {
        btn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
    }

    initBackToTop();

    // ========== FAQ æé£ç´ + æ±å ¡èå ==========
    document.addEventListener('DOMContentLoaded', function() {
        // æ±å ¡èåï¼å¼å®¹ iOS Safariï¼
        var menuBtn = document.getElementById('mobileMenuBtn');
        var navMenu = document.getElementById('navMenu');
        if (menuBtn && navMenu) {
            // 线上旧页面仍带内联 onclick，和下面监听双重切换会抵消，先摘掉，只留这一套
            menuBtn.removeAttribute('onclick');
            menuBtn.onclick = null;
            var isTouchDevice = false;
            function toggleMenu() {
                menuBtn.classList.toggle('active');
                navMenu.classList.toggle('open');
            }
            // è§¦æ¸è®¾å¤ï¼ç¨ touchendï¼å¹¶é»æ­¢åç»­ click
            menuBtn.addEventListener('touchstart', function() {
                isTouchDevice = true;
            }, { passive: true });
            menuBtn.addEventListener('touchend', function(e) {
                e.preventDefault(); // é»æ­¢åç»­ click è§¦å
                toggleMenu();
            });
            // éè§¦æ¸è®¾å¤ï¼ç¨ click
            menuBtn.addEventListener('click', function(e) {
                if (isTouchDevice) {
                    isTouchDevice = false;
                    return; // è§¦æ¸è®¾å¤å·²ç± touchend å¤ç
                }
                toggleMenu();
            });
            navMenu.querySelectorAll('a').forEach(function(link) {
                link.addEventListener('click', function() {
                    menuBtn.classList.remove('active');
                    navMenu.classList.remove('open');
                });
            });
        }

        // FAQ æé£ç´
        document.querySelectorAll('.faq-question').forEach(function(question) {
            question.addEventListener('click', function() {
                var item = this.parentElement;
                var wasActive = item.classList.contains('active');
                document.querySelectorAll('.faq-item').forEach(function(i) {
                    i.classList.remove('active');
                });
                if (!wasActive) {
                    item.classList.add('active');
                }
            });
        });

        // ææºç«¯åç±»ä¸æè·³è½¬ï¼å¼å®¹ iOS Safariï¼
        // iOS Safari ææ¶ change äºä»¶ä¸è§¦åï¼éè¦ç¨ touchstart + blur åéä¿é
        function handleCatSelectChange(selectEl) {
            if (!selectEl) return;
            var redirecting = false;

            function doRedirect() {
                if (redirecting) return;
                var val = selectEl.value;
                if (val && val !== '') {
                    redirecting = true;
                    window.location.href = val;
                }
            }

            // æ åæ¹å¼
            selectEl.addEventListener('change', doRedirect);

            // iOS Safari å¼å®¹ï¼æäº iOS çæ¬ change ä¸è§¦å
            selectEl.addEventListener('blur', function() {
                setTimeout(doRedirect, 100);
            });

            // è§¦æ¸è®¾å¤é¢å¤ä¿é
            selectEl.addEventListener('touchend', function() {
                setTimeout(doRedirect, 300);
            });
        }

        // å»¶è¿ç»å®ï¼ç¡®ä¿ DOM å®å¨æ¸²æï¼iOS Safari éè¦ï¼
        function initCatSelects() {
            handleCatSelectChange(document.getElementById('mobileProductCatSelect'));
            handleCatSelectChange(document.getElementById('mobileNewsCatSelect'));
        }

        if (document.readyState === 'complete') {
            initCatSelects();
        } else {
            window.addEventListener('load', initCatSelects);
        }

        // ========== å¹³æ»æ»å¨ ==========
        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                var href = this.getAttribute('href');
                if (href.length > 1) {
                    var target = document.querySelector(href);
                    if (target) {
                        e.preventDefault();
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        });
    });

})();

/* Language dropdown toggle (all .lang-dropdown blocks).
   Bound on DOM ready so the menus open even if this script is ever moved
   to <head>; also closes any other open menu when one is opened. */
(function(){
  function initLangDropdowns(){
    document.querySelectorAll('.lang-dropdown').forEach(function(dd){
      var btn=dd.querySelector('.lang-btn'), menu=dd.querySelector('.lang-menu');
      if(!btn||!menu||btn.getAttribute('data-lang-bound')) return;
      btn.setAttribute('data-lang-bound','1');
      btn.addEventListener('click',function(e){
        e.stopPropagation();
        var wasOpen=menu.classList.contains('open');
        document.querySelectorAll('.lang-menu.open').forEach(function(m){m.classList.remove('open');});
        document.querySelectorAll('.lang-btn[aria-expanded="true"]').forEach(function(b){b.setAttribute('aria-expanded','false');});
        if(!wasOpen){menu.classList.add('open');btn.setAttribute('aria-expanded','true');}
      });
    });
    document.addEventListener('click',function(){document.querySelectorAll('.lang-menu.open').forEach(function(m){m.classList.remove('open');});document.querySelectorAll('.lang-btn[aria-expanded="true"]').forEach(function(b){b.setAttribute('aria-expanded','false');});});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.lang-menu.open').forEach(function(m){m.classList.remove('open');});}});
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',initLangDropdowns);}else{initLangDropdowns();}
})();

/* Google Ads lead conversion AW-10882891720: fires once per form submit, then submits. */
(function () {
  function fireLeadConversion(done) {
    var called = false;
    function go() { if (!called) { called = true; done(); } }
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'conversion', {
          'send_to': 'AW-10882891720/I5u4CJTP2aYdEMj_rsUo',
          'value': 1.0,
          'currency': 'CNY',
          'event_callback': go
        });
        setTimeout(go, 600);
      } else { go(); }
    } catch (e) { go(); }
  }
  function bind() {
    var forms = document.querySelectorAll('form[action*="www.cmwuzi.com/api/inquiry"]');
    for (var i = 0; i < forms.length; i++) {
      (function (f) {
        f.addEventListener('submit', function (ev) {
          if (f.getAttribute('data-cm-conv')) return;
          ev.preventDefault();
          f.setAttribute('data-cm-conv', '1');
          var src = f.querySelector('input[name="source"]');
          if (src) { src.value = "轴承询盘 · " + location.origin + location.pathname; }
          fireLeadConversion(function () { f.submit(); });
        });
      })(forms[i]);
    }
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', bind); } else { bind(); }
})();

/* borrowed-features 20261213: WhatsApp prefill + product magnifier + inquiry popup */
(function(){
"use strict";
var host=location.hostname.replace(/^www\./,"");
var lang=(document.documentElement.lang||"en").toLowerCase().slice(0,2);
var T={
en:{wa:"Hello! I found your website "+host+" and I'm interested in: ",h:"Looking for a wholesale quote?",p:"Tell us the product and quantity — we reply with price, MOQ and lead time.",w:"Chat on WhatsApp",f:"Send an inquiry"},
zh:{wa:"您好！我在贵站 "+host+" 看到这个产品，想咨询批发：",h:"需要批发报价吗？",p:"告诉我们产品和数量，我们回复价格、起订量和交期。",w:"WhatsApp 聊天",f:"发送询盘"},
ko:{wa:"안녕하세요! "+host+" 사이트에서 이 제품을 보고 도매 문의를 드립니다: ",h:"도매 견적이 필요하신가요?",p:"제품과 수량을 알려주시면 가격, 최소주문량, 납기를 회신드립니다.",w:"WhatsApp 상담",f:"문의 보내기"},
ja:{wa:"こんにちは！"+host+" でこの商品を見て、卸売の問い合わせをしたいです：",h:"卸売見積もりが必要ですか？",p:"商品と数量をお知らせください。価格・最小ロット・納期を返信します。",w:"WhatsAppで相談",f:"問い合わせを送る"},
es:{wa:"¡Hola! Encontré su sitio "+host+" y me interesa: ",h:"¿Busca una cotización mayorista?",p:"Díganos el producto y la cantidad; respondemos con precio, MOQ y plazo.",w:"Chat por WhatsApp",f:"Enviar consulta"},
ar:{wa:"مرحبًا! وجدت موقعكم "+host+" وأنا مهتم بـ: ",h:"هل تبحث عن عرض سعر بالجملة؟",p:"أخبرنا بالمنتج والكمية وسنرد بالسعر والحد الأدنى ومدة التسليم.",w:"محادثة واتساب",f:"إرسال استفسار"},
ru:{wa:"Здравствуйте! Нашёл ваш сайт "+host+", интересует: ",h:"Нужна оптовая цена?",p:"Укажите товар и количество — ответим с ценой, MOQ и сроком.",w:"Чат в WhatsApp",f:"Отправить запрос"},
pt:{wa:"Olá! Encontrei seu site "+host+" e tenho interesse em: ",h:"Procurando cotação no atacado?",p:"Informe o produto e a quantidade; respondemos com preço, MOQ e prazo.",w:"Conversar no WhatsApp",f:"Enviar consulta"},
fr:{wa:"Bonjour ! J'ai trouvé votre site "+host+" et je suis intéressé par : ",h:"Vous cherchez un devis de gros ?",p:"Indiquez le produit et la quantité ; nous répondons avec prix, MOQ et délai.",w:"Discuter sur WhatsApp",f:"Envoyer une demande"},
id:{wa:"Halo! Saya menemukan situs "+host+" dan tertarik dengan: ",h:"Butuh penawaran grosir?",p:"Sebutkan produk dan jumlahnya; kami balas harga, MOQ, dan waktu produksi.",w:"Chat WhatsApp",f:"Kirim pertanyaan"},
vi:{wa:"Xin chào! Tôi thấy trang "+host+" và quan tâm đến: ",h:"Bạn cần báo giá sỉ?",p:"Cho chúng tôi biết sản phẩm và số lượng; chúng tôi báo giá, MOQ và thời gian giao.",w:"Chat WhatsApp",f:"Gửi yêu cầu"},
th:{wa:"สวัสดีครับ! ผมเห็นเว็บไซต์ "+host+" และสนใจ: ",h:"ต้องการใบเสนอราคาขายส่งไหม?",p:"บอกสินค้าและจำนวน เราจะตอบราคา MOQ และเวลาผลิต",w:"แชท WhatsApp",f:"ส่งคำถาม"},
ms:{wa:"Helo! Saya jumpa laman "+host+" dan berminat dengan: ",h:"Perlukan sebut harga borong?",p:"Beritahu produk dan kuantiti; kami balas harga, MOQ dan masa siap.",w:"Sembang WhatsApp",f:"Hantar pertanyaan"}
};
var t=T[lang]||T.en;
function pageTitle(){var s=(document.title||"").split(/[|–—]/)[0].trim();return s.length>70?s.slice(0,70):s;}
var waMsg=t.wa+pageTitle();
var waLinks=document.querySelectorAll('a[href*="wa.me/8618300232331"]');
for(var i=0;i<waLinks.length;i++){var a=waLinks[i];
  if(a.href.indexOf("text=")===-1){a.href+=(a.href.indexOf("?")===-1?"?":"&")+"text="+encodeURIComponent(waMsg);}
  a.addEventListener("click",function(){try{sessionStorage.setItem("waClicked","1");}catch(e){}});
}
/* product image magnifier */
if(/\/products\/|product-\d+\.html/.test(location.pathname)){
  var imgs=document.querySelectorAll("main img, article img, .pd-main, .product img, .gallery img");
  imgs.forEach(function(img){
    if(/logo|icon|qr/i.test(img.className+" "+img.src))return;
    function arm(){
      if(img.naturalWidth<500||img.clientWidth<220)return;
      img.style.cursor="zoom-in";img.style.transition="transform .18s ease";
      img.addEventListener("mousemove",function(e){
        var r=img.getBoundingClientRect();
        img.style.transformOrigin=((e.clientX-r.left)/r.width*100)+"% "+((e.clientY-r.top)/r.height*100)+"%";
        img.style.transform="scale(2)";img.style.position="relative";img.style.zIndex="6";
        img.style.boxShadow="0 12px 40px rgba(0,0,0,.35)";
      });
      img.addEventListener("mouseleave",function(){img.style.transform="";img.style.zIndex="";img.style.boxShadow="";});
      img.addEventListener("click",function(e){
        if(img.style.transform){img.style.transform="";img.style.zIndex="";img.style.boxShadow="";}
        else{var r=img.getBoundingClientRect();
          img.style.transformOrigin=((e.clientX-r.left)/r.width*100)+"% "+((e.clientY-r.top)/r.height*100)+"%";
          img.style.transform="scale(2)";img.style.position="relative";img.style.zIndex="6";
          img.style.boxShadow="0 12px 40px rgba(0,0,0,.35)";}
      });
    }
    if(img.complete)arm();else img.addEventListener("load",arm);
  });
}
/* GA4+GTM 20261213: GA4 direct gtag per site + shared GTM container GTM-PJFLJMVD.
   Do NOT add a GA4 tag inside GTM later without removing this direct gtag (double count). */
(function(){
var M={"jishto.cn":"G-MZQE199Q4B","qizhonggj.cn":"G-9X6D6DL3JD","huosidun.com.cn":"G-8PDFRSVCY1","cmgloves.cn":"G-6KT3H3KWXL","cmvest.cn":"G-11VXDDM2K0"};
var id=M[location.hostname.replace(/^www\./,"")];
if(!id)return;
function load(){
var s=document.createElement("script");s.async=true;
s.src="https://www.googletagmanager.com/gtag/js?id="+id;
document.head.appendChild(s);
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag("js",new Date());
gtag("config",id);
if(!/qizhonggj\.cn|huosidun\.com\.cn/.test(location.hostname)){(function(w,d,sc,l,i){w[l]=w[l]||[];w[l].push({"gtm.start":new Date().getTime(),event:"gtm.js"});
var f=d.getElementsByTagName(sc)[0],j=d.createElement(sc),dl=l!="dataLayer"?"&l="+l:"";
j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i+dl;
f.parentNode.insertBefore(j,f);})(window,document,"script","dataLayer","GTM-PJFLJMVD");}
}
if("requestIdleCallback" in window){requestIdleCallback(load,{timeout:4000});}else{setTimeout(load,2500);}
})();

/* Trust/quote strip 20261213 (peer-borrowed: MOQ numbers + 3-line WhatsApp quote prompt) */
(function(){
var host=location.hostname.replace(/^www\./,"");
var lang=(document.documentElement.lang||"en").slice(0,2);
var MOQ={
"jishto.cn":{en:"Trial 50 pairs · Wholesale 300+ · OEM 500 pairs/colour",zh:"试单50双 · 批发300双起 · OEM每色500双起",ko:"시험 주문 50켤레 · 도매 300켤레부터 · OEM 색상당 500켤레부터",ja:"試し注文50足 · 卸300足〜 · OEM 1色500足〜"},
"qizhonggj.cn":{en:"Wholesale only",zh:"只做批发",ko:"도매 전용",ja:"卸売専用"},
"huosidun.com.cn":{en:"MOQ 50 pcs per model · Max outer diameter 600 mm",zh:"每型号50件起订 · 最大外径600mm",ko:"모델당 최소 50개 · 최대 외경 600mm",ja:"1型番50個〜 · 最大外径600mm"},
"cmgloves.cn":{en:"Trial 50 pairs · Wholesale 300+ · OEM 500 pairs",zh:"试单50双 · 批发300双起 · OEM 500双起",ko:"시험 주문 50켤레 · 도매 300켤레부터 · OEM 500켤레부터",ja:"試し注文50双 · 卸300双〜 · OEM 500双〜"},
"cmvest.cn":{en:"Wholesale only",zh:"只做批发",ko:"도매 전용",ja:"卸売専用"}
};
var ASK={
en:"Send product + quantity + destination on WhatsApp for a fast quote",
zh:"WhatsApp 发产品+数量+目的地，快速报价",
ko:"카카오톡/WhatsApp으로 제품+수량+목적지를 보내주시면 빠르게 견적드립니다",
ja:"WhatsAppで製品+数量+仕向地を送るとすぐ見積もり"
};
var m=MOQ[host]; if(!m)return;
function add(){
 if(document.getElementById("trust-strip"))return;
 var d=document.createElement("div"); d.id="trust-strip";
 d.style.cssText="background:#0f2a4a;color:#fff;text-align:center;padding:14px 56px 14px 16px;font-size:14.5px;line-height:1.6";
 var a=document.createElement("a");
 a.href="https://wa.me/8618300232331"; a.target="_blank"; a.rel="noopener";
 a.style.cssText="color:#ffd166;font-weight:700;text-decoration:underline";
 a.textContent=ASK[lang]||ASK.en;
 d.textContent=(m[lang]||m.en)+" — ";
 d.appendChild(a);
 var f=document.querySelector("footer");
 if(f&&f.parentNode){f.parentNode.insertBefore(d,f);}else{document.body.appendChild(d);}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
})();

/* Heatmap recorder idle-load 20261214 (tag removed for speed) */
(function(){
var M={"jishto.cn":"67ada3ff-fa00-40d1-941c-f4e08e4457eb","qizhonggj.cn":"818e88b4-4994-4c42-be84-cbedc9a1e986","huosidun.com.cn":"c08b6caf-e113-43e9-a12d-0769407ab3f3","cmgloves.cn":"2f7dc912-326b-4f45-8591-62f598d7e0f8","cmvest.cn":"c61191a4-92a0-429c-a20c-407fb5ac8dac"};
var id=M[location.hostname.replace(/^www\./,"")]; if(!id)return;
function load(){var s=document.createElement("script");s.async=true;s.src="https://tj.qizhonggj.cn/recorder-real.js";s.setAttribute("data-website-id",id);document.head.appendChild(s);}
if("requestIdleCallback" in window){requestIdleCallback(load,{timeout:6000});}else{setTimeout(load,4000);}
})();

/* Process strip 20261214 (borrowed from lifasourcing.com: clear next steps) */
(function(){
var lang=(document.documentElement.lang||"en").slice(0,2);
var T={
en:["1. Send inquiry","2. Get quote","3. Approve sample","4. Production + QC","5. Ship & documents"],
zh:["1. 发询盘","2. 报价","3. 确认样品","4. 生产+质检","5. 发货+单证"],
ko:["1. 문의","2. 견적","3. 샘플 확인","4. 생산+검품","5. 선적+서류"],
ja:["1. お問い合わせ","2. 見積もり","3. サンプル確認","4. 生産+検品","5. 出荷+書類"]};
var steps=T[lang]||T.en;
function add(){
 if(document.getElementById("process-strip"))return;
 var d=document.createElement("div"); d.id="process-strip";
 d.style.cssText="background:#eef2f6;color:#0f2a4a;text-align:center;padding:12px 56px 12px 16px;font-size:14px;font-weight:600";
 d.textContent=steps.join("  →  ");
 var t=document.getElementById("trust-strip");
 if(t&&t.parentNode){t.parentNode.insertBefore(d,t);}
 else{var f=document.querySelector("footer"); if(f&&f.parentNode)f.parentNode.insertBefore(d,f); else document.body.appendChild(d);}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
})();

/* Free FAQ assistant v3 20261215: product knowledge + free-text keyword answers */
(function(){
var host=location.hostname.replace(/^www\./,"");
var lang=(document.documentElement.lang||"en").slice(0,2);
var SITE={
"jishto.cn":{prod:{en:"safety shoes (steel toe, puncture-resistant work shoes)",zh:"劳保鞋（钢头、防砸防刺穿）",ko:"안전화(스틸토, 방찌름)",ja:"安全靴（鋼先芯、踏み抜き防止）"},
 moq:{en:"Trial 50 pairs, wholesale 300+ pairs, OEM 500 pairs per colour.",zh:"试单50双，批发300双起，OEM每色500双起。",ko:"시험 50켤레, 도매 300켤레부터, OEM 색상당 500켤레.",ja:"試し50足、卸300足〜、OEM 1色500足〜。"},
 extra:{en:"Sizes EU 38-46. In-stock colours for small orders; custom colours from 500 pairs.",zh:"尺码 EU 38–46。小单选现货颜色，定做颜色500双起。",ko:"사이즈 EU 38-46. 소량은 재고 색상, 맞춤 색상은 500켤레부터.",ja:"サイズEU 38-46。小ロットは在庫色、カスタム色は500足〜。"}},
"qizhonggj.cn":{prod:{en:"hotel towels, bath towels, face towels and textile sets",zh:"酒店毛巾、浴巾、面巾和纺织套装",ko:"호텔 타월, 바스 타월, 페이스 타월",ja:"ホテルタオル、バスタオル、フェイスタオル"},
 moq:{en:"Wholesale only.",zh:"只做批发。",ko:"도매 전용.",ja:"卸売専用。"},
 extra:{en:"Size, GSM, colour, logo embroidery and packaging can be customised.",zh:"尺寸、克重、颜色、刺绣logo、包装都能定制。",ko:"사이즈, GSM, 색상, 자수 로고, 포장 맞춤 가능.",ja:"サイズ、GSM、色、刺繍ロゴ、包装カスタム可。"}},
"huosidun.com.cn":{prod:{en:"ball bearings and roller bearings (outer diameter up to 600 mm)",zh:"球轴承和滚子轴承（外径最大600mm）",ko:"볼 베어링, 롤러 베어링(외경 최대 600mm)",ja:"ボールベアリング、ローラーベアリング（外径最大600mm）"},
 moq:{en:"MOQ 50 pcs per model.",zh:"每型号50件起订。",ko:"모델당 최소 50개.",ja:"1型番50個〜。"},
 extra:{en:"Send the bearing model number and quantity for an exact quote.",zh:"发轴承型号和数量，我们报准确价。",ko:"베어링 모델 번호와 수량을 보내주세요.",ja:"型番と数量を送ると正確に見積もりします。"}},
"cmgloves.cn":{prod:{en:"string knit work gloves and disposable non-woven shoe covers / caps",zh:"线手套和无纺布一次性鞋套/帽子",ko:"면장갑, 일회용 부직포 신발커버/캡",ja:"軍手、不織布使い捨てシューズカバー/キャップ"},
 moq:{en:"Trial 50 pairs, wholesale 300+ pairs, OEM 500 pairs.",zh:"试单50双，批发300双起，OEM 500双起。",ko:"시험 50켤레, 도매 300켤레부터, OEM 500켤레.",ja:"試し50双、卸300双〜、OEM 500双〜。"},
 extra:{en:"Cotton, polyester-cotton and nylon options in different weights.",zh:"棉纱、涤棉、尼龙多种材质和克重可选。",ko:"면, 폴리면, 나일론 다양한 재질과 중량.",ja:"綿、ポリ綿、ナイロン各種素材と重量。"}},
"cmvest.cn":{prod:{en:"rain boots, raincoats, disposable aprons and sleeve covers",zh:"雨靴、雨衣、一次性围裙和套袖",ko:"장화, 우비, 일회용 앞치마, 토시",ja:"長靴、レインコート、使い捨てエプロン、アームカバー"},
 moq:{en:"Wholesale only.",zh:"只做批发。",ko:"도매 전용.",ja:"卸売専用。"},
 extra:{en:"PU and PVC options. Tell us the item and quantity for a quote.",zh:"PU和PVC材质可选。告诉我们品类和数量即可报价。",ko:"PU, PVC 재질 선택 가능. 품목과 수량을 알려주세요.",ja:"PU、PVC素材選択可。品目と数量をどうぞ。"}}
};
var s=SITE[host]||SITE["jishto.cn"];
function L(o){return o[lang]||o.en;}
var T={
en:{name:"Anna · Sales Assistant",hello:"Hi! We make "+L(s.prod)+". Ask me anything, or tap a question below.",open:"Ask Anna",
 q:["Minimum order?","Samples?","Custom logo / OEM?","Lead time?","How to get a quote?"],
 a:["MOQ","Samples are paid (sample fee + freight by buyer) and can be deducted from your bulk order. Send the model and quantity and we will confirm the sample cost.","Yes. Size, colour, logo and packaging can be customised. Send your logo and requirements and we will confirm what is possible and the cost.","Lead time depends on model and quantity. Send product + quantity + destination and we will confirm the schedule with the quote.","Send product + quantity + destination on WhatsApp and we will reply with a quote."],
 cta:"Chat on WhatsApp",online:"Online · replies fast",ph:"Type your question…",send:"Send",
 price:"Prices depend on model, quantity and destination. Send those three on WhatsApp and we will quote fast. "+L(s.moq),
 ship:"We ship worldwide from Qingdao, China. Send your destination city/port and quantity and we will check freight options (EXW / FOB / CIF).",
 pay:"Bank transfer (T/T) prepaid is standard. For large orders, 30% deposit + 70% before shipment can be discussed.",
 cert:"We provide factory test reports with the goods. Tell us which standard your market needs and we will confirm what documents we can supply.",
 size:L(s.extra), unknown:"Good question. For an accurate answer, send it on WhatsApp with the product and quantity — we reply fast."},
zh:{name:"Anna · 销售助理",hello:"您好！我们做"+L(s.prod)+"。直接打字问我，或点下面的问题。",open:"问 Anna",
 q:["起订量多少？","样品怎么订？","能定制logo吗？","交期多久？","怎么报价？"],
 a:["MOQ","样品收费（样品费+运费买家付），下大货可抵扣。发型号和数量，我们确认样品费用。","可以。尺寸、颜色、logo、包装都能定制，发logo和要求过来，我们确认能不能做和费用。","交期看型号和数量。发产品+数量+目的地，报价时一起确认排期。","WhatsApp发产品+数量+目的地，我们回复报价。"],
 cta:"WhatsApp 聊聊",online:"在线 · 回复快",ph:"输入你的问题…",send:"发送",
 price:"价格看型号、数量和目的地。WhatsApp发这三样，我们快速报价。"+L(s.moq),
 ship:"青岛发货，全球可达。发目的城市/港口和数量，我们查运费（EXW/FOB/CIF都能报）。",
 pay:"银行转账预付为主。大单可谈30%定金+发货前付清70%。",
 cert:"随货提供工厂检测报告。告诉我们你市场需要什么标准，我们确认能提供哪些文件。",
 size:L(s.extra), unknown:"这个问题发WhatsApp问我们最准，带上产品和数量，回复很快。"},
ko:{name:"Anna · 영업 어시스턴트",hello:"안녕하세요! "+L(s.prod)+" 전문입니다. 궁금한 점을 입력하거나 아래 질문을 눌러주세요.",open:"Anna에게 문의",
 q:["최소 주문 수량은?","샘플은 어떻게 주문하나요?","로고 맞춤 가능한가요?","납기는 얼마나 걸리나요?","견적은 어떻게 받나요?"],
 a:["MOQ","샘플은 유료입니다(샘플비+운송비 구매자 부담, 본주문 시 차감 가능). 모델과 수량을 보내주시면 샘플 비용을 확인해 드립니다.","가능합니다. 사이즈, 색상, 로고, 포장 맞춤 가능합니다. 로고와 요구사항을 보내주시면 가능 여부와 비용을 확인해 드립니다.","납기는 모델과 수량에 따라 다릅니다. 제품+수량+목적지를 보내주시면 견적과 함께 일정을 확인해 드립니다.","카카오톡/WhatsApp으로 제품+수량+목적지를 보내주시면 견적을 드립니다."],
 cta:"WhatsApp 상담",online:"온라인 · 빠른 답변",ph:"질문을 입력하세요…",send:"보내기",
 price:"가격은 모델, 수량, 목적지에 따라 다릅니다. 세 가지를 보내주시면 빠르게 견적 드립니다. "+L(s.moq),
 ship:"중국 칭다오에서 전 세계 배송합니다. 목적지와 수량을 알려주시면 운임을 확인해 드립니다.",
 pay:"은행 송금 선불이 기본입니다. 대량 주문은 계약금 30% + 선적 전 70% 협의 가능합니다.",
 cert:"제품과 함께 공장 시험 보고서를 제공합니다. 필요한 기준을 알려주세요.",
 size:L(s.extra), unknown:"정확한 답변을 위해 제품과 수량을 카카오톡/WhatsApp으로 보내주세요."},
ja:{name:"Anna · 営業アシスタント",hello:"こんにちは！"+L(s.prod)+"の専門です。質問を入力するか、下をタップしてください。",open:"Annaに質問",
 q:["最低注文数は？","サンプルは？","ロゴカスタムは？","納期は？","見積もり方法は？"],
 a:["MOQ","サンプルは有料です（サンプル代+送料は購入者負担、本注文で差し引き可）。型番と数量を送ると費用を確認します。","可能です。サイズ、色、ロゴ、包装のカスタムができます。ロゴと要望を送ると可否と費用を確認します。","納期は型番と数量によります。製品+数量+仕向地を送ると見積もりと一緒に確認します。","WhatsAppで製品+数量+仕向地を送ると見積もりを返します。"],
 cta:"WhatsAppで相談",online:"オンライン · 返信早い",ph:"質問を入力…",send:"送信",
 price:"価格は型番、数量、仕向地によります。3点を送るとすぐ見積もりします。"+L(s.moq),
 ship:"青島から世界中へ発送します。仕向地と数量を送ると運賃を確認します。",
 pay:"銀行送金前払いが基本です。大口は手付30%+出荷前70%も相談可。",
 cert:"工場試験報告書を同梱します。必要な規格を教えてください。",
 size:L(s.extra), unknown:"正確な回答のため、製品と数量をWhatsAppで送ってください。"}
};
var t=T[lang]||T.en;

var TOPICS=[
 [/glove.*material|material.*glove|手套.*材质|材质.*手套|장갑.*재질|軍手.*素材/i,{en:"String knit gloves: cotton, polyester-cotton and nylon, different weights.",zh:"线手套有棉纱、涤棉、尼龙，多种克重。",ko:"면장갑: 면, 폴리면, 나일론 다양한 중량.",ja:"軍手：綿、ポリ綿、ナイロン各種重量。"}],
 [/face towel|hand towel|面巾|手巾|페이스 타월|フェイスタオル/i,{en:"Face towel is smaller (about 30x30-35x35cm) for face; hand towel is larger (about 35x75-50x100cm) for hands.",zh:"面巾小（约30×30–35×35）擦脸，手巾大（约35×75–50×100）擦手。",ko:"페이스 타월은 작고 핸드 타월은 더 큽니다.",ja:"フェイスタオルは小さく、ハンドタオルは大きめです。"}],
 [/precision|p0|p5|p6|精度|정밀|精度/i,{en:"Standard precision P0, P6 and P5 available by model. Send model + quantity.",zh:"轴承精度 P0、P6、P5 按型号可选，发型号数量确认。",ko:"정밀도 P0, P6, P5 모델별 가능.",ja:"精度P0、P6、P5は型番により可。"}],

 [/wash|machine wash|机洗|水洗|세탁|洗濯/i,{en:"Do not machine wash safety shoes. Wipe with a damp cloth and air dry. Guide: /news/can-you-wash-safety-shoes",zh:"劳保鞋不要机洗，湿布擦净、阴干即可。",ko:"안전화는 세탁기 사용 금지, 젖은 천으로 닦아 그늘 건조.",ja:"安全靴は洗濯機不可、湿らせた布で拭いて陰干し。"}],
 [/6212|6211|6205|6305/i,{en:"Yes, we supply 6212 and other deep groove ball bearings. Send quantity for a quote: /en/news-buy-6212-bearing-wholesale",zh:"6212 等深沟球轴承有货，发数量报价。",ko:"6212 등 베어링 공급 가능, 수량을 보내주세요.",ja:"6212など供給可、数量を送ってください。"}],
 [/cut.resist|cut proof|防割|방절|耐切創/i,{en:"Our string knit gloves are NOT cut-resistant. They are for general handling, grip and comfort.",zh:"线手套不防割，用于一般搬运、抓握和舒适佩戴。",ko:"면장갑은 방절 기능이 없습니다. 일반 작업용입니다.",ja:"軍手は耐切創ではありません。一般作業用です。"}],
 [/\bpu\b|pvc|material|材质|재질|素材/i,{en:"Rain gear in PU and PVC. PU is softer/lighter, PVC is tougher/cheaper. Tell us the item.",zh:"雨具 PU 和 PVC 都有，PU 更软更轻，PVC 更耐用便宜。",ko:"PU와 PVC 모두 가능. PU는 가볍고 부드럽고 PVC는 튼튼하고 저렴합니다.",ja:"PUとPVC両方あり。PUは軽く柔らかく、PVCは丈夫で安いです。"}],
 [/how long.*last|lifespan|寿命|多久坏|수명|寿命/i,{en:"Raincoat life depends on material and use; PVC typically 2-4 seasons with care. Guide: /en/news/how-long-do-raincoats-last",zh:"雨衣寿命看材质和使用，PVC 一般 2–4 季。",ko:"우비 수명은 재질과 사용에 따라 다르며 PVC는 보통 2-4시즌.",ja:"レインコート寿命は素材と使用次第、PVCは通常2-4シーズン。"}],
 [/mínimo|minimo|quantidade mínima|quantité|mindest|الحد الأدنى/i,{en:"MOQ: trial 50, wholesale 300+, OEM 500.",zh:"起订：试单50、批发300+、OEM 500。",ko:"MOQ: 시험 50, 도매 300+, OEM 500.",ja:"MOQ：試し50、卸300+、OEM 500。"}],
 [/waterproof|防滑|防水|방수|防水/i,{en:"Tell us the model and use scene; we confirm waterproof/anti-slip specs before quoting.",zh:"发型号和使用场景，报价前确认防水防滑规格。",ko:"모델과 사용 장면을 알려주시면 사양을 확인합니다.",ja:"型番と使用場面を送ると仕様を確認します。"}],
 [/catalog|catalogue|画册|目录|카탈로그|カタログ/i,{en:"Catalogue download is at the bottom of this page (PDF).",zh:"画册下载在本页底部（PDF）。",ko:"카탈로그는 페이지 하단에서 PDF 다운로드.",ja:"カタログはページ下部からPDFダウンロード。"}]
];

var RULES=[
 [/ship|freight|delivery|fob|cif|运费|发货|物流|배송|운임|送料|配送/i,"ship"],
 [/price|cost|how much|quote|多少钱|价格|报价|가격|견적|価格|見積もり/i,"price"],
 [/pay|deposit|t\/t|付款|定金|支付|결제|계약금|支払い|手付/i,"pay"],
 [/certif|test report|standard|认证|检测|证书|인증|시험|認証|規格/i,"cert"],
 [/size|colour|color|gsm|weight|尺码|尺寸|颜色|克重|사이즈|색상|サイズ|色/i,"size"],
 [/moq|minimum|起订|最小|최소|最低/i,"moq"],
 [/sample|样品|샘플|サンプル/i,"sample"],
 [/logo|oem|custom|定制|맞춤|カスタム/i,"custom"],
 [/lead time|how long|交期|多久|납기|納期/i,"lead"]
];

/* AI selector 20261219 bearings only: use->candidates->params->inquiry with model. Params verified on site buy pages. */
var BEARINGS=[["6204",20,47,14],["6205",25,52,15],["6206",30,62,16],["6210",50,90,20],["6212",60,110,22],["6214",70,125,24],["6215",75,130,25]];
function selector(text){
 if(host!=="huosidun.com.cn")return null;
 var m=text.match(/\b(62\d{2})\b/);
 var shaft=text.match(/(\d{2,3})\s*mm/);
 var use=/motor|pump|fan|conveyor|电机|水泵|风机|输送|모터|펌프|モーター|ポンプ/i.test(text);
 if(!m&&!shaft&&!use)return null;
 var cands=BEARINGS.filter(function(b){return (m&&b[0]===m[1])||(shaft&&b[1]==+shaft[1]);});
 if(!cands.length&&shaft){cands=BEARINGS.slice().sort(function(a,b){return Math.abs(a[1]-shaft[1])-Math.abs(b[1]-shaft[1]);}).slice(0,3);}
 if(!cands.length)cands=BEARINGS.slice(0,3);
 var lines=cands.map(function(b){return b[0]+": bore "+b[1]+"mm / OD "+b[2]+"mm / width "+b[3]+"mm";}).join(" | ");
 var model=cands[0][0];
 return (lang==="zh"?"候选型号（参数对照）：":"Candidate models (compare): ")+lines+(lang==="zh"?"。未确认：密封/游隙/精度/数量，确认后报价。带型号询价：":" Unconfirmed: seal/clearance/precision/quantity. Inquiry with model: ")+"https://wa.me/8618300232331?text="+encodeURIComponent("Bearing "+model+" inquiry, quantity: ");
}
function answer(text){ var sel=selector(text); if(sel)return sel;
 for(var j=0;j<TOPICS.length;j++){if(TOPICS[j][0].test(text))return TOPICS[j][1][lang]||TOPICS[j][1].en;}
 for(var i=0;i<RULES.length;i++){ if(RULES[i][0].test(text)){
  var k=RULES[i][1];
  if(k==="moq")return L(s.moq);
  if(k==="sample")return t.a[1]; if(k==="custom")return t.a[2]; if(k==="lead")return t.a[3];
  return t[k];
 }}
 return t.unknown;
}
var css="#faq-assistant{position:fixed;left:16px;bottom:16px;z-index:9998;font-family:inherit}"
+"#faq-btn{display:flex;align-items:center;gap:9px;background:linear-gradient(135deg,#123a66,#0f2a4a);color:#fff;border:0;border-radius:999px;padding:9px 18px 9px 10px;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(15,42,74,.38);transition:transform .18s ease}"
+"#faq-btn:hover{transform:translateY(-2px)}"
+"#faq-ava{position:relative;width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#ffd166,#f4a261);color:#0f2a4a;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:16px}"
+"#faq-ava::after{content:'';position:absolute;right:-1px;bottom:-1px;width:10px;height:10px;border-radius:50%;background:#25d366;border:2px solid #fff}"
+"#faq-panel{display:none;width:min(340px,88vw);background:#fff;color:#16283c;border-radius:20px;box-shadow:0 18px 48px rgba(10,30,55,.30);overflow:hidden;margin-bottom:12px;transform-origin:bottom left;animation:faqIn .28s cubic-bezier(.2,.9,.3,1.2)}"
+"@keyframes faqIn{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}"
+"#faq-head{background:linear-gradient(135deg,#123a66,#0f2a4a);color:#fff;padding:16px 18px;display:flex;gap:12px;align-items:center}"
+"#faq-head .ava{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#ffd166,#f4a261);color:#0f2a4a;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:19px;flex:none}"
+"#faq-head .nm{font-weight:800;font-size:15px}#faq-head .on{font-size:12px;opacity:.85;margin-top:2px}"
+"#faq-body{padding:16px 16px 6px;background:linear-gradient(180deg,#f6f9fc,#fff);max-height:46vh;overflow-y:auto}"
+"#faq-hello{background:#fff;border:1px solid #e3ebf3;border-radius:4px 16px 16px 16px;padding:11px 13px;font-size:13.5px;line-height:1.55;box-shadow:0 2px 8px rgba(15,42,74,.06)}"
+".faq-q{display:block;width:100%;text-align:left;background:#fff;border:1.5px solid #d7e0ea;border-radius:999px;padding:9px 15px;margin:8px 0;font-size:13.5px;cursor:pointer;color:#123a66;font-weight:600;transition:all .15s ease}"
+".faq-q:hover{border-color:#f4a261;background:#fff8ef;transform:translateX(3px)}"
+"#faq-ans{display:none;background:#eef4fb;border-radius:4px 16px 16px 16px;padding:11px 13px;font-size:13.5px;line-height:1.6;margin:10px 0 4px}"
+"#faq-row{display:flex;gap:8px;margin:12px 16px 0}"
+"#faq-input{flex:1;border:1.5px solid #d7e0ea;border-radius:999px;padding:10px 14px;font-size:13.5px;outline:none;min-width:0}"
+"#faq-input:focus{border-color:#f4a261}"
+"#faq-send{background:#123a66;color:#fff;border:0;border-radius:999px;padding:10px 16px;font-weight:700;cursor:pointer;font-size:13.5px}"
+"#faq-cta{display:flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#2be07a,#1eb85c);color:#fff;font-weight:800;border-radius:999px;padding:13px;margin:12px 16px 16px;text-decoration:none;font-size:14.5px;box-shadow:0 8px 20px rgba(37,211,102,.35)}"
+"#faq-dot{position:absolute;top:-4px;right:-4px;width:20px;height:20px;border-radius:50%;background:#e63946;color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;border:2px solid #fff;animation:faqPulse 1.6s infinite}"
+"@keyframes faqPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}";
function build(){
 if(document.getElementById("faq-assistant"))return;
 var st=document.createElement("style"); st.textContent=css; document.head.appendChild(st);
 var wrap=document.createElement("div"); wrap.id="faq-assistant";
 var panel=document.createElement("div"); panel.id="faq-panel";
 panel.innerHTML='<div id="faq-head"><div class="ava">A</div><div><div class="nm"></div><div class="on"></div></div></div>'
  +'<div id="faq-body"><div id="faq-hello"></div><div id="faq-qs"></div><div id="faq-ans"></div></div>'
  +'<div id="faq-row"><input id="faq-input" type="text"><button id="faq-send"></button></div>'
  +'<a id="faq-cta" href="https://wa.me/8618300232331" target="_blank" rel="noopener"></a>';
 panel.querySelector(".nm").textContent=t.name;
 panel.querySelector(".on").textContent="● "+t.online;
 panel.querySelector("#faq-hello").textContent=t.hello;
 panel.querySelector("#faq-cta").textContent=t.cta;
 var input=panel.querySelector("#faq-input"); input.placeholder=t.ph;
 var send=panel.querySelector("#faq-send"); send.textContent=t.send;
 var qs=panel.querySelector("#faq-qs"), ans=panel.querySelector("#faq-ans");
 function show(txt){ans.style.display="block";ans.textContent="…";setTimeout(function(){ans.textContent=txt;},450);}
 t.q.forEach(function(q,i){
  var b=document.createElement("button"); b.className="faq-q"; b.textContent=q;
  b.onclick=function(){show(i===0?L(s.moq):t.a[i]);};
  qs.appendChild(b);
 });
 function ask(){var v=input.value.trim(); if(!v)return; show(answer(v)); input.value="";}
 send.onclick=ask;
 input.addEventListener("keydown",function(e){if(e.key==="Enter")ask();});
 var btn=document.createElement("button"); btn.id="faq-btn";
 btn.innerHTML='<span id="faq-ava">A</span><span></span><span id="faq-dot">1</span>';
 btn.querySelector("span:nth-child(2)").textContent=t.open;
 btn.style.position="relative";
 btn.onclick=function(){
  var open=panel.style.display!=="block";
  panel.style.display=open?"block":"none";
  var dot=document.getElementById("faq-dot"); if(dot)dot.remove();
 };
 wrap.appendChild(panel); wrap.appendChild(btn);
 document.body.appendChild(wrap);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();

/* Catalogue download strip 20261216 */
(function(){
var host=location.hostname.replace(/^www\./,"");
var CAT={
"jishto.cn":[["/assets/catalogues/safety-shoes-catalogue-sport.pdf","Sport Style"],["/assets/catalogues/safety-shoes-catalogue-classic.pdf","Classic Style"]],
"qizhonggj.cn":"/assets/catalogues/towel-catalogue-2026.pdf",
"cmgloves.cn":"/assets/catalogues/work-gloves-catalogue-2026.pdf"};
var url=CAT[host]; if(!url)return; var links=Array.isArray(url)?url:[[url,""]];
var lang=(document.documentElement.lang||"en").slice(0,2);
var T={en:["Download our 2026 catalogue (PDF)","All models, specs and packing in one file."],
zh:["下载2026产品画册（PDF）","全部型号、规格、包装一本看完。"],
ko:["2026 카탈로그 다운로드 (PDF)","전 모델, 사양, 포장을 한 파일에."],
ja:["2026カタログをダウンロード（PDF）","全モデル・仕様・包装を1ファイルに。"]};
var t=T[lang]||T.en;
function build(){
 if(document.getElementById("catalogue-strip"))return;
 var d=document.createElement("div"); d.id="catalogue-strip";
 d.style.cssText="background:linear-gradient(135deg,#123a66,#0f2a4a);color:#fff;text-align:center;padding:26px 16px";
 links.forEach(function(lk){
  var a=document.createElement("a"); a.href=lk[0]; a.setAttribute("download","");
  a.textContent="⬇ "+t[0]+(lk[1]?" · "+lk[1]:"");
  a.style.cssText="display:inline-block;background:linear-gradient(135deg,#ffd166,#f4a261);color:#0f2a4a;font-weight:800;border-radius:999px;padding:13px 28px;text-decoration:none;font-size:15px;margin:4px 6px";
  d.appendChild(a);
 });
 var p=document.createElement("div"); p.textContent=t[1];
 p.style.cssText="margin-top:10px;font-size:13px;opacity:.85";
 d.appendChild(p);
 var footer=document.querySelector("footer");
 if(footer&&footer.parentNode)footer.parentNode.insertBefore(d,footer);
 else document.body.appendChild(d);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();

})();

/* geo-lang-20261227: homepage auto language by visitor region (Cloudflare
   /cdn-cgi/trace loc). Local language if this site has it, otherwise English.
   Chinese is NEVER auto-selected (manual switch only). Manual choice and
   direct visits to a non-entry language homepage are remembered and never
   overridden. Bots skipped. Only homepage paths are affected. */
(function(){
  try{
    var path=location.pathname.replace(/index\.html$/,'');
    if(!/^\/([a-z]{2}(-[a-z]{2})?\/)?$/.test(path))return;
    if(/bot|crawl|spider|slurp|bingpreview|facebookexternalhit|whatsapp|telegram|headless|lighthouse|pagespeed/i.test(navigator.userAgent||''))return;
    if(navigator.webdriver)return;
    var langs={},links=document.querySelectorAll('link[rel="alternate"][hreflang]');
    for(var i=0;i<links.length;i++){
      var h=(links[i].getAttribute('hreflang')||'').toLowerCase().split('-')[0];
      if(h&&h!=='x'&&!langs[h]){try{langs[h]=new URL(links[i].href).pathname.replace(/index\.html$/,'');}catch(e){}}
    }
    if(!langs.en)return;
    var cur=null;for(var k in langs){if(langs[k]===path){cur=k;break;}}
    if(!cur)return;
    var store=null;try{store=window.localStorage;}catch(e){}
    function remember(v){try{if(store)store.setItem('cm_lang_manual',v);}catch(e){}}
    document.addEventListener('click',function(ev){
      var a=ev.target&&ev.target.closest?ev.target.closest('a[href]'):null;if(!a)return;
      try{var p=new URL(a.href).pathname.replace(/index\.html$/,'');
        for(var kk in langs){if(langs[kk]===p){remember(kk);return;}}}catch(e){}
    },true);
    var manual=null;try{manual=store&&store.getItem('cm_lang_manual');}catch(e){}
    if(manual)return;
    var entry=(path==='/'||cur==='en');
    if(!entry){remember(cur);return;}
    var done=false;try{done=!!sessionStorage.getItem('cm_geo_done');}catch(e){}
    if(done)return;
    var MAP={KR:'ko',JP:'ja',ID:'id',VN:'vi',TH:'th',MY:'ms',BN:'ms',PH:'tl',IN:'hi',BD:'bn',PK:'ur',LK:'ta',NP:'hi',RU:'ru',BY:'ru',KZ:'ru',KG:'ru',TJ:'ru',UZ:'ru',TM:'ru',AZ:'ru',AM:'ru',GE:'ru',MD:'ru',AE:'ar',SA:'ar',QA:'ar',KW:'ar',OM:'ar',BH:'ar',IQ:'ar',JO:'ar',LB:'ar',SY:'ar',YE:'ar',EG:'ar',LY:'ar',DZ:'ar',MA:'ar',TN:'ar',SD:'ar',PS:'ar',ES:'es',MX:'es',AR:'es',CO:'es',CL:'es',PE:'es',VE:'es',EC:'es',GT:'es',CU:'es',BO:'es',DO:'es',HN:'es',PY:'es',SV:'es',NI:'es',CR:'es',PA:'es',UY:'es',BR:'pt',PT:'pt',AO:'pt',MZ:'pt',TL:'pt',FR:'fr',BE:'fr',SN:'fr',CI:'fr',CM:'fr',ML:'fr',BF:'fr',NE:'fr',TD:'fr',HT:'fr',IR:'fa',AF:'fa',KE:'sw',TZ:'sw',UG:'sw',NG:'ha',CN:'zh',TW:'zh',HK:'zh',MO:'zh'};
    function go(lang){
      if(!lang||lang==='zh'||!langs[lang])lang='en';
      try{sessionStorage.setItem('cm_geo_done','1');}catch(e){}
      if(langs[lang]!==path)location.replace(langs[lang]+location.search+location.hash);
    }
    fetch('/cdn-cgi/trace',{cache:'no-store'}).then(function(r){return r.text();}).then(function(t){
      var m=t.match(/^loc=([A-Z]{2})/m);go(m?MAP[m[1]]:null);
    }).catch(function(){
      var nav=((navigator.language||'en').toLowerCase().split('-')[0]);
      go(nav==='zh'?'en':nav);
    });
  }catch(e){}
})();

/* uni-rail-20261229: unified right floating rail, same size/order on
   jishto.cn / qizhonggj.cn / huosidun.com.cn / cmgloves.cn.
   Order top->bottom: WhatsApp, [KakaoTalk on Korean pages], Inquiry,
   Anna AI, Back to top. 56px desktop / 52px mobile, gap 12px.
   Reuses existing WA link, cm-chat inquiry panel, Anna faq panel and
   Kakao QR popup where present; hides the old float-rail/floatbar/
   float-btns, the left Anna pill and the separate cm-chat button.
   Do not remove: generators clone pages that load this site.js/main.js. */
(function(){
function build(){
 if(document.getElementById("uni-rail"))return;
 var lang=(document.documentElement.lang||"en").toLowerCase().slice(0,2);
 var isKo=(lang==="ko")||/(^|\/)ko(\/|$)/.test(location.pathname);
 var L={
  en:{inq:"Inquiry",anna:"Anna AI",top:"Back to top",kakao:"KakaoTalk"},
  zh:{inq:"询价",anna:"Anna AI",top:"回到顶部",kakao:"KakaoTalk"},
  ko:{inq:"문의",anna:"Anna AI",top:"맨 위로",kakao:"KakaoTalk"},
  ja:{inq:"見積もり",anna:"Anna AI",top:"トップへ",kakao:"KakaoTalk"}};
 var t=L[lang]||L.en;
 var host=location.hostname.replace(/^www\./,"");
 var qr="https://cmgloves.cn/assets/kakaotalk-qr-480.webp"; /* binary QR cannot go through github push-files; same-company glove site hosts cmAnna QR */
 var css="#uni-rail{position:fixed;right:16px;bottom:16px;z-index:9999;display:flex;flex-direction:column;gap:12px;align-items:center}"
 +"#uni-rail a,#uni-rail button{width:56px;height:56px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;border:0;cursor:pointer;text-decoration:none;font-family:inherit;box-shadow:0 8px 24px rgba(0,0,0,.28),0 0 0 2px rgba(255,255,255,.85);padding:0}"
 +"#uni-rail svg{width:24px;height:24px;display:block;flex:none}"
 +"#uni-rail .u-lb{font-size:9px;font-weight:700;line-height:1;letter-spacing:.02em}"
 +"#uni-rail .u-wa{background:#25d366;color:#fff}"
 +"#uni-rail .u-kakao{background:#fee500;color:#3a1d1d}"
 +"#uni-rail .u-inq{background:#0e4d7a;color:#fff}"
 +"#uni-rail .u-anna{background:#123a66;color:#ffd166}"
 +"#uni-rail .u-anna .u-a{font-size:20px;font-weight:900;line-height:1}"
 +"#uni-rail .u-top{background:#17191c;color:#fff;font-size:22px;line-height:1}"
 +".float-rail,.floatbar,.float-btns,.kakao-fab,#faq-btn{display:none!important}"
 +"#cm-chat .cm-chat-btn{display:none!important}"
 +"#cm-chat.uni-open{display:block!important;position:fixed;right:84px;bottom:16px;left:auto;z-index:10001}"
 +"#faq-assistant.uni-open{left:auto!important;right:84px!important;bottom:16px!important;z-index:10001!important}"
 +"#faq-assistant.uni-open #faq-panel{margin-bottom:0}"
 +"#uni-kakao-pop{position:fixed;inset:0;z-index:10002;display:none;align-items:center;justify-content:center;background:rgba(15,42,74,.55);padding:20px}"
 +"#uni-kakao-pop.open{display:flex}"
 +"#uni-kakao-pop .uni-k-card{position:relative;background:#fff;border-radius:16px;padding:28px 26px 22px;text-align:center;max-width:320px;width:100%;box-shadow:0 18px 50px rgba(0,0,0,.3);color:#222}"
 +"#uni-kakao-pop img{width:220px;max-width:100%;height:auto;display:block;margin:0 auto 12px}"
 +"#uni-kakao-pop .uni-k-close{position:absolute;top:6px;right:10px;border:0;background:none;font-size:20px;line-height:1;cursor:pointer;color:#666;padding:8px}"
 +"@media(max-width:640px){#uni-rail{right:10px;bottom:12px;gap:10px}#uni-rail a,#uni-rail button{width:52px;height:52px}"
 +"#cm-chat.uni-open{right:72px;bottom:12px}#faq-assistant.uni-open{right:72px!important;bottom:12px!important}}";
 var st=document.createElement("style");st.id="uni-rail-css";st.textContent=css;document.head.appendChild(st);
 var waHref="https://wa.me/8618300232331";
 var oldWa=document.querySelector(".float-rail a.wa,.floatbar a.fb-wa,.float-btns a.whatsapp-btn");
 if(oldWa&&oldWa.getAttribute("href"))waHref=oldWa.getAttribute("href");
 var waSvg='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/></svg>';
 var kakaoSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.5 2 2 5.9 2 10.6c0 2.7 1.4 5.1 3.6 6.6-.1 1-.6 2.5-1.4 3.4 0 0 2.6.1 4.8-1.3.9.3 1.9.4 3 .4 5.5 0 10-3.9 10-8.6S17.5 2 12 2z" fill="currentColor"/></svg>';
 var inqSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>';
 var rail=document.createElement("div");rail.id="uni-rail";rail.setAttribute("aria-label","Quick actions");
 var html='<a class="u-wa" href="'+waHref+'" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp">'+waSvg+'<span class="u-lb">WhatsApp</span></a>';
 if(isKo)html+='<button type="button" class="u-kakao" aria-label="'+t.kakao+' cmAnna" title="'+t.kakao+' cmAnna">'+kakaoSvg+'<span class="u-lb">Kakao</span></button>';
 html+='<button type="button" class="u-inq" aria-label="'+t.inq+'" title="'+t.inq+'">'+inqSvg+'<span class="u-lb">'+t.inq+'</span></button>'
 +'<button type="button" class="u-anna" aria-label="'+t.anna+'" title="'+t.anna+'"><span class="u-a">A</span><span class="u-lb">Anna AI</span></button>'
 +'<button type="button" class="u-top" aria-label="'+t.top+'" title="'+t.top+'">&#8593;</button>';
 rail.innerHTML=html;
 document.body.appendChild(rail);
 rail.querySelector(".u-top").addEventListener("click",function(){window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});});
 rail.querySelector(".u-anna").addEventListener("click",function(){
  var wrap=document.getElementById("faq-assistant"),panel=document.getElementById("faq-panel");
  if(!wrap||!panel)return;
  var open=panel.style.display!=="block";
  wrap.classList.toggle("uni-open",open);
  panel.style.display=open?"block":"none";
  var dot=document.getElementById("faq-dot");if(dot&&open)dot.remove();
 });
 rail.querySelector(".u-inq").addEventListener("click",function(){
  var chat=document.getElementById("cm-chat");
  if(chat){
   var panel=chat.querySelector(".cm-chat-panel");
   if(panel){var show=panel.hidden;panel.hidden=!show;chat.classList.toggle("uni-open",show);return;}
  }
  var q=document.getElementById("quote");
  if(q){q.scrollIntoView({behavior:"smooth"});return;}
  var fb=document.querySelector(".floatbar a.fb-quote");
  var href=fb?fb.getAttribute("href"):null;
  if(href&&href.charAt(0)!=="#"){location.href=href;return;}
  var seg=location.pathname.split("/")[1];
  var prefix=(["en","ja","zh"].indexOf(seg)>=0)?"/"+seg:"";
  location.href=prefix+"/contact";
 });
 var kb=rail.querySelector(".u-kakao");
 if(kb)kb.addEventListener("click",function(){
  var pop=document.getElementById("kakao-pop");
  if(pop){pop.classList.add("open");document.body.style.overflow="hidden";return;}
  var p=document.getElementById("uni-kakao-pop");
  if(!p){
   p=document.createElement("div");p.id="uni-kakao-pop";p.setAttribute("role","dialog");p.setAttribute("aria-label","KakaoTalk");
   p.innerHTML='<div class="uni-k-card"><button type="button" class="uni-k-close" aria-label="Close">&#10005;</button>'
    +'<img src="'+qr+'" alt="KakaoTalk QR" width="220" height="220" loading="lazy">'
    +'<div><b>KakaoTalk</b><br><span>cmAnna (Anna Li)</span><br><small>QR 코드를 스캔하세요</small></div></div>';
   document.body.appendChild(p);
   p.addEventListener("click",function(e){if(e.target===p||e.target.classList.contains("uni-k-close")){p.classList.remove("open");document.body.style.overflow="";}});
  }
  p.classList.add("open");document.body.style.overflow="hidden";
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();

/* rail-pos2-20261229b: leader position spec. Desktop: right side,
   middle slightly below center, vertical. Mobile: bottom bar with
   WhatsApp+Inquiry (Korean: Kakao+Inquiry), Anna circle above-left
   of the bar, back-to-top above-right. Korean pages: Kakao replaces
   WhatsApp. Applies to #uni-rail and .side-rail. */
(function(){
function fix(){
 var rail=document.getElementById("uni-rail")||document.querySelector(".side-rail");
 if(!rail||rail.dataset.pos2)return; rail.dataset.pos2="1";
 var lang=(document.documentElement.lang||"en").toLowerCase().slice(0,2);
 var isKo=(lang==="ko")||/(^|\/)ko(\/|$)/.test(location.pathname);
 if(isKo){var wa=rail.querySelector(".u-wa,.side-btn.wa");if(wa)wa.remove();}
 var css=
 "#uni-rail,.side-rail{right:16px!important;left:auto!important;top:58%!important;bottom:auto!important;transform:translateY(-50%)!important;flex-direction:column!important}"
 +"@media(max-width:640px){"
 +"body{padding-bottom:84px!important}"
 +"#uni-rail,.side-rail{left:0!important;right:0!important;top:auto!important;bottom:0!important;transform:none!important;flex-direction:row!important;gap:10px!important;padding:10px 12px calc(10px + env(safe-area-inset-bottom))!important;background:rgba(255,255,255,.97)!important;box-shadow:0 -6px 24px rgba(0,0,0,.18)!important;align-items:stretch!important}"
 +"#uni-rail .u-wa,#uni-rail .u-kakao,#uni-rail .u-inq,.side-rail .side-btn.wa,.side-rail .side-btn.kakao,.side-rail .side-btn.quote{flex:1 1 0!important;width:auto!important;max-width:none!important;min-width:0!important;height:52px!important;min-height:52px!important;max-height:52px!important;border-radius:26px!important;flex-direction:row!important;gap:8px!important}"
 +"#uni-rail .u-wa .u-lb,#uni-rail .u-kakao .u-lb,#uni-rail .u-inq .u-lb{font-size:14px!important}"
 +"#uni-rail svg{width:22px!important;height:22px!important}"
 +".side-rail .side-btn .ic{width:auto!important;height:auto!important;flex:none!important}"
 +".side-rail .side-btn .ic svg{width:22px!important;height:22px!important}"
 +".side-rail .side-btn.wa .lb,.side-rail .side-btn.kakao .lb,.side-rail .side-btn.quote .lb{display:block!important;position:static!important;opacity:1!important;transform:none!important;background:none!important;box-shadow:none!important;color:inherit!important;font-size:14px!important;padding:0!important;white-space:nowrap!important}"
 +"#uni-rail .u-anna,.side-rail .side-btn.anna-btn{position:fixed!important;left:12px!important;right:auto!important;bottom:84px!important;width:52px!important;height:52px!important;min-width:52px!important;max-width:52px!important;flex:none!important;border-radius:50%!important;z-index:9999!important}"
 +"#uni-rail .u-top,.side-rail .side-btn.top-btn{position:fixed!important;right:12px!important;left:auto!important;bottom:84px!important;width:52px!important;height:52px!important;min-width:52px!important;max-width:52px!important;flex:none!important;border-radius:50%!important;z-index:9999!important}"
 +".side-rail .side-btn.anna-btn .lb,.side-rail .side-btn.top-btn .lb{display:none!important}"
 +"#cm-chat.uni-open{bottom:148px!important;right:12px!important}"
 +"#faq-assistant.uni-open{bottom:148px!important;right:12px!important}"
 +"#anna-panel{bottom:148px!important;right:12px!important}"
 +"}";
 var st=document.createElement("style");st.id="rail-pos2-css";st.textContent=css;document.head.appendChild(st);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();
})();
/* rail-ja-line-20261229b: Japanese pages WhatsApp slot -> LINE */
(function(){
function fix(){
 var lang=(document.documentElement.lang||"en").toLowerCase().slice(0,2);
 var isJa=(lang==="ja")||/(^|\/)ja(\/|$)/.test(location.pathname);
 if(!isJa)return;
 var rail=document.getElementById("uni-rail")||document.querySelector(".side-rail");
 if(!rail||rail.dataset.jaline)return; rail.dataset.jaline="1";
 var wa=rail.querySelector(".u-wa,.side-btn.wa"); if(!wa)return;
 wa.setAttribute("href","https://line.me/ti/p/SuaUD-_WUW");
 wa.setAttribute("aria-label","LINE"); wa.setAttribute("title","LINE");
 wa.style.background="#06c755"; wa.style.color="#fff";
 var lb=wa.querySelector(".u-lb,.lb"); if(lb)lb.textContent="LINE";
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();
})();

/* rail-fix3-20261229c: Japanese LINE button uses LINE glyph icon
   (not WhatsApp icon); mobile quote label smaller so long English
   text is not truncated (eyelash site). */
(function(){
function fix(){
 var rail=document.getElementById("uni-rail")||document.querySelector(".side-rail");
 if(!rail||rail.dataset.fix3)return; rail.dataset.fix3="1";
 var css="@media(max-width:640px){"
 +".side-rail .side-btn.quote .lb,#uni-rail .u-inq .u-lb{font-size:12.5px!important;line-height:1.15!important;text-align:center!important;overflow-wrap:break-word!important}"
 +"}";
 var st=document.createElement("style");st.id="rail-fix3-css";st.textContent=css;document.head.appendChild(st);
 var q=rail.querySelector(".side-btn.quote .lb,.u-inq .u-lb");
 if(q&&q.textContent.trim()==="Get a wholesale quote")q.textContent="Get a Quote";
 var lang=(document.documentElement.lang||"en").toLowerCase().slice(0,2);
 var isJa=(lang==="ja")||/(^|\/)ja(\/|$)/.test(location.pathname);
 if(!isJa)return;
 var wa=rail.querySelector(".u-wa,.side-btn.wa"); if(!wa)return;
 var lineSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C6.9 3 3 6.3 3 10.4c0 3.7 3.2 6.7 7.6 7.3.3.1.7.2.8.5.1.2.1.6 0 .8l-.3 1.9c-.1.3-.2 1 .9.6 1-.5 5.7-3.4 7.8-5.8 1.4-1.6 2.2-3.3 2.2-5.3C22 6.3 17.5 3 12 3z" fill="#fff"/><text x="12" y="12.6" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="5.2" font-weight="900" letter-spacing=".2" fill="#06c755">LINE</text></svg>';
 var ic=wa.querySelector(".ic");
 if(ic)ic.innerHTML=lineSvg;
 else{var svg=wa.querySelector("svg");if(svg)svg.outerHTML=lineSvg;}
 wa.setAttribute("href","https://line.me/ti/p/SuaUD-_WUW");
 wa.setAttribute("aria-label","LINE"); wa.setAttribute("title","LINE");
 wa.style.background="#06c755"; wa.style.color="#fff";
 var lb=wa.querySelector(".u-lb,.lb"); if(lb)lb.textContent="LINE";
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();
})();

/* rail-icon4-20261229d: leader chose A envelope inquiry icon.
   WhatsApp official glyph, KakaoTalk official-style (brown bubble +
   TALK on yellow), LINE official glyph, inquiry = envelope,
   back-to-top arrow bolder. Applies to #uni-rail and .side-rail. */
(function(){
function setIcon(el,svg){
 if(!el)return;
 var ic=el.querySelector(".ic");
 if(ic){ic.innerHTML=svg;return;}
 var old=el.querySelector("svg");
 if(old){old.outerHTML=svg;return;}
 el.insertAdjacentHTML("afterbegin",svg);
}
function fix(){
 var rail=document.getElementById("uni-rail")||document.querySelector(".side-rail");
 if(!rail||rail.dataset.icon4)return; rail.dataset.icon4="1";
 var lang=(document.documentElement.lang||"en").toLowerCase().slice(0,2);
 var isJa=(lang==="ja")||/(^|\/)ja(\/|$)/.test(location.pathname);
 var waSvg='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/></svg>';
 var kakaoSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5C6.6 2.5 2.2 6.1 2.2 10.5c0 2.8 1.9 5.3 4.7 6.7l-1.2 4.3 4.7-3.1c.5.1 1 .1 1.6.1 5.4 0 9.8-3.6 9.8-8S17.4 2.5 12 2.5z" fill="#3a1d1d"/><text x="12" y="12.4" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="4.6" font-weight="900" letter-spacing=".1" fill="#fee500">TALK</text></svg>';
 var lineSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C6.9 3 3 6.3 3 10.4c0 3.7 3.2 6.7 7.6 7.3.3.1.7.2.8.5.1.2.1.6 0 .8l-.3 1.9c-.1.3-.2 1 .9.6 1-.5 5.7-3.4 7.8-5.8 1.4-1.6 2.2-3.3 2.2-5.3C22 6.3 17.5 3 12 3z" fill="#fff"/><text x="12" y="12.6" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="5.2" font-weight="900" letter-spacing=".2" fill="#06c755">LINE</text></svg>';
 var envSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="currentColor" stroke="none" opacity=".18"/><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>';
 var topSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V5"/><path d="M5 11l7-7 7 7"/></svg>';
 var wa=rail.querySelector(".u-wa,.side-btn.wa");
 if(wa&&!isJa)setIcon(wa,waSvg);
 if(wa&&isJa){setIcon(wa,lineSvg);wa.style.background="#06c755";wa.style.color="#fff";}
 var kakao=rail.querySelector(".u-kakao,.side-btn.kakao");
 if(kakao){setIcon(kakao,kakaoSvg);kakao.style.background="#fee500";kakao.style.color="#3a1d1d";}
 setIcon(rail.querySelector(".u-inq,.side-btn.quote"),envSvg);
 var top=rail.querySelector(".u-top,.side-btn.top-btn");
 if(top){for(var i=top.childNodes.length-1;i>=0;i--){if(top.childNodes[i].nodeType===3)top.removeChild(top.childNodes[i]);}setIcon(top,topSvg);
  var t=top.querySelector("svg");if(t){t.style.width="26px";t.style.height="26px";}}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();
})();
