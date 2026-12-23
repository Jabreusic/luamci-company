(function () {
  var config = window.LUAMCI_CONFIG || {};
  var menuButton = document.querySelector(".menu-button");
  var nav = document.querySelector(".main-nav");
  var year = document.getElementById("year");
  var contactDetails = document.getElementById("contact-details");
  var form = document.getElementById("quote-form");
  var formNote = document.getElementById("form-note");

  if (year) year.textContent = new Date().getFullYear();

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  function addContact(label, value, href) {
    if (!value || !href || !contactDetails) return false;
    var existing = contactDetails.querySelectorAll("a");
    for (var i = 0; i < existing.length; i++) {
      if (existing[i].href === href || existing[i].getAttribute("href") === href) return true;
    }
    var link = document.createElement("a");
    link.href = href;
    link.textContent = label + ": " + value;
    if (href.indexOf("http") === 0) {
      link.target = "_blank";
      link.rel = "noopener";
    }
    contactDetails.appendChild(link);
    return true;
  }

  if (contactDetails) {
    var hasContact = false;
    hasContact = addContact("Teléfono", config.phoneDisplay, config.phoneHref) || hasContact;
    hasContact = addContact(
      "WhatsApp",
      config.whatsapp ? "+" + config.whatsapp : "",
      config.whatsapp ? "https://wa.me/" + config.whatsapp : ""
    ) || hasContact;
    hasContact = addContact(
      "Correo",
      config.email,
      config.email ? "mailto:" + config.email : ""
    ) || hasContact;

    if (hasContact) {
      var pending = contactDetails.querySelector(".pending-contact");
      if (pending) pending.remove();
    }
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var message = [
        "Hola, Luamci Company. Quiero solicitar una cotización.",
        "",
        "Nombre: " + data.get("nombre"),
        "Contacto: " + data.get("contacto"),
        "Tipo de trabajo: " + data.get("servicio"),
        "Ubicación: " + data.get("ubicacion"),
        "Descripción: " + data.get("descripcion")
      ].join("\n");

      if (config.whatsapp) {
        window.open(
          "https://wa.me/" + config.whatsapp + "?text=" + encodeURIComponent(message),
          "_blank",
          "noopener"
        );
        formNote.textContent = "Se abrió WhatsApp con tu solicitud lista para enviar.";
        formNote.classList.remove("error");
        return;
      }

      if (config.email) {
        window.location.href =
          "mailto:" + config.email +
          "?subject=" + encodeURIComponent("Solicitud de cotización") +
          "&body=" + encodeURIComponent(message);
        formNote.textContent = "Se abrió tu correo con la solicitud lista para enviar.";
        formNote.classList.remove("error");
        return;
      }

      formNote.textContent =
        "La solicitud está preparada, pero todavía falta confirmar el WhatsApp o correo oficial de Luamci en config.js.";
      formNote.classList.add("error");
    });
  }
})();

// Animación al hacer scroll + contadores
(function () {
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (!target || target > 500) return; // años no se animan
    var started = false;
    function run() {
      if (started) return; started = true;
      var t0 = null;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / 1200, 1);
        el.textContent = Math.round(target * p);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if ("IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { run(); io2.disconnect(); }
      }, { threshold: 0.4 });
      io2.observe(el);
    } else { el.textContent = target; }
  });
})();

// Reproductor de videos de proyectos (Instagram oficial)
(function () {
  var frame = document.getElementById("videoFrame");
  if (!frame) return;
  var items = document.querySelectorAll(".video-item");
  items.forEach(function (item) {
    item.addEventListener("click", function () {
      items.forEach(function (i) { i.classList.remove("active"); });
      item.classList.add("active");
      frame.src = "https://www.instagram.com/reel/" + item.getAttribute("data-video") + "/embed/";
      frame.title = "Video: " + item.getAttribute("data-title");
    });
  });
})();

// Encabezado con sombra, enlace activo del menú y botón volver arriba
(function () {
  var header = document.querySelector(".site-header");
  var toTop = document.getElementById("toTop");
  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (toTop) toTop.classList.toggle("show", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  var links = document.querySelectorAll('.main-nav a[href^="#"]');
  var map = {};
  links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          links.forEach(function (a) { a.classList.remove("active"); });
          map[e.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-38% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }
})();
