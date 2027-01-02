(function () {
  function val(form, names) {
    for (var i = 0; i < names.length; i++) {
      var el = form.querySelector("[name=\"" + names[i] + "\"]");
      if (el && el.value) return String(el.value).slice(0, 200);
    }
    return "";
  }
  function isInquiryForm(form) {
    if (!form) return false;
    var action = (form.getAttribute("action") || "").toLowerCase();
    if (action.indexOf("www.cmwuzi.com/api/inquiry") !== -1) return true;
    if (action.indexOf("/api/quote") !== -1) return true;
    if (form.querySelector("textarea[name=\"message\"], input[name=\"message\"]") &&
        form.querySelector("input[name=\"email\"], input[name=\"_replyto\"]")) return true;
    return false;
  }
  document.addEventListener("submit", function (e) {
    try {
      var form = e.target;
      if (!isInquiryForm(form)) return;
      if (!window.umami || typeof window.umami.track !== "function") return;
      window.umami.track("inquiry", {
        name: val(form, ["name", "_name", "your-name"]),
        email: val(form, ["email", "_replyto"]),
        message: val(form, ["message"]),
        product: val(form, ["product", "subject", "_subject"])
      });
    } catch (err) {}
  }, true);
})();
