(function () {
  var config = window.LUAMCI_CONFIG || {};
  var year = document.getElementById("year");
  var contactDetails = document.getElementById("contact-details");
  var form = document.getElementById("quote-form");
  var formNote = document.getElementById("form-note");

  if (year) year.textContent = new Date().getFullYear();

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

// Páginas compactas por sección. La web sigue funcionando como una página
// continua cuando JavaScript no está disponible: no ocultamos contenido en HTML.
(function () {
  var sections = Array.from(document.querySelectorAll("main [data-view]"));
  var links = Array.from(document.querySelectorAll(".main-nav [data-nav]"));
  var companyLinks = Array.from(document.querySelectorAll(".company-nav a"));
  var routes = new Set(sections.map(function (section) { return section.dataset.view; }));
  var companyRoutes = new Set(["nosotros", "proceso", "preguntas"]);
  var current = "";
  function route(move) {
    var requested = window.location.hash.slice(1).toLowerCase();
    var view = requested === "portada" || requested === "clientes" ? "inicio" : requested;
    if (!routes.has(view)) view = "inicio";
    // Keep the skip link working: it should not change the page.
    if (requested === "contenido" && current) return;
    sections.forEach(function(section){section.hidden = section.dataset.view !== view;});
    links.forEach(function(link){
      var selected = link.dataset.nav === (companyRoutes.has(view) ? "empresa" : view);
      link.classList.toggle("active", selected);
      if(selected) link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    });
    companyLinks.forEach(function(link){
      if(link.getAttribute("href") === "#" + view) link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    });
    if(current === "videos" && view !== "videos"){
      var frame = document.getElementById("videoFrame");
      var poster = document.getElementById("videoStart");
      if(frame){frame.removeAttribute("src");frame.hidden=true;}
      if(poster)poster.hidden=false;
      document.getElementById("video-stage").classList.remove("is-loaded");
    }
    current=view;
    if(move){
      window.scrollTo({top:0,behavior:"instant"});
      var target = sections.find(function(s){return s.dataset.view === view;});
      if(target){
        var heading=target.querySelector("h1,h2");
        if(heading){heading.setAttribute("tabindex","-1");heading.focus({preventScroll:true});}
      }
    }
  }
  route(false);
  window.addEventListener("hashchange",function(){route(true)});
  document.addEventListener("click",function(event){
    var link=event.target.closest('a[href^="#"]');
    if(!link)return;
    var hash=link.getAttribute("href");
    if(hash===window.location.hash && hash!=="#contenido"){
      event.preventDefault();route(true);
    }
  });
})();

// Ocho proyectos, en dos vistas; no se elimina ninguna obra.
(function(){
  var grid=document.getElementById("projects-grid");
  var controls=document.querySelectorAll("[data-project-filter]");
  var cards=document.querySelectorAll("[data-project-kind]");
  if(!grid||!controls.length)return;
  function setFilter(kind){
    controls.forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.projectFilter===kind));});
    cards.forEach(function(card){card.hidden=card.dataset.projectKind!==kind;});
    grid.classList.toggle("gallery",kind==="galeria");
  }
  controls.forEach(function(b){b.addEventListener("click",function(){setFilter(b.dataset.projectFilter);});});
  setFilter("contratos");
})();

// Reproductor de Instagram cargado bajo demanda; enlace oficial de respaldo.
(function(){
  var frame=document.getElementById("videoFrame");
  var poster=document.getElementById("videoStart");
  var stage=document.getElementById("video-stage");
  var external=document.getElementById("videoExternal");
  var items=Array.from(document.querySelectorAll(".video-item"));
  if(!frame||!poster||!items.length)return;
  var chosen=items[0];
  function choose(item,play){
    chosen=item;
    items.forEach(function(i){var selected=i===item;i.classList.toggle("active",selected);i.setAttribute("aria-pressed",String(selected));});
    var id=item.dataset.video,title=item.dataset.title;
    var images={C5tDKpFOacg:"assets/biblioparque.jpg"};
    // Use the verified image only for the matching reel. A neutral placeholder
    // for other reels avoids attributing an unrelated project photograph.
    var image=poster.querySelector("img");
    if(images[id]){image.src=images[id];image.hidden=false;}
    else {image.hidden=true;image.removeAttribute("src");}
    poster.querySelector(".poster-title").textContent=title;
    poster.setAttribute("aria-label","Reproducir "+title);
    external.href="https://www.instagram.com/reel/"+id+"/";
    if(play){poster.hidden=true;frame.hidden=false;stage.classList.add("is-loaded");frame.src="https://www.instagram.com/reel/"+id+"/embed/";frame.title="Video: "+title;}
  }
  items.forEach(function(item){item.addEventListener("click",function(){choose(item,true);});});
  poster.addEventListener("click",function(){choose(chosen,true);});
  choose(items[0],false);
})();

// Volver arriba cuando hay contenido por recorrer.
(function(){
  var header=document.querySelector(".site-header"),toTop=document.getElementById("toTop");
  function scroll(){var y=window.scrollY||0;if(header)header.classList.toggle("scrolled",y>8);if(toTop)toTop.classList.toggle("show",y>500);}
  window.addEventListener("scroll",scroll,{passive:true});scroll();
  if(toTop)toTop.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
})();
