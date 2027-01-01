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
 if(top){for(var i=top.childNodes.length-1;i>=0;i--){if(top.childNodes[i].nodeType===3)top.removeChild(top.childNodes[i]);}setIcon(top,topSvg);top.querySelectorAll(".u-lb,.lb").forEach(function(n){if(n.textContent.indexOf("\u2191")>-1)n.remove();});/*20261230fix single arrow*/
  var t=top.querySelector("svg");if(t){t.style.width="26px";t.style.height="26px";}}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();
})();

/* Anna AI product knowledge base — anna-ai-20261229 (NOT deployed yet)
   Ten sites: jishto.cn / qizhonggj.cn / huosidun.com.cn / cmgloves.cn /
   cmvest.cn / cmwuzi.com / gongzuofu.cmwuzi.com / qdwholesale.cn /
   qdlash.cn / qdplasticbox.cn. Replaces faq-assistant-snippet.js (5 sites,
   old minimum-order amount wording removed everywhere).

   Rules baked in: never invent certification / price / MOQ; unknown ->
   WhatsApp or the inquiry form on the page; factory wording is always
   "we will check with our production department" (我们和生产部沟通),
   never a claim to be the factory itself. Towels: GSM/weight is not volunteered,
   only confirmed against the buyer's target. Bearings: no SKF branding.
   Gloves: string knit is NOT cut-resistant. Lashes: no glue / eyeliner.

   Rail compatibility (existing uni-rail / side-rail, unchanged):
   - Wrapper #faq-assistant, panel #faq-panel, own pill #faq-btn,
     badge #faq-dot: uni-rail hides #faq-btn and toggles
     #faq-assistant.uni-open + #faq-panel.style.display block/none.
     This snippet reads/writes the same inline display, so rail clicks
     and the pill/close button stay in sync.
   - Side-rail sites (qdwholesale #anna-btn, qdlash .anna-btn): clicks
     on .anna-btn / #anna-btn toggle this panel.
   - Legacy #cm-chat widget: removed on build if already in the DOM and
     hidden by CSS if it loads later, so two Annas never show. The
     WhatsApp link keeps id="cm-chat-wa" for existing form wiring.
   - window.AnnaAI = {toggle, open, close, answer, site} and an
     "anna:toggle" document event are exposed for any other rail.
   Deploy note: load this INSTEAD of the old faq/cm-chat/anna code on a
   site (do not load both). cmwuzi/gongzuofu rails currently redirect to
   /ai.html; loading this snippet there shows the pill, and the rail
   should be switched to the faq toggle if the panel is wanted instead.
   Languages: en/zh/ko/ja answers; other page languages fall back to en.
*/
(function(){
"use strict";
var WA="https://wa.me/8618300232331";
var WA_TEXT="+86 183 0023 2331";

/* ---------- per-site knowledge ---------- */
/* co = company shown in greeting; prod/moq/extra/cert per language.
   moq is only stated where it is a confirmed published figure
   (shoes trial 50, bearings 50/model); elsewhere quantity is confirmed
   with the quote instead of inventing a number. */
var SITE={
"jishto.cn":{co:{en:"Chengming",zh:"铖铭",ko:"Chengming",ja:"Chengming"},
 prod:{en:"safety shoes (steel toe, puncture-resistant work shoes), EU 38-46",zh:"安全鞋（钢头、防砸防刺穿），EU 38–46",ko:"안전화(스틸토, 방찌름), EU 38-46",ja:"安全靴（鋼先芯、踏み抜き防止）、EU 38-46"},
 moq:{en:"Trial orders start from 50 pairs. Send model + quantity and we will confirm the price for your quantity.",zh:"试单50双起。发型号+数量，我们按你的数量确认价格。",ko:"시험 주문은 50켤레부터입니다. 모델과 수량을 보내주시면 가격을 확인해 드립니다.",ja:"試し注文は50足からです。型番と数量を送ると価格を確認します。"},
 extra:{en:"Sizes EU 38-46. Tell us the model (or send a photo) and quantity, and we will confirm colours and details with our production department.",zh:"尺码 EU 38–46。发型号（或照片）+数量，颜色等细节我们和生产部沟通后确认。",ko:"사이즈 EU 38-46. 모델(또는 사진)과 수량을 보내주시면 색상 등 세부사항을 생산부와 확인해 드립니다.",ja:"サイズEU 38-46。型番（または写真）と数量を送ると、色などの詳細を生産部門と確認します。"},
 cert:{en:"Our safety shoes are made to GB 21148. Tell us which standard your market needs and we will check with our production department what documents are available for that model — we do not claim CE/EN/ASTM unless it is confirmed for the model.",zh:"安全鞋按 GB 21148 标准。告诉我们你市场需要的标准，我们和生产部沟通确认该型号能提供哪些文件——没有确认的型号我们不宣称 CE/EN/ASTM。",ko:"안전화는 GB 21148 기준입니다. 필요한 기준을 알려주시면 해당 모델의 서류를 생산부와 확인해 드립니다. 확인되지 않은 모델은 CE/EN/ASTM을 주장하지 않습니다.",ja:"安全靴はGB 21148基準です。必要な規格を教えてください。その型番で用意できる書類を生産部門と確認します。未確認の型番でCE/EN/ASTMは主張しません。"}},
"qizhonggj.cn":{co:{en:"Qiuyuan",zh:"秋元",ko:"Qiuyuan",ja:"Qiuyuan"},
 prod:{en:"hotel towels and linen — bath/face/hand towels, bedding sets, bathrobes and hotel textile sets",zh:"酒店毛巾布草——浴巾、面巾、手巾、床品套件、浴袍和酒店纺织套装",ko:"호텔 타월과 린넨 — 바스/페이스/핸드 타월, 침구 세트, 목욕가운, 호텔 섬유 세트",ja:"ホテルタオルとリネン — バス/フェイス/ハンドタオル、寝具セット、バスローブ、ホテル繊維セット"},
 moq:{en:"Wholesale only. Send the item, size and quantity and we will confirm the minimum quantity and price together — no guessing.",zh:"只做批发。发品类、尺寸和数量，起订量和价格我们一起确认，不乱报。",ko:"도매 전용입니다. 품목, 사이즈, 수량을 보내주시면 최소 수량과 가격을 함께 확인해 드립니다.",ja:"卸売専用です。品目、サイズ、数量を送ると最低数量と価格を一緒に確認します。"},
 extra:{en:"Size, colour, logo embroidery and packaging can be customised. Send the item and your target size/quantity and we will confirm the details with our production department.",zh:"尺寸、颜色、刺绣logo、包装都能定制。发品类和目标尺寸/数量，细节我们和生产部沟通后确认。",ko:"사이즈, 색상, 자수 로고, 포장 맞춤 가능합니다. 품목과 목표 사이즈/수량을 보내주시면 생산부와 확인해 드립니다.",ja:"サイズ、色、刺繍ロゴ、包装のカスタムができます。品目と希望サイズ/数量を送ると生産部門と確認します。"}},
"huosidun.com.cn":{co:{en:"Hengtuo",zh:"恒拓",ko:"Hengtuo",ja:"Hengtuo"},
 prod:{en:"ball bearings and roller bearings, outer diameter up to 600 mm",zh:"球轴承和滚子轴承，外径最大600mm",ko:"볼 베어링과 롤러 베어링, 외경 최대 600mm",ja:"ボールベアリングとローラーベアリング、外径最大600mm"},
 moq:{en:"MOQ 50 pcs per model. Send the model number and quantity for an exact quote.",zh:"每型号50件起订。发型号和数量，我们报准确价。",ko:"모델당 최소 50개입니다. 모델 번호와 수량을 보내주시면 정확한 견적을 드립니다.",ja:"1型番50個からです。型番と数量を送ると正確に見積もりします。"},
 extra:{en:"Outer diameter up to 600 mm. Send the bearing model number (or inner/outer diameter and width) plus quantity, and we will confirm availability and price.",zh:"外径最大600mm。发轴承型号（或内径/外径/宽度）+数量，我们确认有没有货和价格。",ko:"외경 최대 600mm. 베어링 모델 번호(또는 내경/외경/폭)와 수량을 보내주세요.",ja:"外径最大600mm。型番（または内径/外径/幅）と数量を送ってください。"}},
"cmgloves.cn":{co:{en:"Qiuyuan",zh:"秋元",ko:"Qiuyuan",ja:"Qiuyuan"},
 prod:{en:"string knit work gloves and disposable non-woven products (shoe covers, caps)",zh:"线手套和无纺布一次性用品（鞋套、帽子）",ko:"면장갑과 일회용 부직포 제품(신발커버, 캡)",ja:"軍手と不織布使い捨て用品（シューズカバー、キャップ）"},
 moq:{en:"Wholesale only. Send the glove type and quantity and we will confirm the minimum quantity and price together.",zh:"只做批发。发手套种类和数量，起订量和价格我们一起确认。",ko:"도매 전용입니다. 장갑 종류와 수량을 보내주시면 최소 수량과 가격을 확인해 드립니다.",ja:"卸売専用です。手袋の種類と数量を送ると最低数量と価格を確認します。"},
 extra:{en:"String knit gloves in cotton, polyester-cotton and nylon, different weights. Note: string knit gloves are for general handling and grip — they are NOT cut-resistant.",zh:"线手套有棉纱、涤棉、尼龙，多种克重。注意：线手套用于一般搬运抓握，不防割。",ko:"면장갑은 면, 폴리면, 나일론 다양한 중량이 있습니다. 면장갑은 일반 작업용으로 방절 기능은 없습니다.",ja:"軍手は綿、ポリ綿、ナイロン各種重量があります。一般作業用で、耐切創ではありません。"}},
"cmvest.cn":{co:{en:"Qiuyuan",zh:"秋元",ko:"Qiuyuan",ja:"Qiuyuan"},
 prod:{en:"rain boots, raincoats, aprons and sleeve covers",zh:"雨靴、雨衣、围裙和套袖",ko:"장화, 우비, 앞치마, 토시",ja:"長靴、レインコート、エプロン、アームカバー"},
 moq:{en:"Wholesale only. Send the item and quantity and we will confirm the minimum quantity and price together.",zh:"只做批发。发品类和数量，起订量和价格我们一起确认。",ko:"도매 전용입니다. 품목과 수량을 보내주시면 최소 수량과 가격을 확인해 드립니다.",ja:"卸売専用です。品目と数量を送ると最低数量と価格を確認します。"},
 extra:{en:"Rain gear in PU and PVC options. Tell us the item, size and quantity and we will confirm the details with our production department.",zh:"雨具 PU 和 PVC 材质可选。发品类、尺码和数量，细节我们和生产部沟通后确认。",ko:"우비는 PU와 PVC 재질 선택 가능합니다. 품목, 사이즈, 수량을 알려주세요.",ja:"レイン用品はPUとPVC素材が選べます。品目、サイズ、数量をどうぞ。"}},
"cmwuzi.com":{co:{en:"Chengming",zh:"铖铭",ko:"Chengming",ja:"Chengming"},
 prod:{en:"workplace protective supplies for the China market (safety shoes, gloves, rain gear and other PPE)",zh:"大陆劳保用品（安全鞋、手套、雨具等防护用品）",ko:"중국 내수용 보호용품(안전화, 장갑, 우비 등)",ja:"中国国内向け保護用品（安全靴、手袋、レイン用品など）"},
 moq:{en:"Send the item and quantity and we will confirm the minimum quantity and price together.",zh:"发品类和数量，起订量和价格我们一起确认，不乱报。",ko:"품목과 수량을 보내주시면 최소 수량과 가격을 확인해 드립니다.",ja:"品目と数量を送ると最低数量と価格を確認します。"},
 extra:{en:"Tell us the item, specification and quantity (or send a photo) and we will confirm availability, price and delivery with our production department.",zh:"发品类、规格和数量（或照片），有没有货、价格和发货我们和生产部沟通后确认。",ko:"품목, 사양, 수량(또는 사진)을 보내주시면 재고와 가격, 배송을 확인해 드립니다.",ja:"品目、仕様、数量（または写真）を送ると在庫、価格、配送を確認します。"}},
"gongzuofu.cmwuzi.com":{co:{en:"Chengming",zh:"铖铭",ko:"Chengming",ja:"Chengming"},
 prod:{en:"custom workwear / uniforms",zh:"工作服定制",ko:"작업복 맞춤 제작",ja:"作業服のカスタム製作"},
 moq:{en:"Send the style and quantity and we will confirm the minimum quantity and price together.",zh:"发款式和数量，起订量和价格我们一起确认，不乱报。",ko:"스타일과 수량을 보내주시면 최소 수량과 가격을 확인해 드립니다.",ja:"スタイルと数量を送ると最低数量と価格を確認します。"},
 extra:{en:"Style, fabric, colour, sizes and logo (embroidery/printing) are confirmed per order. Send a photo or reference style plus quantity and we will check with our production department.",zh:"款式、面料、颜色、尺码和logo（刺绣/印花）按单确认。发照片或参考款+数量，我们和生产部沟通后确认。",ko:"스타일, 원단, 색상, 사이즈, 로고(자수/프린트)는 주문별로 확인합니다. 사진과 수량을 보내주세요.",ja:"スタイル、生地、色、サイズ、ロゴ（刺繍/プリント）は注文ごとに確認します。写真と数量を送ってください。"}},
"qdwholesale.cn":{co:{en:"Qiuyuan",zh:"秋元",ko:"Qiuyuan",ja:"Qiuyuan"},
 prod:{en:"fitness equipment, wholesale",zh:"健身器材批发",ko:"피트니스 장비 도매",ja:"フィットネス器具の卸売"},
 moq:{en:"Wholesale only. Send the item and quantity and we will confirm the minimum quantity and price together.",zh:"只做批发。发品类和数量，起订量和价格我们一起确认。",ko:"도매 전용입니다. 품목과 수량을 보내주시면 최소 수량과 가격을 확인해 드립니다.",ja:"卸売専用です。品目と数量を送ると最低数量と価格を確認します。"},
 extra:{en:"Send the item you need (or a photo/link to the style) plus quantity and destination, and we will confirm specification, packing and price with our production department.",zh:"发需要的品类（或照片/款式链接）+数量+目的地，规格、包装和价格我们和生产部沟通后确认。",ko:"필요한 품목(또는 사진)과 수량, 목적지를 보내주시면 사양과 가격을 확인해 드립니다.",ja:"必要な品目（または写真）と数量、仕向地を送ると仕様と価格を確認します。"}},
"qdlash.cn":{co:{en:"Qiuyuan",zh:"秋元",ko:"Qiuyuan",ja:"Qiuyuan"},
 prod:{en:"false eyelashes (strip lashes), wholesale. We do not supply lash glue or eyeliner.",zh:"假睫毛批发。我们不做胶水和眼线液。",ko:"인조 속눈썹 도매. 속눈썹 접착제와 아이라이너는 취급하지 않습니다.",ja:"つけまつげの卸売。まつげ用接着剤とアイライナーは扱いません。"},
 moq:{en:"Wholesale only. Send the style and quantity and we will confirm the minimum quantity and price together.",zh:"只做批发。发款式和数量，起订量和价格我们一起确认。",ko:"도매 전용입니다. 스타일과 수량을 보내주시면 최소 수량과 가격을 확인해 드립니다.",ja:"卸売専用です。スタイルと数量を送ると最低数量と価格を確認します。"},
 extra:{en:"Send the style (photo or model) and quantity; private-label packaging is confirmed per order with our production department.",zh:"发款式（照片或型号）+数量；自有品牌包装按单和生产部沟通确认。",ko:"스타일(사진 또는 모델)과 수량을 보내주세요. 자체 브랜드 포장은 주문별로 확인합니다.",ja:"スタイル（写真または型番）と数量を送ってください。プライベートラベル包装は注文ごとに確認します。"}},
"qdplasticbox.cn":{co:{en:"Qiuyuan",zh:"秋元",ko:"Qiuyuan",ja:"Qiuyuan"},
 prod:{en:"plastic logistics boxes — folding crates, turnover/logistics boxes, sleeve boxes, parts bins and pallets",zh:"塑料物流箱——折叠箱、周转/物流箱、围板箱、零件盒和托盘",ko:"플라스틱 물류 박스 — 접이식 상자, 물류 박스, 슬리브 박스, 부품함, 팔레트",ja:"プラスチック物流ボックス — 折りたたみ箱、物流箱、スリーブボックス、部品箱、パレット"},
 moq:{en:"Wholesale only. Send the model/size and quantity and we will confirm the minimum quantity and price together.",zh:"只做批发。发型号/尺寸和数量，起订量和价格我们一起确认。",ko:"도매 전용입니다. 모델/사이즈와 수량을 보내주시면 최소 수량과 가격을 확인해 드립니다.",ja:"卸売専用です。型番/サイズと数量を送ると最低数量と価格を確認します。"},
 extra:{en:"Send outer dimensions (or the model), quantity and destination. Load capacity, colour and logo printing are confirmed per model with our production department — we do not quote figures we have not confirmed.",zh:"发外尺寸（或型号）+数量+目的地。承重、颜色、印logo按型号和生产部沟通确认——没确认的数字我们不乱报。",ko:"외부 치수(또는 모델), 수량, 목적지를 보내주세요. 하중, 색상, 로고 인쇄는 모델별로 확인합니다.",ja:"外寸（または型番）、数量、仕向地を送ってください。耐荷重、色、ロゴ印刷は型番ごとに確認します。"}}
};
var GENERIC={co:{en:"our team",zh:"我们",ko:"저희",ja:"私たち"},
 prod:{en:"wholesale products",zh:"批发产品",ko:"도매 제품",ja:"卸売製品"},
 moq:{en:"Send the item and quantity and we will confirm the minimum quantity and price together.",zh:"发品类和数量，起订量和价格我们一起确认。",ko:"품목과 수량을 보내주시면 최소 수량과 가격을 확인해 드립니다.",ja:"品目と数量を送ると最低数量と価格を確認します。"},
 extra:{en:"Send the item, specification and quantity and we will confirm the details with our production department.",zh:"发品类、规格和数量，细节我们和生产部沟通后确认。",ko:"품목, 사양, 수량을 보내주시면 세부사항을 확인해 드립니다.",ja:"品目、仕様、数量を送ると詳細を確認します。"}};

function siteFor(host){
 host=String(host||"").toLowerCase().replace(/^www\./,"");
 return SITE[host]||GENERIC;
}
function pick(o,lang){return (o&&(o[lang]||o.en))||"";}

/* ---------- generic answers ---------- */
function texts(s,lang){
 var prod=pick(s.prod,lang),moq=pick(s.moq,lang),extra=pick(s.extra,lang);
 var T={
 en:{name:"Anna · Sales Assistant",open:"Ask Anna",online:"Online · replies fast",
  hello:"Hi, I'm Anna from "+pick(s.co,lang)+". We supply "+prod+". Ask me anything, or tap a question below.",
  q:["Minimum order?","Samples?","Custom logo / OEM?","Lead time?","How to get a quote?"],
  a:[moq,
   "Samples are paid (sample fee + freight by buyer). Send the model and quantity and we will confirm the sample cost before you pay anything.",
   "Customisation is confirmed per item. Send your logo and requirements and we will check with our production department what is possible and the cost.",
   "Lead time depends on the model and quantity. Send product + quantity + destination and we will confirm the schedule together with the quote.",
   "Send product + quantity + destination on WhatsApp ("+WA_TEXT+") or via the inquiry form on this page, and we will reply with a quote."],
  cta:"Chat on WhatsApp",ph:"Type your question…",send:"Send",close:"Close",
  price:"Price depends on the model, quantity and destination — we do not guess a number here. Send those three on WhatsApp or via the inquiry form and we will quote fast. "+moq,
  ship:"We ship from Qingdao, China. Send your destination city/port and quantity and we will check freight options (EXW / FOB / CIF) with the quote.",
  pay:"Bank transfer (T/T) is standard. Deposit and balance terms are confirmed in the quotation for your order.",
  cert:pick(s.cert,lang)||"Tell us which standard or document your market needs and we will check with our production department what is available for that item. We do not claim a certification we do not have.",
  factory:"We check specifications, production and documents with our production department and confirm everything in writing before you order. Send the item and quantity and we will confirm the details.",
  contact:"WhatsApp "+WA_TEXT+" is fastest, or use the inquiry form on this page. Send product + quantity + destination and we will reply with a quote.",
  size:extra,
  unknown:"Good question — I do not want to guess. Send it on WhatsApp ("+WA_TEXT+") or via the inquiry form on this page, with the product and quantity, and we will confirm an accurate answer."},
 zh:{name:"Anna · 销售助理",open:"问 Anna",online:"在线 · 回复快",
  hello:"您好，我是"+pick(s.co,lang)+"的 Anna。我们供应"+prod+"。直接打字问我，或点下面的问题。",
  q:["起订量多少？","样品怎么订？","能定制logo吗？","交期多久？","怎么报价？"],
  a:[moq,
   "样品收费（样品费+运费买家付）。发型号和数量，付款前我们先确认样品费用。",
   "定制按品类确认。发logo和要求过来，我们和生产部沟通能不能做和费用。",
   "交期看型号和数量。发产品+数量+目的地，报价时一起确认排期。",
   "WhatsApp（"+WA_TEXT+"）或本页询价表单发产品+数量+目的地，我们回复报价。"],
  cta:"WhatsApp 聊聊",ph:"输入你的问题…",send:"发送",close:"关闭",
  price:"价格看型号、数量和目的地，这里不乱报数字。WhatsApp或本页询价表单发这三样，我们快速报价。"+moq,
  ship:"青岛发货。发目的城市/港口和数量，报价时一起查运费（EXW/FOB/CIF都能报）。",
  pay:"银行转账（T/T）为主。定金和尾款比例在报价单里按订单确认。",
  cert:pick(s.cert,lang)||"告诉我们你市场需要的标准或文件，我们和生产部沟通确认该产品能提供什么。没有的认证我们不宣称。",
  factory:"规格、生产和文件我们都和生产部沟通确认，下单前书面确认清楚。发品类和数量，我们确认细节。",
  contact:"WhatsApp "+WA_TEXT+" 最快，也可以用本页询价表单。发产品+数量+目的地，我们回复报价。",
  size:extra,
  unknown:"这个问题我不乱答。WhatsApp（"+WA_TEXT+"）或本页询价表单发过来，带上产品和数量，我们确认准确答案。"},
 ko:{name:"Anna · 영업 어시스턴트",open:"Anna에게 문의",online:"온라인 · 빠른 답변",
  hello:"안녕하세요, "+pick(s.co,lang)+"의 Anna입니다. "+prod+" 공급합니다. 궁금한 점을 입력하거나 아래 질문을 눌러주세요.",
  q:["최소 주문 수량은?","샘플은 어떻게 주문하나요?","로고 맞춤 가능한가요?","납기는 얼마나 걸리나요?","견적은 어떻게 받나요?"],
  a:[moq,
   "샘플은 유료입니다(샘플비+운송비 구매자 부담). 모델과 수량을 보내주시면 결제 전에 샘플 비용을 확인해 드립니다.",
   "맞춤 제작은 품목별로 확인합니다. 로고와 요구사항을 보내주시면 생산부와 가능 여부와 비용을 확인해 드립니다.",
   "납기는 모델과 수량에 따라 다릅니다. 제품+수량+목적지를 보내주시면 견적과 함께 일정을 확인해 드립니다.",
   "WhatsApp("+WA_TEXT+") 또는 이 페이지의 문의 양식으로 제품+수량+목적지를 보내주시면 견적을 드립니다."],
  cta:"WhatsApp 상담",ph:"질문을 입력하세요…",send:"보내기",close:"닫기",
  price:"가격은 모델, 수량, 목적지에 따라 다릅니다. 여기서 임의로 숫자를 말씀드리지 않습니다. 세 가지를 WhatsApp이나 문의 양식으로 보내주시면 빠르게 견적 드립니다. "+moq,
  ship:"중국 칭다오에서 발송합니다. 목적지와 수량을 알려주시면 견적과 함께 운임을 확인해 드립니다.",
  pay:"은행 송금(T/T)이 기본입니다. 계약금과 잔금 조건은 견적서에서 주문별로 확인합니다.",
  cert:pick(s.cert,lang)||"필요한 기준이나 서류를 알려주시면 생산부와 확인해 드립니다. 보유하지 않은 인증은 주장하지 않습니다.",
  factory:"사양, 생산, 서류는 생산부와 확인하여 주문 전에 서면으로 확정합니다. 품목과 수량을 보내주세요.",
  contact:"WhatsApp "+WA_TEXT+" 가 가장 빠릅니다. 이 페이지의 문의 양식도 가능합니다.",
  size:extra,
  unknown:"정확한 답변을 위해 추측하지 않겠습니다. 제품과 수량을 WhatsApp("+WA_TEXT+")이나 문의 양식으로 보내주세요."},
 ja:{name:"Anna · 営業アシスタント",open:"Annaに質問",online:"オンライン · 返信早い",
  hello:"こんにちは、"+pick(s.co,lang)+"のAnnaです。"+prod+"を供給しています。質問を入力するか、下をタップしてください。",
  q:["最低注文数は？","サンプルは？","ロゴカスタムは？","納期は？","見積もり方法は？"],
  a:[moq,
   "サンプルは有料です（サンプル代+送料は購入者負担）。型番と数量を送ると、支払い前に費用を確認します。",
   "カスタムは品目ごとに確認します。ロゴと要望を送ると、生産部門と可否と費用を確認します。",
   "納期は型番と数量によります。製品+数量+仕向地を送ると見積もりと一緒に確認します。",
   "WhatsApp（"+WA_TEXT+"）またはこのページの問い合わせフォームで製品+数量+仕向地を送ると見積もりを返します。"],
  cta:"WhatsAppで相談",ph:"質問を入力…",send:"送信",close:"閉じる",
  price:"価格は型番、数量、仕向地によります。ここで推測の数字は出しません。3点をWhatsAppか問い合わせフォームで送るとすぐ見積もりします。"+moq,
  ship:"青島から発送します。仕向地と数量を送ると見積もりと一緒に運賃を確認します。",
  pay:"銀行送金（T/T）が基本です。手付と残金の条件は見積もりで注文ごとに確認します。",
  cert:pick(s.cert,lang)||"必要な規格や書類を教えてください。生産部門と確認します。保有していない認証は主張しません。",
  factory:"仕様、生産、書類は生産部門と確認し、注文前に書面で確定します。品目と数量を送ってください。",
  contact:"WhatsApp "+WA_TEXT+" が最速です。このページの問い合わせフォームも使えます。",
  size:extra,
  unknown:"推測で答えたくないので、製品と数量をWhatsApp（"+WA_TEXT+"）か問い合わせフォームで送ってください。正確に確認します。"}};
 return T[lang]||T.en;
}

/* ---------- site-scoped product topics ---------- */
/* sites: hosts the topic may answer on. Scoping stops e.g. the glove
   cut-resistant answer leaking onto the towel site. */
var TOPICS=[
 {sites:["cmgloves.cn"],re:/cut.resist|cut proof|防割|방절|耐切創/i,a:{
  en:"Our string knit gloves are NOT cut-resistant. They are for general handling, grip and comfort. If your job needs cut protection, tell us on WhatsApp and we will confirm honestly what we can supply.",
  zh:"线手套不防割，用于一般搬运、抓握和舒适佩戴。需要防割的话WhatsApp告诉我们，我们如实确认能供什么。",
  ko:"면장갑은 방절 기능이 없습니다. 일반 작업과 그립용입니다.",
  ja:"軍手は耐切創ではありません。一般作業とグリップ用です。"}},
 {sites:["cmgloves.cn"],re:/non.?woven|shoe cover|disposable cap|无纺布|鞋套|부직포|不織布/i,a:{
  en:"Yes — disposable non-woven shoe covers and caps are in our range, together with string knit gloves. Send the item and quantity for a quote.",
  zh:"有——无纺布一次性鞋套、帽子和线手套都有。发品类和数量报价。",
  ko:"네, 일회용 부직포 신발커버와 캡, 면장갑을 공급합니다. 품목과 수량을 보내주세요.",
  ja:"はい、不織布使い捨てシューズカバーとキャップ、軍手があります。品目と数量をどうぞ。"}},
 {sites:["cmgloves.cn"],re:/material|材质|재질|素材/i,a:{
  en:"String knit gloves: cotton, polyester-cotton and nylon, in different weights. Send the weight/type and quantity and we will confirm.",
  zh:"线手套有棉纱、涤棉、尼龙，多种克重。发克重/种类和数量确认。",
  ko:"면장갑: 면, 폴리면, 나일론 다양한 중량.",
  ja:"軍手：綿、ポリ綿、ナイロン各種重量。"}},
 {sites:["qizhonggj.cn"],re:/gsm|克重|그램|目付/i,a:{
  en:"Tell us your target GSM (or weight per piece) together with the size and quantity, and we will confirm the specification and price with our production department. We confirm the exact figure in the quote rather than guessing here.",
  zh:"把目标克重（或单条重量）连同尺寸、数量发过来，我们和生产部沟通确认规格和价格。准确数字在报价里确认，这里不乱报。",
  ko:"목표 GSM(또는 개당 중량)과 사이즈, 수량을 보내주시면 사양과 가격을 생산부와 확인해 드립니다.",
  ja:"目標GSM（または1枚の重量）とサイズ、数量を送ると、仕様と価格を生産部門と確認します。"}},
 {sites:["qizhonggj.cn"],re:/bedding|bed sheet|duvet|pillow|bathrobe|linen|床品|床单|被套|枕套|浴袍|布草|침구|목욕가운|寝具|バスローブ/i,a:{
  en:"Yes — besides towels we supply hotel linen: bedding sets, bathrobes and textile sets. Send the items, sizes and quantities and we will quote them together.",
  zh:"有——除了毛巾，我们还供酒店布草：床品套件、浴袍和纺织套装。发品类、尺寸和数量，一起报价。",
  ko:"네, 타월 외에도 침구 세트, 목욕가운 등 호텔 린넨을 공급합니다. 품목, 사이즈, 수량을 보내주세요.",
  ja:"はい、タオル以外に寝具セット、バスローブなどホテルリネンも供給します。品目、サイズ、数量をどうぞ。"}},
 {sites:["qizhonggj.cn"],re:/face towel|hand towel|面巾|手巾|페이스 타월|フェイスタオル/i,a:{
  en:"A face towel is the smaller one for the face; a hand towel is larger for hands. Send your target sizes and quantities and we will confirm the exact specification in the quote.",
  zh:"面巾小、擦脸用；手巾大、擦手用。发目标尺寸和数量，准确规格在报价里确认。",
  ko:"페이스 타월은 얼굴용으로 작고, 핸드 타월은 손용으로 더 큽니다. 목표 사이즈와 수량을 보내주세요.",
  ja:"フェイスタオルは顔用で小さく、ハンドタオルは手用で大きめです。希望サイズと数量をどうぞ。"}},
 {sites:["huosidun.com.cn"],re:/skf|nsk|timken|fag|brand|品牌|브랜드|ブランド/i,a:{
  en:"We do not supply SKF or other branded bearings, and we do not label our bearings with those brands. Send the model number or dimensions and quantity, and we will quote the equivalent specification.",
  zh:"我们不供 SKF 等品牌轴承，也不贴牌。发型号或尺寸+数量，我们按同等规格报价。",
  ko:"SKF 등 브랜드 베어링은 공급하지 않으며 상표를 붙이지 않습니다. 모델 번호나 치수와 수량을 보내주시면 동등 사양으로 견적 드립니다.",
  ja:"SKFなどのブランドベアリングは供給せず、ブランド表示もしません。型番や寸法と数量を送ると同等仕様で見積もりします。"}},
 {sites:["huosidun.com.cn"],re:/precision|p0|p5|p6|精度|정밀/i,a:{
  en:"Precision grade depends on the model. Send the model number, the grade you need and quantity, and we will confirm with our production department.",
  zh:"精度等级看型号。发型号、需要的等级和数量，我们和生产部沟通确认。",
  ko:"정밀도는 모델에 따라 다릅니다. 모델 번호와 필요한 등급, 수량을 보내주세요.",
  ja:"精度は型番によります。型番と必要な等級、数量を送ってください。"}},
 {sites:["huosidun.com.cn"],re:/\b6[0-9]{3}\b|\b7[0-9]{3}\b|model number|outer diameter|inner diameter|型号|外径|内径|모델 번호|외경|型番|外径/i,a:{
  en:"Send the full bearing model number and quantity on WhatsApp (outer diameter up to 600 mm) and we will confirm availability and an exact price. MOQ 50 pcs per model.",
  zh:"WhatsApp发完整轴承型号和数量（外径最大600mm），我们确认有没有货和准确价。每型号50件起订。",
  ko:"베어링 모델 번호 전체와 수량을 WhatsApp으로 보내주세요(외경 최대 600mm). 모델당 최소 50개입니다.",
  ja:"ベアリング型番全体と数量をWhatsAppで送ってください（外径最大600mm）。1型番50個からです。"}},
 {sites:["jishto.cn"],re:/wash|machine wash|机洗|水洗|세탁|洗濯/i,a:{
  en:"Do not machine wash safety shoes. Wipe with a damp cloth and air dry in the shade.",
  zh:"安全鞋不要机洗，湿布擦净、阴干即可。",
  ko:"안전화는 세탁기 사용 금지, 젖은 천으로 닦아 그늘에서 건조하세요.",
  ja:"安全靴は洗濯機不可、湿らせた布で拭いて陰干ししてください。"}},
 {sites:["jishto.cn"],re:/size|eu ?3|eu ?4|尺码|사이즈|サイズ/i,a:{
  en:"Sizes EU 38-46. Send the model and the size breakdown with your quantity and we will confirm availability.",
  zh:"尺码 EU 38–46。发型号和各尺码数量，我们确认有没有货。",
  ko:"사이즈 EU 38-46. 모델과 사이즈별 수량을 보내주세요.",
  ja:"サイズEU 38-46。型番とサイズ別数量を送ってください。"}},
 {sites:["jishto.cn"],re:/waterproof|anti.?slip|steel toe|composite|防水|防滑|钢头|방수|防水/i,a:{
  en:"Waterproofing, slip resistance and toe-cap type depend on the model. Send the model (or a photo) and your use scene, and we will confirm the exact specification with our production department before quoting.",
  zh:"防水、防滑和鞋头类型看型号。发型号（或照片）和使用场景，报价前我们和生产部沟通确认准确规格。",
  ko:"방수, 미끄럼 방지, 토캡 종류는 모델에 따라 다릅니다. 모델과 사용 장면을 보내주세요.",
  ja:"防水、防滑、先芯の種類は型番によります。型番と使用場面を送ってください。"}},
 {sites:["cmvest.cn"],re:/\bpu\b|pvc|material|材质|재질|素材/i,a:{
  en:"Rain gear is available in PU and PVC. As a rule PU is softer and lighter, PVC is tougher and usually cheaper. Tell us the item and quantity and we will confirm which suits your use.",
  zh:"雨具 PU 和 PVC 都有。一般 PU 更软更轻，PVC 更耐用、通常更便宜。发品类和数量，我们确认哪种适合你的用途。",
  ko:"우비는 PU와 PVC 모두 가능합니다. PU는 부드럽고 가볍고, PVC는 튼튼하고 보통 더 저렴합니다.",
  ja:"レイン用品はPUとPVC両方あります。PUは柔らかく軽く、PVCは丈夫で通常安いです。"}},
 {sites:["cmvest.cn"],re:/apron|sleeve|围裙|套袖|앞치마|토시|エプロン|アームカバー/i,a:{
  en:"Yes — aprons and sleeve covers are in our rain-gear range, together with rain boots and raincoats. Send the item, size and quantity for a quote.",
  zh:"有——围裙、套袖和雨靴、雨衣都有。发品类、尺码和数量报价。",
  ko:"네, 앞치마와 토시, 장화, 우비를 공급합니다. 품목, 사이즈, 수량을 보내주세요.",
  ja:"はい、エプロンとアームカバー、長靴、レインコートがあります。品目、サイズ、数量をどうぞ。"}},
 {sites:["qdlash.cn"],re:/glue|adhesive|eyeliner|胶水|眼线|접착제|아이라이너|接着剤|アイライナー/i,a:{
  en:"We supply false eyelashes only — we do not supply lash glue or eyeliner. Send the lash style and quantity and we will quote the lashes.",
  zh:"我们只供假睫毛，不做胶水和眼线液。发睫毛款式和数量，我们报睫毛的价。",
  ko:"인조 속눈썹만 공급합니다. 접착제와 아이라이너는 취급하지 않습니다.",
  ja:"つけまつげのみ供給します。接着剤とアイライナーは扱いません。"}},
 {sites:["qdlash.cn"],re:/private label|own brand|packaging|自有品牌|包装|자체 브랜드|プライベートラベル/i,a:{
  en:"Private-label packaging is confirmed per style and quantity. Send the style, quantity and your packaging idea and we will check with our production department.",
  zh:"自有品牌包装按款式和数量确认。发款式、数量和包装想法，我们和生产部沟通确认。",
  ko:"자체 브랜드 포장은 스타일과 수량별로 확인합니다. 스타일과 수량을 보내주세요.",
  ja:"プライベートラベル包装はスタイルと数量ごとに確認します。スタイルと数量を送ってください。"}},
 {sites:["qdplasticbox.cn"],re:/fold|nest|stack|折叠|套叠|堆叠|접이식|折りたたみ/i,a:{
  en:"Folding crates fold flat when empty to save return/storage space, and logistics boxes stack for transport. Send the model or outer dimensions and quantity and we will confirm the exact folded/stacked size.",
  zh:"折叠箱空箱可折平，省回程和仓储空间；物流箱可堆叠运输。发型号或外尺寸+数量，我们确认准确的折叠/堆叠尺寸。",
  ko:"접이식 상자는 비었을 때 접어 공간을 절약하고, 물류 박스는 쌓아서 운송할 수 있습니다. 모델이나 외부 치수와 수량을 보내주세요.",
  ja:"折りたたみ箱は空のとき平らに折れて省スペース、物流箱は積み重ねて輸送できます。型番や外寸と数量をどうぞ。"}},
 {sites:["qdplasticbox.cn"],re:/load|capacity|weight limit|承重|载重|하중|耐荷重/i,a:{
  en:"Load capacity depends on the exact model, and we do not quote a figure we have not confirmed. Send the model/size, what you will put in it and the quantity, and we will confirm the rated load with our production department.",
  zh:"承重看具体型号，没确认的数字我们不乱报。发型号/尺寸、装什么货和数量，我们和生产部沟通确认额定承重。",
  ko:"하중은 모델에 따라 다르며, 확인되지 않은 수치는 말씀드리지 않습니다. 모델과 용도, 수량을 보내주세요.",
  ja:"耐荷重は型番によります。未確認の数字は出しません。型番、用途、数量を送ってください。"}},
 {sites:["qdplasticbox.cn"],re:/pallet|parts bin|sleeve box|托盘|零件盒|围板箱|팔레트|パレット/i,a:{
  en:"Yes — pallets, parts bins and sleeve boxes are in our range, together with folding crates and logistics boxes. Send the item, size and quantity for a quote.",
  zh:"有——托盘、零件盒、围板箱和折叠箱、物流箱都有。发品类、尺寸和数量报价。",
  ko:"네, 팔레트, 부품함, 슬리브 박스, 접이식 상자, 물류 박스를 공급합니다.",
  ja:"はい、パレット、部品箱、スリーブボックス、折りたたみ箱、物流箱があります。"}},
 {sites:["gongzuofu.cmwuzi.com"],re:/logo|embroidery|print|刺绣|印花|자수|刺繍/i,a:{
  en:"Logo embroidery or printing is confirmed per style and quantity. Send a photo of the style, your logo and the quantity, and we will check with our production department.",
  zh:"logo刺绣或印花按款式和数量确认。发款式照片、logo和数量，我们和生产部沟通确认。",
  ko:"로고 자수나 프린트는 스타일과 수량별로 확인합니다. 사진과 로고, 수량을 보내주세요.",
  ja:"ロゴ刺繍やプリントはスタイルと数量ごとに確認します。写真とロゴ、数量を送ってください。"}},
 {sites:["cmwuzi.com"],re:/批发|零售|wholesale|retail|도매|卸売/i,a:{
  en:"Send the item and quantity you need and we will confirm the price for that quantity. For a fast quote use WhatsApp "+WA_TEXT+" or the inquiry form on this page.",
  zh:"发需要的品类和数量，我们按这个数量确认价格。快速报价用 WhatsApp "+WA_TEXT+" 或本页询价表单。",
  ko:"필요한 품목과 수량을 보내주시면 그 수량 기준 가격을 확인해 드립니다.",
  ja:"必要な品目と数量を送ると、その数量での価格を確認します。"}},
 {sites:["qdwholesale.cn"],re:/gym|home|commercial|健身房|家用|商用|헬스장|ジム/i,a:{
  en:"Tell us whether it is for home or commercial gym use, plus the item and quantity, and we will confirm the suitable specification and price with our production department.",
  zh:"告诉我们家用还是健身房商用，再发品类和数量，我们和生产部沟通确认合适的规格和价格。",
  ko:"가정용인지 헬스장 상업용인지와 품목, 수량을 알려주시면 적합한 사양과 가격을 확인해 드립니다.",
  ja:"家庭用かジム用かと品目、数量を教えてください。適した仕様と価格を確認します。"}}
];

var RULES=[
 [/factory|manufacturer|are you.*(make|produce)|工厂|厂家|生产厂家|공장|工場/i,"factory"],
 [/certif|test report|standard|认证|检测|证书|인증|시험|認証|規格/i,"cert"],
 [/\bship|\bshipping|freight|delivery|\bfob\b|\bcif\b|\bexw\b|运费|发货|物流|배송|운임|送料|配送/i,"ship"],
 [/price|cost|how much|quote|quotation|多少钱|价格|报价|가격|견적|価格|見積もり/i,"price"],
 [/\bpay|deposit|t\/t|付款|定金|支付|결제|계약금|支払い|手付/i,"pay"],
 [/moq|minimum|起订|最小订单|최소|最低/i,"moq"],
 [/sample|样品|샘플|サンプル/i,"sample"],
 [/logo|\boem\b|\bcustom|定制|맞춤|カスタム/i,"custom"],
 [/lead time|how long|交期|多久|납기|納期/i,"lead"],
 [/whatsapp|contact|email|联系|电话|연락|連絡/i,"contact"],
 [/size|colour|color|dimension|尺码|尺寸|颜色|사이즈|색상|サイズ|色/i,"size"]
];

function answerFor(host,lang,text){
 lang=String(lang||"en").toLowerCase().slice(0,2);
 if(!/^(en|zh|ko|ja)$/.test(lang))lang="en";
 host=String(host||"").toLowerCase().replace(/^www\./,"");
 var s=siteFor(host),t=texts(s,lang),q=String(text||"");
 for(var j=0;j<TOPICS.length;j++){
  if(TOPICS[j].sites.indexOf(host)>=0&&TOPICS[j].re.test(q))return pick(TOPICS[j].a,lang);
 }
 for(var i=0;i<RULES.length;i++){
  if(RULES[i][0].test(q)){
   var k=RULES[i][1];
   if(k==="moq")return pick(s.moq,lang);
   if(k==="sample")return t.a[1];
   if(k==="custom")return t.a[2];
   if(k==="lead")return t.a[3];
   return t[k];
  }
 }
 return t.unknown;
}

/* ---------- browser widget (light, friendly, "A" avatar) ---------- */
function build(){
 if(document.getElementById("anna-ai-css"))return;
 var old=document.getElementById("faq-assistant"); if(old&&old.remove)old.remove();
 var host=location.hostname.toLowerCase().replace(/^www\./,"");
 var lang=(document.documentElement.lang||"en").toLowerCase().slice(0,2);
 if(!/^(en|zh|ko|ja)$/.test(lang))lang="en";
 var s=siteFor(host),t=texts(s,lang);

 var legacy=document.getElementById("cm-chat");
 if(legacy&&legacy.remove)legacy.remove();
 var legacyPanel=document.getElementById("anna-panel");
 if(legacyPanel&&legacyPanel.remove)legacyPanel.remove();

 var css="#faq-assistant{position:fixed;left:16px;bottom:16px;z-index:9998;font-family:inherit}"
 +"#cm-chat{display:none!important}"
 +"#faq-btn{display:flex;align-items:center;gap:9px;background:#fff;color:#7a4a21;border:1.5px solid #f3d9bd;border-radius:999px;padding:8px 18px 8px 8px;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(180,120,60,.22);transition:transform .18s ease;position:relative}"
 +"#faq-btn:hover{transform:translateY(-2px)}"
 +"#faq-ava{position:relative;width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#ffd9a0,#ffb37a);color:#7a4a21;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:16px;flex:none}"
 +"#faq-ava::after{content:'';position:absolute;right:-1px;bottom:-1px;width:10px;height:10px;border-radius:50%;background:#25d366;border:2px solid #fff}"
 +"#faq-panel{display:none;width:min(340px,88vw);background:#fffdf9;color:#4a3721;border:1px solid #f3e2cc;border-radius:20px;box-shadow:0 18px 48px rgba(150,100,50,.25);overflow:hidden;margin-bottom:12px;transform-origin:bottom left;animation:faqIn .28s cubic-bezier(.2,.9,.3,1.2)}"
 +"@keyframes faqIn{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}"
 +"#faq-head{background:linear-gradient(135deg,#fff3e2,#ffe7cf);color:#6b4423;padding:14px 16px;display:flex;gap:12px;align-items:center}"
 +"#faq-head .ava{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#ffd9a0,#ffb37a);color:#7a4a21;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:19px;flex:none;box-shadow:inset 0 0 0 2px #fff}"
 +"#faq-head .nm{font-weight:800;font-size:15px}#faq-head .on{font-size:12px;color:#2e9e5b;margin-top:2px}"
 +"#faq-close{margin-left:auto;background:none;border:0;color:#a97c50;font-size:20px;line-height:1;cursor:pointer;padding:6px}"
 +"#faq-body{padding:16px 16px 6px;background:linear-gradient(180deg,#fffaf3,#fff);max-height:46vh;overflow-y:auto}"
 +"#faq-hello{background:#fff;border:1px solid #f3e2cc;border-radius:4px 16px 16px 16px;padding:11px 13px;font-size:13.5px;line-height:1.55;box-shadow:0 2px 8px rgba(180,120,60,.08)}"
 +".faq-q{display:block;width:100%;text-align:left;background:#fff;border:1.5px solid #f0dcbf;border-radius:999px;padding:9px 15px;margin:8px 0;font-size:13.5px;cursor:pointer;color:#8a5a2b;font-weight:600;transition:all .15s ease}"
 +".faq-q:hover{border-color:#ffb37a;background:#fff6ea;transform:translateX(3px)}"
 +"#faq-ans{display:none;background:#fff3e2;border-radius:4px 16px 16px 16px;padding:11px 13px;font-size:13.5px;line-height:1.6;margin:10px 0 4px}"
 +"#faq-row{display:flex;gap:8px;margin:12px 16px 0}"
 +"#faq-input{flex:1;border:1.5px solid #f0dcbf;border-radius:999px;padding:10px 14px;font-size:13.5px;outline:none;min-width:0;background:#fff;color:#4a3721}"
 +"#faq-input:focus{border-color:#ffb37a}"
 +"#faq-send{background:#f59e5c;color:#fff;border:0;border-radius:999px;padding:10px 16px;font-weight:700;cursor:pointer;font-size:13.5px}"
 +".faq-cta{display:flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#2be07a,#1eb85c);color:#fff;font-weight:800;border-radius:999px;padding:13px;margin:12px 16px 16px;text-decoration:none;font-size:14.5px;box-shadow:0 8px 20px rgba(37,211,102,.35)}"
 +"#faq-dot{position:absolute;top:-4px;right:-4px;width:20px;height:20px;border-radius:50%;background:#e63946;color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;border:2px solid #fff;animation:faqPulse 1.6s infinite}"
 +"@keyframes faqPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}";
 var st=document.createElement("style");st.id="anna-ai-css";st.textContent=css;
 document.head.appendChild(st);

 function el(tag,id,cls,text){
  var e=document.createElement(tag);
  if(id)e.id=id; if(cls)e.className=cls;
  if(text!=null)e.textContent=text;
  return e;
 }
 var wrap=el("div","faq-assistant");
 var panel=el("div","faq-panel");
 var head=el("div","faq-head");
 head.appendChild(el("div",null,"ava","A"));
 var headTx=el("div");
 headTx.appendChild(el("div",null,"nm",t.name));
 headTx.appendChild(el("div",null,"on","● "+t.online));
 head.appendChild(headTx);
 var closeBtn=el("button","faq-close",null,"×");
 closeBtn.type="button"; closeBtn.setAttribute("aria-label",t.close);
 head.appendChild(closeBtn);
 panel.appendChild(head);

 var body=el("div","faq-body");
 body.appendChild(el("div","faq-hello",null,t.hello));
 var qs=el("div","faq-qs");
 var ans=el("div","faq-ans");
 body.appendChild(qs); body.appendChild(ans);
 panel.appendChild(body);

 var row=el("div","faq-row");
 var input=el("input","faq-input"); input.type="text"; input.placeholder=t.ph;
 input.setAttribute("aria-label",t.ph);
 var send=el("button","faq-send",null,t.send); send.type="button";
 row.appendChild(input); row.appendChild(send);
 panel.appendChild(row);

 var cta=el("a","cm-chat-wa","faq-cta",t.cta);
 cta.href=WA; cta.target="_blank"; cta.rel="noopener";
 panel.appendChild(cta);

 var btn=el("button","faq-btn"); btn.type="button";
 btn.setAttribute("aria-label",t.open);
 btn.appendChild(el("span","faq-ava",null,"A"));
 btn.appendChild(el("span",null,null,t.open));
 btn.appendChild(el("span","faq-dot",null,"1"));

 wrap.appendChild(panel); wrap.appendChild(btn);
 document.body.appendChild(wrap);

 function setOpen(open){
  panel.style.display=open?"block":"none";
  if(wrap.classList)wrap.classList.toggle("uni-open",open);
  if(open){var dot=document.getElementById("faq-dot");if(dot&&dot.remove)dot.remove();}
 }
 function toggle(){setOpen(panel.style.display!=="block");}
 btn.addEventListener("click",toggle);
 closeBtn.addEventListener("click",function(){setOpen(false);});
 document.addEventListener("anna:toggle",toggle);
 document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&panel.style.display==="block")setOpen(false);
 });

 /* side-rail Anna buttons (qdwholesale #anna-btn, qdlash .anna-btn).
    uni-rail's .u-anna is deliberately NOT hooked: it already toggles
    #faq-panel itself, hooking it would double-toggle. */
 if(document.querySelectorAll){
  var railBtns=document.querySelectorAll(".anna-btn,#anna-btn");
  for(var i=0;i<railBtns.length;i++){
   (function(b){
    if(b===btn||(b.dataset&&b.dataset.annaAiBound))return;
    if(b.dataset)b.dataset.annaAiBound="1";
    b.onclick=null; /* kill legacy panel toggle (qdwholesale/qdlash) */
    b.addEventListener("click",toggle);
   })(railBtns[i]);
  }
 }

 function show(txt){
  ans.style.display="block"; ans.textContent="…";
  setTimeout(function(){ans.textContent=txt;},350);
 }
 t.q.forEach(function(q,i){
  var b=el("button",null,"faq-q",q); b.type="button";
  b.addEventListener("click",function(){show(t.a[i]);});
  qs.appendChild(b);
 });
 function ask(){
  var v=(input.value||"").trim(); if(!v)return;
  show(answerFor(host,lang,v)); input.value="";
 }
 send.addEventListener("click",ask);
 input.addEventListener("keydown",function(e){if(e.key==="Enter")ask();});

 if(typeof window!=="undefined"){
  window.AnnaAI={toggle:toggle,open:function(){setOpen(true);},
   close:function(){setOpen(false);},site:host,
   answer:function(text){return answerFor(host,lang,text);}};
 }
}

