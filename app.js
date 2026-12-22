(function () {
  "use strict";

  var header = document.getElementById("header");
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");

  function onScroll() {
    if (window.scrollY > 12) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        burger.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Появление блоков
  var reveal = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveal.forEach(function (el, i) {
      el.style.transitionDelay = (i % 6) * 60 + "ms";
      io.observe(el);
    });
  } else {
    reveal.forEach(function (el) { el.classList.add("in"); });
  }

  // Видео
  var video = document.getElementById("trailerVideo");
  var play = document.getElementById("videoPlay");
  if (video && play) {
    play.addEventListener("click", function () {
      video.play();
    });
    video.addEventListener("play", function () { play.classList.add("hidden"); });
    video.addEventListener("pause", function () { play.classList.remove("hidden"); });
    video.addEventListener("ended", function () { play.classList.remove("hidden"); });
  }

  // Лайтбокс
  var shots = Array.prototype.slice.call(document.querySelectorAll(".shot"));
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var closeBtn = document.getElementById("lightboxClose");
  var prevBtn = document.getElementById("lightboxPrev");
  var nextBtn = document.getElementById("lightboxNext");
  var current = 0;

  function openAt(index) {
    if (!shots.length) return;
    current = (index + shots.length) % shots.length;
    lightboxImg.src = shots[current].getAttribute("data-full");
    lightboxImg.alt = shots[current].querySelector("img").alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeBox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  shots.forEach(function (shot, i) {
    shot.addEventListener("click", function () { openAt(i); });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeBox);
  if (prevBtn) prevBtn.addEventListener("click", function (e) { e.stopPropagation(); openAt(current - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function (e) { e.stopPropagation(); openAt(current + 1); });
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeBox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeBox();
    else if (e.key === "ArrowLeft") openAt(current - 1);
    else if (e.key === "ArrowRight") openAt(current + 1);
  });

  // Размер архива, если браузер может его узнать
  var dlSize = document.getElementById("dlSize");
  if (dlSize && window.fetch) {
    fetch("download/NeonRange3D_Beta_Windows.zip", { method: "HEAD" })
      .then(function (r) {
        var len = r.headers.get("content-length");
        var mb = len ? Math.round(Number(len) / (1024 * 1024)) : 0;
        if (mb >= 1) dlSize.textContent = "~" + mb + " МБ";
      })
      .catch(function () {});
  }
})();
