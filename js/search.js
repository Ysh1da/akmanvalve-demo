/* Site search: index + header UI */
(function () {
  const INDEX = [
    { url: "index.html", title: { ru: "Главная", en: "Home" }, type: { ru: "Страница", en: "Page" }, keys: "акман akman home" },
    { url: "company.html", title: { ru: "О компании", en: "About the company" }, type: { ru: "Страница", en: "Page" }, keys: "компания about" },
    { url: "products.html", title: { ru: "Продукция", en: "Products" }, type: { ru: "Каталог", en: "Catalog" }, keys: "продукты products каталог" },
    { url: "documents.html", title: { ru: "Документы", en: "Documents" }, type: { ru: "Документы", en: "Documents" }, keys: "декларации сертификаты тип си" },
    { url: "contacts.html", title: { ru: "Контакты", en: "Contacts" }, type: { ru: "Страница", en: "Page" }, keys: "ткп контакты mail" },
    { url: "inquiry.html", title: { ru: "Запрос предложения", en: "Request a quotation" }, type: { ru: "Страница", en: "Page" }, keys: "ткп заявка опросный лист ол inquiry" },
    { url: "catalog.html", title: { ru: "Каталог", en: "Catalog" }, type: { ru: "Каталог", en: "Catalog" }, keys: "каталог разделы" },
    { url: "privacy.html", title: { ru: "Политика конфиденциальности", en: "Privacy policy" }, type: { ru: "Страница", en: "Page" }, keys: "персональные данные конфиденциальность" },
    { url: "terms.html", title: { ru: "Условия использования", en: "Terms of use" }, type: { ru: "Страница", en: "Page" }, keys: "условия сайт документы" },
    { url: "products/instruments.html", title: { ru: "Средства измерений", en: "Measuring instruments" }, type: { ru: "Продукты", en: "Products" }, keys: "расходомеры ротаметры уровнемеры flowmeters" },
    { url: "products/flowmeters.html", title: { ru: "Расходомеры", en: "Flowmeters" }, type: { ru: "Продукты", en: "Products" }, keys: "flowmeter расход" },
    { url: "products/vortex-flowmeters.html", title: { ru: "Вихревые расходомеры", en: "Vortex flowmeters" }, type: { ru: "Продукты", en: "Products" }, keys: "flstv vortex вихревые" },
    { url: "products/flstv-fk60.html", title: { ru: "FLSTV FK60", en: "FLSTV FK60" }, type: { ru: "Продукты", en: "Products" }, keys: "вихревой fk60 bluetooth" },
    { url: "products/flstv-fk60b.html", title: { ru: "FLSTV FK60 Bluetooth", en: "FLSTV FK60 Bluetooth" }, type: { ru: "Продукты", en: "Products" }, keys: "fk60b bluetooth" },
    { url: "products/flstv-fk62.html", title: { ru: "FLSTV FK62", en: "FLSTV FK62" }, type: { ru: "Продукты", en: "Products" }, keys: "fk62" },
    { url: "products/rotameters.html", title: { ru: "Ротаметры", en: "Rotameters" }, type: { ru: "Продукты", en: "Products" }, keys: "ротаметр rotameter" },
    { url: "products/level-gauges.html", title: { ru: "Уровнемеры", en: "Level gauges" }, type: { ru: "Продукты", en: "Products" }, keys: "уровень level radar радар микроволновые fmcw" },
    { url: "products/radar-level-gauges.html", title: { ru: "Радарные уровнемеры", en: "Radar level gauges" }, type: { ru: "Продукты", en: "Products" }, keys: "радар fmcw частотной модуляцией" },
    { url: "products/microwave-level-gauges.html", title: { ru: "Микроволновые уровнемеры", en: "Microwave level gauges" }, type: { ru: "Продукты", en: "Products" }, keys: "микроволновые высокочастотные" },
    { url: "products/valves.html", title: { ru: "Запорно-регулирующая арматура", en: "Shut-off and control valves" }, type: { ru: "Продукты", en: "Products" }, keys: "арматура valves запорно-регулирующая запорная регулирующая" },
    { url: "products/control-valves.html", title: { ru: "Клапаны регулирующие", en: "Control valves" }, type: { ru: "Продукты", en: "Products" }, keys: "sv100 sv200 sv300 control" },
    { url: "products/cv-2way.html", title: { ru: "Клапаны регулирующие 2-х ходовые", en: "Two-way control valves" }, type: { ru: "Продукты", en: "Products" }, keys: "2-way двухходовые" },
    { url: "products/cv-3way.html", title: { ru: "Клапаны регулирующие 3-х ходовые", en: "Three-way control valves" }, type: { ru: "Продукты", en: "Products" }, keys: "3-way трехходовые" },
    { url: "products/cv-angle.html", title: { ru: "Клапаны регулирующие угловые", en: "Angle control valves" }, type: { ru: "Продукты", en: "Products" }, keys: "angle угловые" },
    { url: "products/globe-valves.html", title: { ru: "Клапаны (вентили)", en: "Globe valves" }, type: { ru: "Продукты", en: "Products" }, keys: "globe вентиль" },
    { url: "products/pressure-regulators.html", title: { ru: "Регуляторы давления", en: "Pressure regulators" }, type: { ru: "Продукты", en: "Products" }, keys: "pressure regulator" },
    { url: "products/ball-valves.html", title: { ru: "Краны шаровые", en: "Ball valves" }, type: { ru: "Продукты", en: "Products" }, keys: "ball шар" },
    { url: "products/butterfly-valves.html", title: { ru: "Затворы дисковые", en: "Butterfly valves" }, type: { ru: "Продукты", en: "Products" }, keys: "butterfly диск" },
    { url: "products/gate-valves.html", title: { ru: "Задвижки", en: "Gate valves" }, type: { ru: "Продукты", en: "Products" }, keys: "gate задвижка" },
    { url: "products/check-valves.html", title: { ru: "Клапаны обратные", en: "Check valves" }, type: { ru: "Продукты", en: "Products" }, keys: "check обратный" },
    { url: "products/safety-valves.html", title: { ru: "Клапаны предохранительные", en: "Safety valves" }, type: { ru: "Продукты", en: "Products" }, keys: "предохранительные safety клапан" },
    { url: "products/steam-traps.html", title: { ru: "Конденсатоотводчики", en: "Steam traps" }, type: { ru: "Продукты", en: "Products" }, keys: "конденсатоотводчик trap" },
    { url: "products/spectacle-blinds.html", title: { ru: "Заглушки поворотные", en: "Spectacle blinds" }, type: { ru: "Продукты", en: "Products" }, keys: "заглушки поворотные blinds" },
    { url: "products/strainers.html", title: { ru: "Фильтры", en: "Filters" }, type: { ru: "Продукты", en: "Products" }, keys: "фильтр strainer сетчатый" },
    { url: "products/internals.html", title: { ru: "ВКУ", en: "Tower internals" }, type: { ru: "Продукты", en: "Products" }, keys: "вку internals насадки" },
    { url: "products/tower-packings.html", title: { ru: "Насадки башенные", en: "Tower packings" }, type: { ru: "Продукты", en: "Products" }, keys: "packing насадка" },
    { url: "products/random-packings.html", title: { ru: "Насадки нерегулярные", en: "Random packings" }, type: { ru: "Продукты", en: "Products" }, keys: "хаотичные насыпные random нерегулярные" },
    { url: "products/structured-packings.html", title: { ru: "Насадки регулярные", en: "Structured packings" }, type: { ru: "Продукты", en: "Products" }, keys: "structured регулярные" },
    { url: "products/packings-gen1.html", title: { ru: "Насадки нерегулярные 1-го поколения", en: "1st-generation random packings" }, type: { ru: "Продукты", en: "Products" }, keys: "gen1" },
    { url: "products/packings-gen2.html", title: { ru: "Насадки нерегулярные 2-го поколения", en: "2nd-generation random packings" }, type: { ru: "Продукты", en: "Products" }, keys: "gen2" },
    { url: "products/packings-gen3.html", title: { ru: "Насадки нерегулярные 3-го поколения", en: "3rd-generation random packings" }, type: { ru: "Продукты", en: "Products" }, keys: "gen3" },
    { url: "products/column-trays.html", title: { ru: "Тарелки ректификационной колонны", en: "Distillation column trays" }, type: { ru: "Продукты", en: "Products" }, keys: "trays тарелки" },
    { url: "products/standard-trays.html", title: { ru: "Тарелки стандартные", en: "Standard trays" }, type: { ru: "Продукты", en: "Products" }, keys: "тарелки стандартные клапанные ситчатые колпачковые" },
    { url: "products/high-performance-trays.html", title: { ru: "Тарелки высокопроизводительные", en: "High-performance trays" }, type: { ru: "Продукты", en: "Products" }, keys: "тарелки высокопроизводительные" },
    { url: "products/packed-tower-internals.html", title: { ru: "Внутренние устройства башенные с насадкой", en: "Packed tower internals" }, type: { ru: "Продукты", en: "Products" }, keys: "packed" },
    { url: "products/separation-internals.html", title: { ru: "Внутренние устройства разделения", en: "Separation internals" }, type: { ru: "Продукты", en: "Products" }, keys: "separation сепаратор" },
    { url: "products/reactor-internals.html", title: { ru: "Внутренние устройства реактора", en: "Reactor internals" }, type: { ru: "Продукты", en: "Products" }, keys: "reactor реактор" },
    { url: "products/reactor-configuration.html", title: { ru: "Стандартная конфигурация реактора", en: "Standard reactor configuration" }, type: { ru: "Продукты", en: "Products" }, keys: "реактор конфигурация" },
    { url: "products/reactor-devices.html", title: { ru: "Внутриреакторные устройства", en: "In-reactor devices" }, type: { ru: "Продукты", en: "Products" }, keys: "внутриреакторные устройства" },
    { url: "products/electromagnetic-flowmeters.html", title: { ru: "Электромагнитные расходомеры", en: "Electromagnetic flowmeters" }, type: { ru: "Продукты", en: "Products" }, keys: "магнитный magmeter" },
    { url: "products/ultrasonic-flowmeters.html", title: { ru: "Ультразвуковые расходомеры", en: "Ultrasonic flowmeters" }, type: { ru: "Продукты", en: "Products" }, keys: "накладной" },
    { url: "products/coriolis-flowmeters.html", title: { ru: "Массовые кориолисовые расходомеры", en: "Coriolis mass flowmeters" }, type: { ru: "Продукты", en: "Products" }, keys: "кориолис" },
    { url: "products/thermal-flowmeters.html", title: { ru: "Массовые тепловые расходомеры", en: "Thermal mass flowmeters" }, type: { ru: "Продукты", en: "Products" }, keys: "термомассовый" },
    { url: "products/rotameter-f56.html", title: { ru: "Ротаметры серии F56", en: "F56 series rotameters" }, type: { ru: "Продукты", en: "Products" }, keys: "ротаметр f56" },
    { url: "products/rotameter-f57.html", title: { ru: "Ротаметры серии F57", en: "F57 series rotameters" }, type: { ru: "Продукты", en: "Products" }, keys: "ротаметр f57" },
    { url: "products/valve-trays.html", title: { ru: "Тарелки клапанные", en: "Valve trays" }, type: { ru: "Продукты", en: "Products" }, keys: "тарелки клапанные" },
    { url: "products/sieve-trays.html", title: { ru: "Тарелки ситчатые", en: "Sieve trays" }, type: { ru: "Продукты", en: "Products" }, keys: "тарелки ситчатые" },
    { url: "products/bubble-cap-trays.html", title: { ru: "Тарелки колпачковые", en: "Bubble cap trays" }, type: { ru: "Продукты", en: "Products" }, keys: "тарелки колпачковые" },
    { url: "products/liquid-distributors.html", title: { ru: "Жидкостные распределители", en: "Liquid distributors" }, type: { ru: "Продукты", en: "Products" }, keys: "ороситель распределители жидкости" },
    { url: "products/liquid-collectors.html", title: { ru: "Коллекторы жидкости", en: "Liquid collectors" }, type: { ru: "Продукты", en: "Products" }, keys: "коллектор жидкости сборники" },
    { url: "products/feed-devices.html", title: { ru: "Устройства подачи сырья", en: "Feed devices" }, type: { ru: "Продукты", en: "Products" }, keys: "подача сырья" },
    { url: "products/liquid-extraction.html", title: { ru: "Жидкостная экстракция", en: "Liquid extraction" }, type: { ru: "Продукты", en: "Products" }, keys: "экстракция" },
    { url: "products/packing-supports.html", title: { ru: "Опорные пластины", en: "Support plates" }, type: { ru: "Продукты", en: "Products" }, keys: "опорная решетка опоры насадочные" },
    { url: "products/bed-limiters.html", title: { ru: "Ограничители", en: "Bed limiters" }, type: { ru: "Продукты", en: "Products" }, keys: "прижимная решетка ограничители насадок" },
    { url: "products/reactor-distributors.html", title: { ru: "Распределители жидкости реактора", en: "Reactor liquid distributors" }, type: { ru: "Продукты", en: "Products" }, keys: "распределительная тарелка" },
    { url: "products/catalyst-support-grids.html", title: { ru: "Опорные решетки реактора", en: "Catalyst support grids" }, type: { ru: "Продукты", en: "Products" }, keys: "решетка катализатора" },
    { url: "products/catalyst-baskets.html", title: { ru: "Катализаторные корзины", en: "Catalyst baskets" }, type: { ru: "Продукты", en: "Products" }, keys: "корзина катализатора" },
    { url: "products/mist-eliminators.html", title: { ru: "Брызгоуловители", en: "Mist eliminators" }, type: { ru: "Продукты", en: "Products" }, keys: "каплеуловитель брызгоуловитель демистер газожидкостные сепараторы" },
    { url: "products/coalescers.html", title: { ru: "Коагуляторы жидкость/жидкость", en: "Liquid-liquid coalescers" }, type: { ru: "Продукты", en: "Products" }, keys: "коалесцер" },
    { url: "products/raschig-rings-metal.html", title: { ru: "Кольца Рашига (металлические)", en: "Metal Raschig rings" }, type: { ru: "Продукты", en: "Products" }, keys: "насадка " },
    { url: "products/raschig-rings-ceramic.html", title: { ru: "Кольца Рашига (керамические)", en: "Ceramic Raschig rings" }, type: { ru: "Продукты", en: "Products" }, keys: "насадка " },
    { url: "products/raschig-rings-carbon.html", title: { ru: "Кольца Рашига (углеродные)", en: "Carbon Raschig rings" }, type: { ru: "Продукты", en: "Products" }, keys: "насадка " },
    { url: "products/pall-rings-plastic.html", title: { ru: "Кольца Палля (пластиковые)", en: "Plastic Pall rings" }, type: { ru: "Продукты", en: "Products" }, keys: "насадка " },
    { url: "products/pall-rings-metal.html", title: { ru: "Кольца Палля (металлические)", en: "Metal Pall rings" }, type: { ru: "Продукты", en: "Products" }, keys: "насадка " },
    { url: "products/berl-saddles-ceramic.html", title: { ru: "Седла Берля (керамические)", en: "Ceramic Berl saddles" }, type: { ru: "Продукты", en: "Products" }, keys: "насадка " },
    { url: "products/super-saddles-ceramic.html", title: { ru: "Седла Берля \"супер\" (керамические)", en: "Ceramic super saddles" }, type: { ru: "Продукты", en: "Products" }, keys: "насадка " },
    { url: "products/super-saddles-plastic.html", title: { ru: "Седла Берля \"супер\" (пластиковые)", en: "Plastic super saddles" }, type: { ru: "Продукты", en: "Products" }, keys: "насадка " },
    { url: "products/star-rings-plastic.html", title: { ru: "Звездообразные кольцевые (пластиковые)", en: "Plastic star ring packing" }, type: { ru: "Продукты", en: "Products" }, keys: "насадка " },
    { url: "products/metal-ring-packing.html", title: { ru: "Металлические кольцевые", en: "High-performance metal ring packing" }, type: { ru: "Продукты", en: "Products" }, keys: "насадка " },
    { url: "products/m-rings-metal.html", title: { ru: "М-образные кольцевые (металлические)", en: "Metal M-ring packing" }, type: { ru: "Продукты", en: "Products" }, keys: "насадка " },
    { url: "products/m-rings-plastic.html", title: { ru: "М-образные кольцевые (пластиковые)", en: "Plastic M-ring packing" }, type: { ru: "Продукты", en: "Products" }, keys: "насадка " },
    { url: "products/t-rings-plastic.html", title: { ru: "Т-образные кольцевые (пластиковые)", en: "Plastic spherical ring packing" }, type: { ru: "Продукты", en: "Products" }, keys: "насадка " },
    { url: "documents.html?tab=declarations", title: { ru: "Декларация FLSTV ТР ТС 020/2011", en: "FLSTV declaration TR CU 020/2011" }, type: { ru: "Документы", en: "Documents" }, keys: "декларация flstv тр тс 020 расходомер" },
    { url: "documents.html?tab=declarations", title: { ru: "Декларация клапаны SV100 SV200 SV300 ТР ТС 010/2011", en: "SV valves declaration TR CU 010/2011" }, type: { ru: "Документы", en: "Documents" }, keys: "декларация sv100 sv200 sv300 клапаны 010" },
    { url: "documents.html?tab=declarations", title: { ru: "Декларация клапаны SV ТР ТС 032/2013", en: "SV valves declaration TR CU 032/2013" }, type: { ru: "Документы", en: "Documents" }, keys: "декларация sv 032 клапаны" },
    { url: "documents.html?tab=declarations", title: { ru: "Декларация арматура промышленная ТР ТС 010/2011", en: "Industrial valves declaration TR CU 010/2011" }, type: { ru: "Документы", en: "Documents" }, keys: "декларация арматура 010" },
    { url: "documents.html?tab=declarations", title: { ru: "Декларация конденсатоотводчики ТР ТС 010/2011", en: "Steam traps declaration TR CU 010/2011" }, type: { ru: "Документы", en: "Documents" }, keys: "декларация конденсатоотводчики" },
    { url: "documents.html?tab=certificates", title: { ru: "Сертификат FLSTV ТР ТС 012/2011", en: "FLSTV certificate TR CU 012/2011" }, type: { ru: "Документы", en: "Documents" }, keys: "сертификат flstv 012 расходомер" },
    { url: "documents.html?tab=certificates", title: { ru: "Сертификат клапаны SV ТР ТС 032/2013", en: "SV valves certificate TR CU 032/2013" }, type: { ru: "Документы", en: "Documents" }, keys: "сертификат sv 032" },
    { url: "documents.html?tab=certificates", title: { ru: "Сертификат затворы дисковые задвижки ТР ТС 012/2011", en: "Butterfly and gate valves certificate" }, type: { ru: "Документы", en: "Documents" }, keys: "сертификат затворы задвижки" },
    { url: "documents.html?tab=certificates", title: { ru: "Сертификат регуляторы давления ТР ТС 012/2011", en: "Pressure regulators certificate" }, type: { ru: "Документы", en: "Documents" }, keys: "сертификат регуляторы давления" },
    { url: "documents.html?tab=type-certs", title: { ru: "Сертификат на тип клапаны регулирующие", en: "Control valves type certificate" }, type: { ru: "Документы", en: "Documents" }, keys: "тип продукции клапаны регулирующие" },
    { url: "documents.html?tab=ruschlor", title: { ru: "РусХлорСерт клапаны регулирующие", en: "RusChlorSert control valves" }, type: { ru: "Документы", en: "Documents" }, keys: "русхлорсерт клапаны" },
    { url: "documents.html?tab=type-si", title: { ru: "Свидетельство типа СИ FLSTV", en: "FLSTV measuring instrument type approval" }, type: { ru: "Документы", en: "Documents" }, keys: "свидетельство тип си flstv утверждение" },
  ];

  const depth = Number(document.body.dataset.depth || 0);
  const prefix = "../".repeat(depth);
  const t = (k) => (window.AkmanI18n ? window.AkmanI18n.t(k) : k);
  const lang = () => (window.AkmanI18n ? window.AkmanI18n.getLang() : "ru");

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/ё/g, "е")
      .trim();
  }

  function search(q) {
    const query = norm(q);
    if (!query || query.length < 1) return [];
    const tokens = query.split(/\s+/).filter(Boolean);
    const L = lang();
    return INDEX.map((item) => {
      const title = item.title[L] || item.title.ru;
      const hay = norm([title, item.title.ru, item.title.en, item.keys, item.type.ru, item.type.en].join(" "));
      let score = 0;
      tokens.forEach((tok) => {
        if (hay.includes(tok)) score += tok.length;
        if (norm(title).startsWith(tok)) score += 10;
      });
      return score > 0 ? { ...item, title, type: item.type[L] || item.type.ru, score } : null;
    })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
  }

  function renderResults(box, q) {
    const items = search(q);
    if (!q.trim()) {
      box.innerHTML = `<p class="search-hint">${t("search_hint")}</p>`;
      return;
    }
    if (!items.length) {
      box.innerHTML = `<p class="search-hint">${t("search_empty")}</p>`;
      return;
    }
    box.innerHTML = items
      .map(
        (it) =>
          `<a class="search-item" href="${prefix}${it.url}"><span class="search-item-title">${it.title}</span><span class="search-item-type">${it.type}</span></a>`
      )
      .join("");
  }

  function bindRoot(root) {
    if (!root || root.dataset.ready) return;
    root.dataset.ready = "1";

    const toggle = root.querySelector(".search-toggle");
    const panel = root.querySelector(".search-panel");
    const input = root.querySelector(".search-input");
    const results = root.querySelector(".search-results");
    if (!toggle || !panel || !input || !results) return;

    const open = () => {
      panel.classList.remove("hidden");
      root.classList.add("is-open");
      input.placeholder = t("search_ph");
      toggle.setAttribute("aria-expanded", "true");
      input.focus();
      renderResults(results, input.value);
    };
    const close = () => {
      panel.classList.add("hidden");
      root.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      if (root.classList.contains("is-open")) close();
      else open();
    });
    input.addEventListener("input", () => renderResults(results, input.value));
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Enter") {
        const first = results.querySelector(".search-item");
        if (first) first.click();
      }
    });
    document.addEventListener("click", (e) => {
      if (!root.contains(e.target)) close();
    });
    window.addEventListener("akman:lang", () => {
      input.placeholder = t("search_ph");
      toggle.setAttribute("aria-label", t("search_aria"));
      if (root.classList.contains("is-open")) renderResults(results, input.value);
    });
  }

  function init() {
    document.querySelectorAll(".header-search").forEach(bindRoot);
  }

  window.AkmanSearch = { init, search, INDEX };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  document.addEventListener("keydown", (e) => {
    if ((e.key === "/" || (e.key === "k" && (e.ctrlKey || e.metaKey))) && !/input|textarea|select/i.test((e.target || {}).tagName || "")) {
      e.preventDefault();
      const root = document.querySelector(".header-contacts .header-search") || document.querySelector(".header-search");
      if (!root) return;
      const input = root.querySelector(".search-input");
      const panel = root.querySelector(".search-panel");
      if (panel) panel.classList.remove("hidden");
      root.classList.add("is-open");
      if (input) input.focus();
    }
  });
})();
