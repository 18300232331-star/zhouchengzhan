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
    var forms = document.querySelectorAll('form[action*="formspree.io/f/xzeearno"]');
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
/* inquiry popup: once per session, 35s or exit intent, never on contact page */
try{
  if(!sessionStorage.getItem("inqPop")&&!/contact/.test(location.pathname)){
    var shown=false;
    function showPop(){
      if(shown)return;shown=true;
      try{if(sessionStorage.getItem("waClicked"))return;sessionStorage.setItem("inqPop","1");}catch(e){}
      var contact=null,links=document.querySelectorAll('a[href*="contact"]');
      for(var j=0;j<links.length;j++){if(!/wa\.me|whatsapp/i.test(links[j].href)){contact=links[j].href;break;}}
      var d=document.createElement("div");
      d.setAttribute("role","dialog");
      d.style.cssText="position:fixed;inset:0;background:rgba(10,20,35,.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";
      d.innerHTML='<div style="background:#fff;color:#14202e;max-width:380px;width:100%;border-radius:14px;padding:26px 24px;position:relative;box-shadow:0 20px 60px rgba(0,0,0,.35);font-family:inherit">'
        +'<button aria-label="Close" style="position:absolute;top:8px;right:12px;border:0;background:none;font-size:22px;cursor:pointer;color:#667">&times;</button>'
        +'<div style="font-size:19px;font-weight:700;margin-bottom:8px">'+t.h+'</div>'
        +'<p style="font-size:14px;line-height:1.55;color:#445;margin:0 0 18px">'+t.p+'</p>'
        +'<a href="https://wa.me/8618300232331?text='+encodeURIComponent(waMsg)+'" target="_blank" rel="noopener" style="display:block;text-align:center;background:#25d366;color:#fff;font-weight:700;padding:12px;border-radius:9px;text-decoration:none;margin-bottom:10px">'+t.w+'</a>'
        +(contact?'<a href="'+contact+'" style="display:block;text-align:center;background:#0f2a4a;color:#fff;font-weight:700;padding:12px;border-radius:9px;text-decoration:none">'+t.f+'</a>':"")
        +'</div>';
      d.querySelector("button").addEventListener("click",function(){d.remove();});
      d.addEventListener("click",function(e){if(e.target===d)d.remove();});
      document.body.appendChild(d);
    }
    setTimeout(showPop,35000);
    document.addEventListener("mouseleave",function(e){if(e.clientY<8)showPop();});
  }
}catch(e){}
})();

/* GA4+GTM 20261213: GA4 direct gtag per site + shared GTM container GTM-PJFLJMVD.
   Do NOT add a GA4 tag inside GTM later without removing this direct gtag (double count). */
(function(){
var M={"jishto.cn":"G-MZQE199Q4B","qizhonggj.cn":"G-9X6D6DL3JD","huosidun.com.cn":"G-8PDFRSVCY1","cmgloves.cn":"G-6KT3H3KWXL","cmvest.cn":"G-11VXDDM2K0"};
var id=M[location.hostname.replace(/^www\./,"")];
if(!id)return;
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
})();
