/* Zime 输入法主页 · 交互脚本（无依赖） */
(function () {
  "use strict";

  var root = document.documentElement;
  var themeBtn = document.getElementById("themeBtn");
  var metaTheme = document.getElementById("metaTheme");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 主题：素笺 ↔ 暖墨 ---------- */
  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) {
      try { localStorage.setItem("zime-theme", theme); } catch (e) {}
    }
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", theme === "dark" ? "切换到浅色主题" : "切换到深色主题");
    }
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#151514" : "#F4F1EA");
    /* 真实截图随主题切换：浅色用素笺，深色用暖墨 */
    var shots = document.querySelectorAll("img[data-light][data-dark]");
    for (var i = 0; i < shots.length; i++) {
      var img = shots[i];
      var next = img.getAttribute(theme === "dark" ? "data-dark" : "data-light");
      if (next && img.getAttribute("src") !== next) img.setAttribute("src", next);
    }
  }

  applyTheme(currentTheme(), false);
  root.classList.add("theme-ready");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }

  /* 未手动选择过主题时，跟随系统切换 */
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystemTheme = function (e) {
      var stored = null;
      try { stored = localStorage.getItem("zime-theme"); } catch (err) {}
      if (stored !== "dark" && stored !== "light") applyTheme(e.matches ? "dark" : "light", false);
    };
    if (mq.addEventListener) mq.addEventListener("change", onSystemTheme);
    else if (mq.addListener) mq.addListener(onSystemTheme);
  }

  /* ---------- 顶栏滚动后的分隔线 ---------- */
  var head = document.getElementById("siteHead");
  function onScroll() {
    if (head) head.classList.toggle("is-scrolled", (window.scrollY || window.pageYOffset) > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 印章落定 ---------- */
  var art = document.querySelector(".hero-art");
  if (art) {
    if (reduceMotion) {
      art.classList.add("is-ready");
    } else {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { art.classList.add("is-ready"); });
      });
    }
  }

  /* ---------- 滚动入场 ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 复制 SHA-256 ---------- */
  var copyBtn = document.querySelector(".copy-btn");
  if (copyBtn) {
    var hashText = copyBtn.getAttribute("data-copy") || "";
    var copyLabel = copyBtn.querySelector("span");
    var copyTimer = null;

    var flashCopy = function (ok) {
      if (copyLabel) copyLabel.textContent = ok ? "已复制" : "复制失败";
      copyBtn.classList.toggle("is-done", ok);
      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(function () {
        if (copyLabel) copyLabel.textContent = "复制";
        copyBtn.classList.remove("is-done");
      }, 2000);
    };

    var legacyCopy = function (text) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        return ok;
      } catch (e) {
        return false;
      }
    };

    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hashText).then(
          function () { flashCopy(true); },
          function () { flashCopy(legacyCopy(hashText)); }
        );
      } else {
        flashCopy(legacyCopy(hashText));
      }
    });
  }
})();
