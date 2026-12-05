/* AxiomV shared runtime. No dependencies. All storage access is guarded. */
(function () {
  "use strict";
  var KEY = "axiomv-progress-v1";

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function write(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  var Ax = {
    chapters: function () {
      return window.AXIOMV_CHAPTERS || [];
    },
    chapter: function (id) {
      return this.chapters().filter(function (c) { return c.id === id; })[0] || null;
    },
    subjectName: function (s) {
      return s === "physics" ? "Physics" : s === "chemistry" ? "Chemistry" : "Mathematics";
    },
    progress: read,
    /* Toggle a topic key. Returns false when the browser refuses to store. */
    setDone: function (key, done) {
      var state = read();
      if (done) state[key] = true; else delete state[key];
      return write(state);
    },
    isDone: function (key) {
      return read()[key] === true;
    },
    /* Topic key is shared by every page that shows the same topic. */
    topicKey: function (chapterId, index) {
      return chapterId + "-" + index;
    },
    /* Count only keys that belong to a published chapter, so an old
       roadmap tick can never inflate the total past the real topic count. */
    totals: function () {
      var state = read(), chapters = this.chapters();
      var published = chapters.filter(function (c) { return c.status === "notes"; });
      var per = {};
      var done = 0, total = 0;
      published.forEach(function (c) {
        var n = (c.lessons || []).length;
        var d = 0;
        for (var i = 0; i < n; i++) if (state[c.id + "-" + i]) d++;
        per[c.id] = { done: d, total: n };
        done += d; total += n;
      });
      return { done: done, total: total, per: per, published: published.length, chapters: chapters.length };
    },
    escape: function (s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
      });
    },
    qs: function (name) {
      return new URLSearchParams(location.search).get(name);
    },
    /* Highlight the current section in a sidebar table of contents. */
    scrollspy: function (navSelector, itemSelector) {
      var nav = document.querySelector(navSelector);
      if (!nav || !("IntersectionObserver" in window)) return;
      var items = [].slice.call(nav.querySelectorAll(itemSelector));
      var map = {};
      items.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
      var seen = [];
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var id = en.target.id;
          if (!map[id]) return;
          if (en.isIntersecting) { if (seen.indexOf(id) < 0) seen.push(id); }
          else seen = seen.filter(function (x) { return x !== id; });
          items.forEach(function (a) { a.classList.remove("active"); a.removeAttribute("aria-current"); });
          var top = seen.filter(function (x) { return map[x]; })[0];
          if (top) { map[top].classList.add("active"); map[top].setAttribute("aria-current", "true"); }
        });
      }, { rootMargin: "-72px 0px -65% 0px", threshold: 0 });
      items.forEach(function (a) {
        var target = document.getElementById(a.getAttribute("href").slice(1));
        if (target) io.observe(target);
      });
    },
    /* Load a data file for one chapter; resolves null when not published. */
    loadScript: function (src) {
      return new Promise(function (resolve) {
        var s = document.createElement("script");
        s.src = src;
        s.onload = function () { resolve(true); };
        s.onerror = function () { resolve(false); };
        document.head.appendChild(s);
      });
    }
  };

  window.Ax = Ax;
})();
