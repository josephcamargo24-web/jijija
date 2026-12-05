document.addEventListener("DOMContentLoaded", () => {
  // Cierra el menú móvil al seleccionar un enlace.
  const navMenu = document.getElementById("mainNav");
  if (navMenu && window.bootstrap) {
    navMenu.querySelectorAll("a.nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 992) {
          const collapse = bootstrap.Collapse.getOrCreateInstance(navMenu, { toggle: false });
          collapse.hide();
        }
      });
    });
  }

  // Galería: abrir y cerrar fotografía ampliada.
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");

  if (lightbox && lightboxImage) {
    document.querySelectorAll("[data-lightbox]").forEach((button) => {
      button.addEventListener("click", () => {
        lightboxImage.src = button.dataset.lightbox;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      lightboxImage.src = "";
      document.body.style.overflow = "";
    };

    lightboxClose?.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
    });
  }

  // Sorpresa: revelar el mensaje final.
  const revealButton = document.getElementById("revealBtn");
  const finalMessage = document.getElementById("finalMessage");

  if (revealButton && finalMessage) {
    revealButton.addEventListener("click", () => {
      const willOpen = finalMessage.hidden;
      finalMessage.hidden = !willOpen;
      revealButton.setAttribute("aria-expanded", String(willOpen));
      revealButton.textContent = willOpen ? "Cerrar mi mensaje" : "Abrir mi mensaje";
    });
  }
});
