/* 拾简 · 站点交互脚本 */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- 主题切换 ---------- */
  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* 忽略存储不可用的情况 */
      }
      toggle.setAttribute(
        "aria-label",
        next === "dark" ? "切换到浅色主题" : "切换到深色主题"
      );
    });
  }

  /* ---------- 页脚年份 ---------- */
  var year = new Date().getFullYear();
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(year);
  });

  /* ---------- 文章阅读进度 ---------- */
  var progress = document.querySelector(".reading-progress");
  var article = document.querySelector("[data-article]");
  if (progress && article) {
    var updateProgress = function () {
      var rect = article.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var scrolled = -rect.top;
      var ratio = total > 0 ? Math.min(1, Math.max(0, scrolled / total)) : 1;
      progress.style.width = (ratio * 100).toFixed(2) + "%";
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
  }

  /* ---------- 归档标签筛选 ---------- */
  var filterButtons = Array.prototype.slice.call(
    document.querySelectorAll(".filter-btn")
  );
  var archiveItems = Array.prototype.slice.call(
    document.querySelectorAll(".archive-item")
  );
  if (filterButtons.length && archiveItems.length) {
    var count = document.querySelector(".archive-count");
    var empty = document.querySelector(".archive-empty");

    var applyFilter = function (tag) {
      var visible = 0;
      archiveItems.forEach(function (item) {
        var tags = (item.dataset.tags || "").split(/\s+/);
        var show = tag === "全部" || tags.indexOf(tag) !== -1;
        item.hidden = !show;
        if (show) visible += 1;
      });
      filterButtons.forEach(function (btn) {
        btn.classList.toggle("is-active", btn.dataset.filter === tag);
        btn.setAttribute("aria-pressed", btn.dataset.filter === tag ? "true" : "false");
      });
      if (count) {
        count.textContent = "共 " + visible + " 篇文章";
      }
      if (empty) {
        empty.hidden = visible !== 0;
      }
    };

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyFilter(btn.dataset.filter || "全部");
      });
    });
  }

  /* ---------- 代码块复制 ---------- */
  document.querySelectorAll(".post-body pre").forEach(function (pre) {
    var code = pre.querySelector("code");
    if (!code) return;

    var button = document.createElement("button");
    button.type = "button";
    button.className = "copy-btn";
    button.textContent = "复制";

    button.addEventListener("click", function () {
      var text = code.innerText;
      var done = function () {
        button.textContent = "已复制";
        window.setTimeout(function () {
          button.textContent = "复制";
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          button.textContent = "复制失败";
        });
      } else {
        var area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();
        try {
          document.execCommand("copy");
          done();
        } catch (e) {
          button.textContent = "复制失败";
        }
        document.body.removeChild(area);
      }
    });

    pre.appendChild(button);
  });

  /* ---------- 骨架过渡：关于页、文章页返回顶部（仅带 hash 时） ---------- */
  if (window.location.hash === "#top") {
    window.scrollTo(0, 0);
  }
})();
