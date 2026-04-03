/* Footer scripts extracted from index1.html. */

(function () {
  if (!window.UnicornStudio) {
    window.UnicornStudio = { isInitialized: false };

    const script = document.createElement("script");
    script.src =
      "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js";
    script.onload = function () {
      if (!window.UnicornStudio.isInitialized) {
        UnicornStudio.init();
        window.UnicornStudio.isInitialized = true;
      }
    };

    (document.head || document.body).appendChild(script);
  }
})();

(function () {
  const fallbacks = [
    "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg",
    "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg",
    "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg",
    "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5bab247f-35d9-400d-a82b-fd87cfe913d2_1600w.webp",
    "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/30104e3c-5eea-4b93-93e9-5313698a7156_1600w.webp"
  ];
  const handledSources = new Set();

  function hashSource(source) {
    let hash = 0;
    for (let index = 0; index < source.length; index += 1) {
      hash = (hash << 5) - hash + source.charCodeAt(index);
      hash |= 0;
    }
    return fallbacks[Math.abs(hash) % fallbacks.length];
  }

  function replaceBrokenImage(image) {
    const source = image.src;

    if (source && !handledSources.has(source)) {
      handledSources.add(source);
      image.src = hashSource(source);
    }
  }

  window.addEventListener(
    "error",
    (event) => {
      const target = event.target;
      if (target && target.tagName === "IMG") {
        replaceBrokenImage(target);
      }
    },
    true
  );

  function checkExistingImages() {
    document.querySelectorAll("img").forEach((image) => {
      if (image.complete && !image.naturalWidth && image.src) {
        replaceBrokenImage(image);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", checkExistingImages);
  } else {
    checkExistingImages();
  }
})();

(function () {
  function syncFabianoSectionHeight() {
    const leftCard = document.querySelector("[data-fabiano-card]");
    const rightColumn = document.querySelector("[data-fabiano-right]");

    if (!leftCard || !rightColumn) {
      return;
    }

    if (window.innerWidth < 1024) {
      rightColumn.style.height = "";
      return;
    }

    rightColumn.style.height = `${Math.ceil(leftCard.getBoundingClientRect().height)}px`;
  }

  function initServiceCarousels() {
    document.querySelectorAll("[data-service-carousel]").forEach((carousel) => {
      if (carousel.dataset.ready === "true") {
        return;
      }

      carousel.dataset.ready = "true";

      const track = carousel.querySelector("[data-service-track]");
      const slides = Array.from(carousel.querySelectorAll("[data-service-slide]"));
      const prevButton = carousel.querySelector("[data-service-prev]");
      const nextButton = carousel.querySelector("[data-service-next]");
      const counter = carousel.querySelector("[data-service-counter]");
      const dots = Array.from(carousel.querySelectorAll("[data-service-dot]"));
      const dotsWrap = carousel.querySelector("[data-service-dots]");
      const nav = carousel.querySelector("[data-service-nav]");
      let currentIndex = 0;

      function syncFixedHeight() {
        const tallestSlide = slides.reduce((maxHeight, slide) => {
          const panel = slide.firstElementChild;
          const slideHeight = panel ? panel.offsetHeight : 0;
          return Math.max(maxHeight, slideHeight);
        }, 0);
        const controlsHeight = Math.max(
          nav ? nav.offsetHeight : 0,
          dotsWrap ? dotsWrap.offsetHeight : 0
        );
        const reserve = controlsHeight + 28;

        carousel.style.height = `${tallestSlide + reserve}px`;
      }

      function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        if (counter) {
          counter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(
            slides.length
          ).padStart(2, "0")}`;
        }

        dots.forEach((dot, index) => {
          dot.classList.toggle("is-active", index === currentIndex);
        });

      }

      if (prevButton) {
        prevButton.addEventListener("click", () => {
          currentIndex = (currentIndex - 1 + slides.length) % slides.length;
          updateCarousel();
        });
      }

      if (nextButton) {
        nextButton.addEventListener("click", () => {
          currentIndex = (currentIndex + 1) % slides.length;
          updateCarousel();
        });
      }

      dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
          currentIndex = index;
          updateCarousel();
        });
      });

      window.addEventListener("resize", syncFixedHeight);
      requestAnimationFrame(syncFixedHeight);
      updateCarousel();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initServiceCarousels();
      syncFabianoSectionHeight();
    });
  } else {
    initServiceCarousels();
    syncFabianoSectionHeight();
  }

  window.addEventListener("resize", syncFabianoSectionHeight);
  window.addEventListener("load", syncFabianoSectionHeight);
})();

(function () {
  function normalizeDigits(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function compactText(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }

  function formatPhone(value) {
    const digits = normalizeDigits(value).slice(0, 11);

    if (digits.length <= 2) {
      return digits;
    }

    if (digits.length <= 7) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    }

    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }

    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }

  function initContactModal() {
    const modal = document.querySelector("[data-contact-modal]");
    const form = document.querySelector("[data-contact-form]");
    const context = document.querySelector("[data-contact-context]");
    const triggers = Array.from(document.querySelectorAll("[data-contact-trigger]"));
    const closeButtons = Array.from(document.querySelectorAll("[data-contact-close]"));

    if (!modal || !form || !triggers.length) {
      return;
    }

    const interestField = form.elements.interesse;
    const originField = form.elements.origem;
    const phoneField = form.elements.telefone;
    const nameField = form.elements.nome;
    let lastActiveElement = null;

    function getWhatsappNumber() {
      return normalizeDigits(document.body.dataset.whatsappNumber || "");
    }

    function updateContextLabel(value) {
      if (!context) {
        return;
      }

      context.textContent = `Interesse selecionado: ${value || "Agendar consultoria"}`;
    }

    function openModal(trigger) {
      const selectedInterest = compactText(trigger?.dataset.contactInterest) || "Agendar consultoria";
      const selectedOrigin = compactText(trigger?.dataset.contactOrigin) || "Site";

      lastActiveElement = trigger || document.activeElement;
      modal.hidden = false;
      document.body.classList.add("contact-modal-open");

      if (interestField) {
        interestField.value = Array.from(interestField.options).some(
          (option) => option.value === selectedInterest
        )
          ? selectedInterest
          : "Outro";
      }

      if (originField) {
        originField.value = selectedOrigin;
      }

      updateContextLabel(selectedInterest);

      requestAnimationFrame(() => {
        if (nameField) {
          nameField.focus();
        }
      });
    }

    function closeModal() {
      if (modal.hidden) {
        return;
      }

      modal.hidden = true;
      document.body.classList.remove("contact-modal-open");

      if (lastActiveElement && typeof lastActiveElement.focus === "function") {
        lastActiveElement.focus();
      }
    }

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        openModal(trigger);
      });
    });

    closeButtons.forEach((button) => {
      button.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });

    if (phoneField) {
      phoneField.addEventListener("input", () => {
        phoneField.value = formatPhone(phoneField.value);
      });
    }

    if (interestField) {
      interestField.addEventListener("change", () => {
        updateContextLabel(interestField.value);
      });
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const whatsappNumber = getWhatsappNumber();

      if (whatsappNumber.length < 12) {
        window.alert(
          "Defina o número do WhatsApp do Fabiano no atributo data-whatsapp-number da tag body."
        );
        return;
      }

      const formData = new FormData(form);
      const nome = compactText(formData.get("nome"));
      const empresa = compactText(formData.get("empresa"));
      const telefone = compactText(formData.get("telefone"));
      const email = compactText(formData.get("email"));
      const interesse = compactText(formData.get("interesse"));
      const mensagem = compactText(formData.get("mensagem"));
      const origem = compactText(formData.get("origem"));

      const lines = [
        "Olá, Fabiano! Gostaria de falar sobre a consultoria.",
        "",
        `Nome: ${nome}`,
        empresa ? `Empresa: ${empresa}` : "",
        `WhatsApp: ${telefone}`,
        email ? `E-mail: ${email}` : "",
        `Interesse: ${interesse}`,
        mensagem ? `Resumo: ${mensagem}` : "",
        `Origem do contato: ${origem}`
      ].filter(Boolean);

      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        lines.join("\n")
      )}`;

      window.location.assign(whatsappUrl);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initContactModal);
  } else {
    initContactModal();
  }
})();
