(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu
  const toggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (toggle && mobileMenu) {
    toggle.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("open");
      mobileMenu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        mobileMenu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Toast helper
  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  // Copy HEX on swatch click
  document.querySelectorAll(".swatch").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const hex = btn.dataset.hex;
      try {
        await navigator.clipboard.writeText(hex);
        showToast(`Скопирован цвет ${hex}`);
      } catch {
        showToast(hex);
      }
    });
  });

  // Service chips
  const chips = document.querySelectorAll(".chip");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("active");
    });
  });

  // Pre-select service from card CTA
  document.querySelectorAll(".service-link[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      const target = link.dataset.service;
      chips.forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.value === target);
      });
    });
  });

  // Brief form -> compose mailto + Telegram summary
  const form = document.getElementById("brief-form");
  const statusEl = document.getElementById("form-status");
  if (form && statusEl) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const contact = form.contact.value.trim();
      const message = form.message.value.trim();
      const selected = Array.from(document.querySelectorAll(".chip.active"))
        .map((c) => c.dataset.value)
        .join(", ");

      if (!name || !contact) {
        statusEl.textContent = "Укажите имя и контакт для ответа.";
        return;
      }

      const subject = encodeURIComponent(`Заявка для «ветер»: ${selected || "проект"}`);
      const body = encodeURIComponent(
        `Имя: ${name}\nКонтакт: ${contact}\nУслуги: ${selected || "не выбрано"}\n\nЗадача:\n${message || "—"}`
      );
      statusEl.textContent = "Заявка готова — открываем почтовый клиент или скопируйте текст в Telegram @byveter.";
      window.location.href = `mailto:hello@byveter.ru?subject=${subject}&body=${body}`;
    });
  }
})();
