/* ==========================================================
   Yusuf Nur Cahyo, Portfolio
   ========================================================== */

(function () {
    "use strict";

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- Foto profil: coba beberapa lokasi/nama file ---------- */
    var photo = document.querySelector(".photo-frame img[data-fallbacks]");

    if (photo) {
        var queue = photo.getAttribute("data-fallbacks").split(",");
        var tried = [photo.getAttribute("src")];

        var tryNext = function () {
            if (queue.length) {
                var next = queue.shift().trim();
                tried.push(next);
                photo.src = next;
            } else {
                console.warn("Foto profil tidak ditemukan. Sudah dicoba:\n" + tried.join("\n"));
                photo.remove();
            }
        };

        photo.addEventListener("error", tryNext);
        if (photo.complete && photo.naturalWidth === 0) tryNext();
    }

    /* ---------- Tahun di footer ---------- */
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Menu mobile ---------- */
    var toggle = document.getElementById("menu-toggle");
    var menu = document.getElementById("nav-menu");

    function setMenu(open) {
        if (!toggle || !menu) return;
        menu.classList.toggle("open", open);
        toggle.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    }

    if (toggle && menu) {
        toggle.addEventListener("click", function () {
            setMenu(!menu.classList.contains("open"));
        });

        menu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () { setMenu(false); });
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") setMenu(false);
        });

        document.addEventListener("click", function (e) {
            if (!menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 820) setMenu(false);
        });
    }

    /* ---------- Navbar, progress scroll, tombol ke atas ---------- */
    var header = document.getElementById("header");
    var progress = document.getElementById("progress");
    var toTop = document.getElementById("to-top");
    var ticking = false;

    function onScroll() {
        var y = window.scrollY || document.documentElement.scrollTop;
        var max = document.documentElement.scrollHeight - window.innerHeight;

        if (header) header.classList.toggle("scrolled", y > 8);
        if (progress && max > 0) progress.style.transform = "scaleX(" + Math.min(y / max, 1) + ")";
        if (toTop) toTop.classList.toggle("show", y > 600);
        ticking = false;
    }

    window.addEventListener("scroll", function () {
        if (!ticking) {
            window.requestAnimationFrame(onScroll);
            ticking = true;
        }
    }, { passive: true });
    onScroll();

    if (toTop) {
        toTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        });
    }

    /* ---------- Menu aktif sesuai section ---------- */
    var navLinks = document.querySelectorAll(".nav-link");
    var sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window && sections.length) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var id = entry.target.getAttribute("id");
                navLinks.forEach(function (link) {
                    link.classList.toggle("active", link.getAttribute("href") === "#" + id);
                });
            });
        }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

        sections.forEach(function (section) { spy.observe(section); });
    }

    /* ---------- Efek mengetik ---------- */
    var typingEl = document.querySelector(".typing-text");
    var phrases = ["Pelajar PPLG", "Game Developer", "Web Developer"];

    if (typingEl) {
        if (reduceMotion) {
            typingEl.textContent = phrases[0];
        } else {
            var phraseIndex = 0;
            var charIndex = 0;
            var deleting = false;

            var tick = function () {
                var current = phrases[phraseIndex];
                charIndex += deleting ? -1 : 1;
                typingEl.textContent = current.substring(0, charIndex);

                var delay = deleting ? 40 : 85;

                if (!deleting && charIndex === current.length) {
                    deleting = true;
                    delay = 1800;
                } else if (deleting && charIndex === 0) {
                    deleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    delay = 400;
                }
                setTimeout(tick, delay);
            };
            setTimeout(tick, 900);
        }
    }

    /* ---------- Stagger otomatis untuk grid ---------- */
    document.querySelectorAll("[data-stagger]").forEach(function (group) {
        group.querySelectorAll(".reveal").forEach(function (el, i) {
            el.style.setProperty("--i", i);
        });
    });

    /* ---------- Reveal saat scroll ---------- */
    var revealEls = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && !reduceMotion) {
        var reveal = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        revealEls.forEach(function (el) { reveal.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
})();
