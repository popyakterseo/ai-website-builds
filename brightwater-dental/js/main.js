(function () {
  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector("nav.main");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Highlight today's opening hours
  var day = new Date().getDay();
  document.querySelectorAll(".hours tr[data-day]").forEach(function (tr) {
    if (tr.getAttribute("data-day").split(",").indexOf(String(day)) > -1) tr.classList.add("today");
  });

  // Reveal on scroll
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }

  // Pre-select a service from ?service= on the contact page
  var params = new URLSearchParams(location.search);
  var svc = params.get("service");
  var sel = document.getElementById("reason");
  if (svc && sel) {
    for (var i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === svc) { sel.selectedIndex = i; break; }
    }
  }

  // Booking form (demo: validates, then shows a thank-you message)
  var form = document.getElementById("bookForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (el) {
        var bad = el.type === "radio" ? !form.querySelector('input[name="' + el.name + '"]:checked') : !el.value.trim();
        if (el.type === "email" && el.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value)) bad = true;
        if (el.type !== "radio") el.style.borderColor = bad ? "#b42318" : "";
        if (bad) ok = false;
      });
      document.getElementById("formErr").style.display = ok ? "none" : "block";
      if (!ok) return;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "generate_lead", form: "booking", service: sel ? sel.value : "" });
      form.style.display = "none";
      document.getElementById("formOk").style.display = "block";
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