if(typeof document!=="undefined"&&typeof location!=="undefined"){
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);
 else build();
}
if(typeof module!=="undefined"&&module.exports){
 module.exports={SITE:SITE,answerFor:answerFor,siteFor:siteFor,texts:texts};
}
})();


/* anna-mascot-20261229: leader 22:45 all three mascots by product/language.
   A mint=industrial, B peach=towels/lashes, C butter=Korean pages first.
   Desktop/tablet right rail; mobile bottom-left Ask AI pill. */
(function(){
function fix(){
 if(document.getElementById("anna-mascot-css"))return;
 var host=location.hostname.toLowerCase().replace(/^www\./,"");
 var lang=(document.documentElement.lang||"en").toLowerCase().slice(0,2);
 var isKo=(lang==="ko"||lang==="ja")||/(^|\/)(ko|ja)(\/|$)/.test(location.pathname);
 var soft={}; /* leader 22:52 pink B dropped, towels/lashes use A blue */
 var key=isKo?"c":(soft[host]?"b":"a");
 var IMG={a:"data:image/webp;base64,UklGRpIKAABXRUJQVlA4IIYKAADQNQCdASqgAKAAPmEwk0ckIyqjJDJ7IVAMCUAYwE3bj9Zc5vJ78ekZwKuheex+oPYJ6CHm/84bpAP7z1PHPye0D+3Xou0izIl4N9rbgyLquODS3TSPKF9T+wl0jvRdY3jHmXb9DHjf128K5Z/wu7c1GYGa/KH9dxkyUfywHn3TyWqzZhHyyfiSTUdCnks9bOWcU3LD6wYo1HQQzdb9m/tkT/tUHPyOdeFPRCudTlLiJdGLHmzIe1F+vb7ffeCOUkd2Kq4zEuWuIslUibY5hNo4WNijlb5l0pHFQRq1zOPSwnRuN7NOSA2MUQmUCWIH9VMusKhLmh/sLFbacWgDYJU5+Yprwx3SB8YOA65U15pFVJzLY/C8b2o+XHSKuuGseL3K/07UfFqD/Re8cgEggmwsljqIccnU8VqY6EBRZ7SDqSGWLz6dlcACTv58U0W56eYuKX+K+dlCKHtNkCmX96UWoj8M0H6/uBkmXNfa9tZPeNu1jcqg55YOr0a3pURO7nxnxtNuzMpC2Jf+zX10R5d/C5dQ4Wi1JG+ZiLB4ImU/GNCvqwNYm/VAOQBwnZIPb+dXEIjsJD2MAP79sTcd1Qhak3pm/ecI6LyiRgEP/d5982UQ9fZKtucwfV5wb5jYHee+ZiCfOGthZLy7r/gJkoYu1Pdvi7m+IvjMgok8G72Pqo8uZbfGS7ZSb0igDhl6GT4aaUlk98X2tDjZ+vv6pYDnryIXqNNyOPUVhvetYOog+A3hoptpocprsOaPXEXd9BpOOvXTHHMkabQfHmNFQBNiEhWK3KLZkGWNpA4d8GBfw1T0Mx+6vtbk5PSphgedqbH1hQhZm3FVMAX3S8NSo7iB/Q4T9N+BBvcaNTFf/VFWDJ0Te69FJarIEKYg4C21wnkN4qpOvSwOfWevx14gmqftiZGRQPlHZq8FD3qA/mNDMgAUiHPuxfxO7DcKykdieSorceqWLFzfyTYBJ0B0G/UBzQEGyPntuQQd3A5d9WyeG+VOcaB2+Xy92bPTvcxIUk8MHh+noUuPJ/0Ei3AaSYxdHjvheCBqA3nlex2GiWcT65pxPulhXVhPXEiIWj4XBeacAdoAvYAIybJJDwSAQQFaBaIVEs8wjjtkdz7lxZSU1jPBnQIQmttI+Gpu+m8JmQN6e8oQ1XzAEhicWs1yJg4Majti79Jz86iXCcO+LnzVAkV0cL7Oy7PBqTKEZCKe0cebefoAL9s2UECM1CQxGo0oNbjuBA+ho01zagqiQ9oG3QvLX1WOCRtR0iEH8QTik3IefaVKuxHqfAokPGiwYRUguHmdemYRk4cZm0hVWllk5xpd9q1W5ru5o9blfsJ6hpd3RlqJ6au7icOaKl0xqhTtKsAeAJweZu8h49/f8QNNk7iVb1dE+1ihD/Xt0tm3lPWzsJlANeFISuMqHZLI35aLi89Wc+h4BvHCm4KUkIXrAUyG9LEodE0JpvtDShYY2XbZZqTN2eRjD9AqRbKkCJWAeNjIahCz1XJiyNJWspzc9VGmHHeUfX25u/EdDdnsB5vascZHKcHlfiAXVCy4Tve2cfUxhna7cE0YsDQ5sOMvmIQgEk/YVyzHG2E76w3iscrAnd5/rWC81EwcNZT9h/YXdk1mjzyX5a4qKLyv4XtBW5U8vOXs+kgVdeBy7uRAP93deaivh9MUAN+31HIENAWv/i47cKkYf/bfjZK/QtP9zz5nLVFdSi9++Z1Tjay/4145gkV/WUxhsVYlcM+jfx8/s+/z2V8MJg90zpu0u9/dfDGEQwWeCQhpEhMI0vP3e1i7+jJ9UldtZZrQYf+K5ZGRj8y2n5yPwJjPdcdfgTv4d4kV2Z0vaySLiUHloJf/SJINip1DMm49Apn+zr47t1RGtjWL9blfTNkjOKX1sPtjmxsKn+4E1WP9q/c3ju4UXdhw8fk+j3Ow5x172kcKX84dhmX9ftTPM/AqdXs7vn3MfRVbl0Qjjj8WCWGXSTgrMx5ZJBVNGHk01IPJmRjYmA4iSz5g11DdDDVdyEI198A6u4nTsMq4xFhWGHtyzLaW/VSs1wGp8YttjTUXSI6VvW6dJ3mDlpjgRNqjCh0YgcZdLEtcHJKw8zGLnyR4KTpNZg1kwjxSuqLs556DZeBFp1Qo7sN8gTRuL1C/T1ndS4ahlZdUI1xxdV/amuEX4lKm6JAkYTMPg2oHe5zFOsFq8Wf6Kd7TXu+rFu80rjQxBm7oFmzaicyLOwnXkUt5pC4pZnF8H0LkZlig52Bc7zSGe7Bdo4iMDXA9hZ+9vh2dcRpHGZ4VCMP4jj1rAlh9Uw0umYpWVuYm2B7Mo3zF8NIE9t+ljWx2oTAyozAurJdDLVBfOPh7aoBQbX7fvL8QpFoywwPjoMuZoDCoBVLUxwHs9aFm1ZrhNvC6aMkP4CKEdtC4iiyf4q+L8455dEmM+B67C+K3CLHwyYiMKnyZc4tl0EpI/s4l8aPzDv8FwePzoNW91J15YXdG6pR9T9jHQvxG+L4GzoCu6xy55tS0yJOKtqEnAm/tOlgqesgfpk5IF/qJqSn9Q2S+v/BuhbgMwR39Soad325F19hN7Gq7qAur8TLfuNgUPA5lrM+5gcyW5wGo6XfPhtEzz2yPFx34iJk+7olmS11Y2bnTUilgv+iBC1PSFEFmKxv46z9GZtOBCiWwG20dSRC56vi1sQo4+W4qcFT/dJQQ2sMpTXFIjgSCEHqUjDJpMyDjsCSQ8gXahqFq9Dh30rQ6lbdSsyACyuNqJ6yaprbtkoBvPPhPcm/l0qwpcdDMx+/Hm5vPV1vYw4n3in9L78kNMySxw0dD1gxoQqUoWfEgMZT3MezeKJfOq9Hv4OVLM6mWLVb+ZRu1PgQi0gO7s4dUTncDoN40fAkYYG1nSqLZbPoAfQQWLulFxEylx0sQpf3H2IQYWaLzOvERYkrcYpCqLMSHBSPNjy2LXtzyizqRSwjbrVPtGg/fMfJ2fiifuFh2lqJhXKQd1EAuYhUUJYL6IyE49UGhxwN+QSexB8L3qH+yn3JClbjtk269W8GXyFcYhx4ZolIYu9v/jMzNDFA0plnQ3wX+Mapu9V+XnDywGf3+Yzl7KjU6EJwcI0K10Ub/6U7wcpP9l1ba5Tr5lPX/FOdrMLEgra5SxlIJ60lbKTCDTsdK2SjOWElkq5KvMjwduEIvhZs54QfppEppw617deUQ28fZpeBUgU5uUWlo3dJjjQns5LdMazpGJJ2tV2wc9MDk2y40fgR2IIaHm/xmJNRY3eruA2tHMZb7mHarZMT2fe35DRe9Nuf+zEIgnOh2lTV4t2gP4vXpTcgGTGujx7HcRWAeDBMXpgLxi663xV4+TssNCGdFzRnYz9vykEA+KwVC0RAElCFjUqhNfmjau3LyM+FxghA8VzXHOIcXn0fyVdcnSYanbrRit3qGSwDHiIbNO7FxqXTYdH7nL/y10f5oDYdxX7k/OIfZ1McQkNsM7AcD/yMbfUiN3tJKYaKlOWP26lGCWU5IN1YU91XQpOq30tqZJsiIdoQm/CDUMZf4SzVnrcW52jcvoSPOopmiL4kL0bG0DOqnSZnNW5ulCd5zsjpLUWGE1foqDhJ4AAA=",b:"data:image/webp;base64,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",c:"data:image/webp;base64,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"};
 var src=IMG[key];
 var css="#uni-rail .u-anna,.side-rail .side-btn.anna-btn,#anna-btn{background:#fff!important;color:#333!important;overflow:hidden}"
 +"#uni-rail .u-anna img,.side-rail .side-btn.anna-btn img,#anna-btn img{width:40px;height:40px;border-radius:50%;display:block;object-fit:cover}"
 +"#uni-rail .u-anna .u-lb,.side-rail .side-btn.anna-btn .lb{font-size:8.5px!important;font-weight:800}"
 +"#faq-ava,#faq-head .ava{background-size:cover!important;background-position:center!important;color:transparent!important}"
 +"@media(max-width:640px){"
 +"body:has(#uni-rail) #faq-btn,body:has(.side-rail) #faq-btn{display:none!important}"
 +"#uni-rail .u-anna,.side-rail .side-btn.anna-btn{width:auto!important;max-width:none!important;height:52px!important;border-radius:999px!important;padding:6px 16px 6px 6px!important;display:flex!important;flex-direction:row!important;align-items:center!important;gap:8px!important;box-shadow:0 8px 24px rgba(0,0,0,.25)!important}"
 +"#uni-rail .u-anna img,.side-rail .side-btn.anna-btn img{width:40px;height:40px}"
 +"#uni-rail .u-anna .u-lb,.side-rail .side-btn.anna-btn .lb{display:block!important;position:static!important;opacity:1!important;transform:none!important;background:none!important;box-shadow:none!important;font-size:14px!important;font-weight:800!important;color:#333!important;white-space:nowrap!important}"
 +"}";
 var st=document.createElement("style");st.id="anna-mascot-css";st.textContent=css;document.head.appendChild(st);
 function paint(){
  var btns=document.querySelectorAll("#uni-rail .u-anna,.side-rail .side-btn.anna-btn,#anna-btn");
  for(var i=0;i<btns.length;i++){var b=btns[i];if(b.dataset.mascot)continue;b.dataset.mascot=key;
   b.innerHTML='<img src="'+src+'" alt="Ask AI"><span class="u-lb lb">Ask AI</span>';
   b.setAttribute("aria-label","Ask AI");b.setAttribute("title","Ask AI");}
  var avas=document.querySelectorAll("#faq-ava,#faq-head .ava");
  for(var j=0;j<avas.length;j++){avas[j].style.backgroundImage="url("+src+")";avas[j].textContent="";}
 }
 paint(); setTimeout(paint,600); setTimeout(paint,1800);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();
})();

/* zh-wechat-20270101: leader spec Chinese pages right rail = WeChat, not WhatsApp.
   ko=Kakao / ja=LINE / others=WhatsApp handled by rail-pos2 + jaline. Do not remove. */
(function(){
 var lang=(document.documentElement.lang||"").toLowerCase().slice(0,2);
 var isZh=(lang==="zh")||/(^|\/)zh(\/|$)/.test(location.pathname);
 if(!isZh)return;
 var NUM="18300232331";
 var wxSvg='<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8.5 3C4.9 3 2 5.6 2 8.8c0 1.8 1 3.4 2.5 4.4L4 15.5l2.6-1.3c.6.2 1.2.3 1.9.3.2 0 .4 0 .6 0-.1-.4-.2-.9-.2-1.3 0-3 2.9-5.4 6.4-5.4h.7C15.3 5 12.2 3 8.5 3zm-2.3 4.2a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8zm4.6 0a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8zM22 13.2c0-2.7-2.5-4.9-5.5-4.9S11 10.5 11 13.2s2.5 4.9 5.5 4.9c.6 0 1.1-.1 1.6-.2l2.2 1.1-.5-1.9c1.3-.9 2.2-2.3 2.2-3.9zm-7.3-1.1a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5zm3.6 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z"/></svg>';
 function pop(){
  var p=document.getElementById("zh-wechat-pop");
  if(!p){p=document.createElement("div");p.id="zh-wechat-pop";p.setAttribute("role","dialog");p.setAttribute("aria-label","微信咨询");
   p.style.cssText="position:fixed;inset:0;z-index:10001;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:20px";
   p.innerHTML='<div style="background:#fff;color:#17191c;border-radius:16px;padding:26px 30px;text-align:center;max-width:320px;width:100%;box-shadow:0 18px 50px rgba(0,0,0,.3)">'
    +'<div style="font-size:19px;font-weight:800;margin-bottom:6px">微信咨询</div>'
    +'<div style="font-size:14px;color:#555;margin-bottom:14px">微信同号，添加好友请备注产品</div>'
    +'<div style="font-size:24px;font-weight:800;letter-spacing:.04em;color:#07c160;margin-bottom:16px">'+NUM+'</div>'
    +'<button type="button" id="zh-wx-copy" style="background:#07c160;color:#fff;border:0;border-radius:999px;padding:10px 26px;font-size:15px;font-weight:700;cursor:pointer;margin-right:8px">复制号码</button>'
    +'<button type="button" id="zh-wx-close" style="background:#eee;color:#333;border:0;border-radius:999px;padding:10px 22px;font-size:15px;cursor:pointer">关闭</button></div>';
   document.body.appendChild(p);
   p.addEventListener("click",function(e){if(e.target===p||e.target.id==="zh-wx-close"){p.style.display="none";}});
   p.querySelector("#zh-wx-copy").addEventListener("click",function(){var b=this;
    function done(){b.textContent="已复制";}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(NUM).then(done,done);}else{done();}});
  }
  p.style.display="flex";
 }
 function fix(){
  var rail=document.getElementById("uni-rail")||document.querySelector(".side-rail");
  if(!rail)return;
  var wa=rail.querySelector(".u-wa,.side-btn.wa");
  if(!wa||wa.dataset.zhwx)return;
  wa.dataset.zhwx="1";
  wa.setAttribute("href","javascript:void(0)");
  wa.removeAttribute("target");
  wa.setAttribute("aria-label","微信咨询");wa.setAttribute("title","微信咨询");
  wa.style.background="#07c160";wa.style.color="#fff";
  var ic=wa.querySelector(".ic");
  if(ic){ic.innerHTML=wxSvg;}
  else{var svg=wa.querySelector("svg");if(svg)svg.outerHTML=wxSvg;else wa.insertAdjacentHTML("afterbegin",wxSvg);}
  var lb=wa.querySelector(".u-lb,.lb");
  if(lb)lb.textContent="微信";else wa.insertAdjacentHTML("beforeend",'<span class="u-lb">微信</span>');
  wa.addEventListener("click",function(e){e.preventDefault();pop();});
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();
 setTimeout(fix,600);setTimeout(fix,1800);
})();
