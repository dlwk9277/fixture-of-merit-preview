/* EN / 中文 switch. English text is in the HTML (works without JS); this swaps text by key. */
(function () {
  var zh = {
    skip: "跳到主要内容",
    hero_h1: "<em>新浴室</em>，从这里开始。",
    hero_lede: "宏茂桥浴室翻新。把你的想法发到 WhatsApp，我们给你报价。",
    cta_quote: "WhatsApp 获取报价",
    cta_msg: "发信息给我们",
    alt_hero: "白色石台上的黑金圆形面盆和铜水龙头，墙灯光线温暖",
    svc_h: "浴室翻新",
    svc_text: "想翻新浴室？告诉我们想改什么，我们为你报价。",
    step1: "发一张你家浴室的照片",
    step2: "告诉我们尺寸和想改的地方",
    step3: "我们回复你报价",
    gal_h: "面盆、浴室柜和花洒",
    cap_vanity: "浴室柜", cap_basin: "面盆", cap_shower: "雨淋花洒", slot_d: "在这里放一张完工浴室的照片",
    q_h: "WhatsApp 获取报价",
    q_text: "每间浴室都不一样，所以我们会在你说明需求后再报价。发一条信息，我们回复费用。",
    gal_hint: "左右滑动或拖动浏览，点击照片放大。",
    h_h: "营业时间",
    d1: "星期一", d2: "星期二", d3: "星期三", d4: "星期四", d5: "星期五", d6: "星期六", d0: "星期日",
    closed: "休息",
    c_h: "新加坡 宏茂桥",
    c_phone: "电话",
    t17: "中午12点 – 下午5点", t16: "中午12点 – 下午4点",
    c_map: "在 Google 地图打开",
    foot_area: "浴室翻新 · 宏茂桥 · 新加坡",
    g0: "带金色水龙头的椭圆形大理石纹面盆", g1: "带灯镜的壁挂式浴室柜和白色长盆", g2: "古铜色圆盆和流水的铜水龙头", g3: "条纹瓷砖前的黑色雨淋花洒", g4: "灰色石台上的白色圆形面盆和圆镜", g5: "金色花纹边的椭圆形面盆", g6: "黑色大理石台上的白色圆形面盆", g7: "黑色大理石上的金边白色方形面盆",
    lb_close: "关闭", lb_prev: "上一张", lb_next: "下一张",
    today: "今天",
    open_now: "营业中",
    closes: "营业至 ",
    closed_now: "现在休息",
    opens_at: "开门时间："
  };
  var en = {}, nodes;
  function collect() {
    document.querySelectorAll("[data-i18n]").forEach(function (n) { en[n.getAttribute("data-i18n")] = en[n.getAttribute("data-i18n")] || n.textContent; });
    document.querySelectorAll("[data-i18n-html]").forEach(function (n) { en[n.getAttribute("data-i18n-html")] = n.innerHTML; });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (n) { en["a:" + n.getAttribute("data-i18n-alt")] = n.getAttribute("alt"); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (n) { en["x:" + n.getAttribute("data-i18n-aria")] = n.getAttribute("aria-label"); });
    en.today = "Today"; en.open_now = "Open now"; en.closes = "closes "; en.closed_now = "Closed now"; en.opens_at = "opens ";
  }
  function set(l) {
    var d = l === "zh" ? zh : en;
    document.querySelectorAll("[data-i18n]").forEach(function (n) { var k = n.getAttribute("data-i18n"); if (d[k] != null) n.textContent = d[k]; });
    document.querySelectorAll("[data-i18n-html]").forEach(function (n) { var k = n.getAttribute("data-i18n-html"); if (d[k] != null) n.innerHTML = d[k]; });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (n) { var k = n.getAttribute("data-i18n-alt"); var v = l === "zh" ? zh[k] : en["a:" + k]; if (v) n.setAttribute("alt", v); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (n) { var k = n.getAttribute("data-i18n-aria"); n.setAttribute("aria-label", l === "zh" ? zh[k] : en["x:" + k]); });
    document.documentElement.lang = l === "zh" ? "zh-Hans" : "en";
    document.documentElement.setAttribute("data-lang", l);
    document.querySelectorAll("[data-set-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === l ? "true" : "false"); });
    var f = document.querySelector(".wa-float"); if (f) f.setAttribute("aria-label", l === "zh" ? "WhatsApp 联系我们" : "WhatsApp us");
    document.documentElement.setAttribute("data-wa-lang", l);
    if (window.Wa) Wa.refresh(l);
    try { localStorage.setItem("fom-lang", l); } catch (e) {}
    window.dispatchEvent(new CustomEvent("langchange", { detail: { lang: l, t: d } }));
  }
  collect();
  window.I18N = { set: set, t: function (k) { return (document.documentElement.getAttribute("data-lang") === "zh" ? zh : en)[k]; } };
  document.querySelectorAll("[data-set-lang]").forEach(function (b) { b.addEventListener("click", function () { set(b.getAttribute("data-set-lang")); }); });
  var start = "en"; try { start = localStorage.getItem("fom-lang") || "en"; } catch (e) {}
  if (start === "zh") set("zh");
})();
