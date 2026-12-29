/* Jennifer Perrault — Nahara Coaching
   Comportements de la LP : header sticky, reveal au scroll, year. */

(function () {
  'use strict';

  // Sticky header background on scroll
  var header = document.getElementById('siteHeader');
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 20) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Menu : panneau sur mobile, sous-menus sur ordinateur
  var nav = document.getElementById('siteNav');
  var toggle = document.getElementById('navToggle');
  if (nav && toggle && header) {
    var subs = nav.querySelectorAll('.nav-btn');
    var closeSubs = function (except) {
      subs.forEach(function (b) { if (b !== except) b.setAttribute('aria-expanded', 'false'); });
    };
    var setPanel = function (open) {
      nav.classList.toggle('open', open);
      header.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Fermer' : 'Menu';
    };
    toggle.addEventListener('click', function () { setPanel(!nav.classList.contains('open')); });
    subs.forEach(function (b) {
      b.addEventListener('click', function () {
        closeSubs(b);
        b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'));
      });
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { closeSubs(); setPanel(false); }
    });
    document.addEventListener('click', function (e) {
      if (!header.contains(e.target)) { closeSubs(); setPanel(false); }
      else if (!e.target.closest('.nav-group')) closeSubs();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var opened = nav.querySelector('.nav-btn[aria-expanded="true"]');
      if (opened) { closeSubs(); opened.focus(); }
      else if (nav.classList.contains('open')) { setPanel(false); toggle.focus(); }
    });
  }

  // Reveal on scroll
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
