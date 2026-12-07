/* ==========================================================================
   Portfolio - Ревякин | Vanilla JavaScript (ES6)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initGlobalModal();
  initEducationModal();
  initResumeLightbox();
  initAchievementsFilter();
  initContactsForm();
});

/* 1. Mobile Navigation */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* 2. Global Modal / Lightbox */
let openModalFn = null;
let closeModalFn = null;

function initGlobalModal() {
  const modal = document.getElementById("globalModal");
  const body = document.getElementById("globalModalBody");
  if (!modal || !body) return;

  openModalFn = (html) => {
    body.innerHTML = html;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  closeModalFn = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    body.innerHTML = "";
    document.body.style.overflow = "";
  };

  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModalFn);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModalFn();
    }
  });
}

/* 3. Education page: Profession 14621 Modal */
function initEducationModal() {
  const btn = document.getElementById("openProfessionModal");
  if (!btn || !openModalFn) return;

  btn.addEventListener("click", () => {
    openModalFn(`
      <span class="doc-tag" style="margin-bottom:10px;">Профессия рабочего • ОКПДТР 14621</span>
      <h2 style="margin-bottom:12px; color:#0f172a;">14621 Монтажник санитарно-технических систем и оборудования</h2>
      <p style="margin-bottom:14px; color:#334155;">
        Рабочая профессия осваивается в рамках основной профессиональной образовательной программы «Профессионалитет» по специальности 08.02.13.
      </p>
      <h3 style="font-size:1rem; margin-bottom:8px; color:#0f172a;">Основные виды выполняемых работ:</h3>
      <ul class="clean-list" style="margin-bottom:18px; color:#334155;">
        <li>Комплектование, разметка и прокладка трубопроводов систем отопления, водоснабжения, канализации и газоснабжения.</li>
        <li>Установка и обвязка санитарно-технических приборов, запорно-регулирующей арматуры и узлов учёта.</li>
        <li>Сборка, крепление и герметизация узлов и агрегатов инженерных сетей.</li>
        <li>Гидравлические и пневматические испытания смонтированных систем и проверка герметичности соединений.</li>
        <li>Техническое обслуживание, диагностика неисправностей и текущий ремонт внутренних санитарно-технических систем.</li>
      </ul>
      <div class="btn-group">
        <a class="btn btn-primary" href="https://classinform.ru/profstandarty/16.089-montazhnik-sanitarno-tekhnicheskikh-sistem-i-oborudovaniia.html" target="_blank" rel="noopener noreferrer">
          Открыть Профстандарт 16.089
        </a>
      </div>
    `);
  });
}

/* 4. Resume page: Image zoom */
function initResumeLightbox() {
  const img = document.getElementById("resumeImagePreview");
  if (!img || !openModalFn) return;

  img.addEventListener("click", () => {
    openModalFn(`
      <h3 style="margin-bottom:12px; color:#0f172a;">Резюме — Данила Евгеньевич Ревякин</h3>
      <img src="${img.getAttribute("src")}" alt="Резюме" style="width:100%; border-radius:6px; border:1px solid #e2e8f0;">
    `);
  });
}

/* 5. Achievements page: Presentation category filter */
function initAchievementsFilter() {
  const container = document.getElementById("achievementsContainer");
  if (!container) return;

  const CATEGORIES = [
    { id: "contests", title: "Конкурсы" },
    { id: "olympiads", title: "Олимпиады" },
    { id: "conferences", title: "Конференции и выставки" },
    { id: "social", title: "Общественная деятельность" },
    { id: "sport", title: "Творчество и спорт" },
    { id: "other", title: "Разное" },
  ];

  let activeFilter = "all";
  const filterBtns = document.querySelectorAll(".filter-btn");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.category || "all";
      render();
    });
  });

  function render() {
    const visibleCategories = activeFilter === "all"
      ? CATEGORIES
      : CATEGORIES.filter((c) => c.id === activeFilter);

    container.innerHTML = visibleCategories.map((cat) => `
      <section class="ach-category-card">
        <div class="ach-category-head">
          <h3>${cat.title}</h3>
          <span class="count-pill">В процессе пополнения</span>
        </div>
        <div class="ach-empty">Раздел «${cat.title}» находится в процессе пополнения.</div>
      </section>
    `).join("");
  }

  render();
}

/* 6. Contacts Page Built-in Form (Practice 12) */
function initContactsForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("contactFeedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cfName").value.trim();
    const phone = document.getElementById("cfPhone").value.trim();
    const email = document.getElementById("cfEmail").value.trim();
    const message = document.getElementById("cfMessage").value.trim();

    if (!name || !email || !message) {
      feedback.className = "form-feedback error show";
      feedback.textContent = "Пожалуйста, заполните имя и фамилию, адрес электронной почты и текст сообщения.";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      feedback.className = "form-feedback error show";
      feedback.textContent = "Укажите корректный адрес электронной почты.";
      return;
    }

    const subject = encodeURIComponent(`Обратная связь с сайта Portfolio - Ревякин от ${name}`);
    const bodyText = encodeURIComponent(
      `Имя и фамилия: ${name}\nТелефон: ${phone || "не указан"}\nEmail: ${email}\n\nСообщение:\n${message}`
    );
    const mailtoUrl = `mailto:danilarevakin5@gmail.com?subject=${subject}&body=${bodyText}`;

    feedback.className = "form-feedback success show";
    feedback.innerHTML = `
      <strong>Спасибо, ${escapeHtml(name)}! Ваше обращение сформировано.</strong><br>
      <span style="display:block; margin:6px 0 10px;">Чтобы отправить письмо напрямую на почту danilarevakin5@gmail.com, нажмите кнопку ниже:</span>
      <a class="btn btn-sm btn-primary" href="${mailtoUrl}">Отправить через почтовый клиент</a>
    `;

    form.reset();
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
