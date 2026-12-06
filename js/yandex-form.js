/* Site inquiry form. Sends the answers, including files, to the Yandex form. */
(function () {
  const SURVEY_ID = "6ae705ce852af39c86cf9668";
  const FORM_PAGE = "https://forms.yandex.ru/u/" + SURVEY_ID + "/";
  const GATEWAY = "https://forms.yandex.ru/u/gateway/root/form/";

  function validUrl(value) {
    try {
      const parsed = new URL(value);
      return parsed.protocol === "https:" && /forms\.yandex\.(ru|com)$/i.test(parsed.hostname);
    } catch (_) {
      return false;
    }
  }

  window.AkmanYandexForm = { isValidUrl: validUrl };

  const product = new URLSearchParams(location.search).get("product");
  const banner = document.getElementById("inquiry-banner");
  const productLabel = document.getElementById("inquiry-product");
  const productField = document.getElementById("inq-product");
  if (banner && productLabel && product) {
    productLabel.textContent = product;
    banner.classList.remove("hidden");
  }
  if (productField && product && !productField.value) productField.value = product;

  const form = document.getElementById("inquiry-form");
  if (!form || !validUrl(FORM_PAGE)) return;
  form.action = FORM_PAGE;

  const status = document.getElementById("inquiry-status");

  function fieldValue(name) {
    const field = form.elements.namedItem(name);
    return field && "value" in field ? field.value.trim() : "";
  }

  function textValues() {
    return {
      name: fieldValue("name"),
      Company: fieldValue("Company"),
      phone: fieldValue("phone"),
      mail: fieldValue("mail"),
      product: fieldValue("product"),
      comment: fieldValue("comment")
    };
  }

  function openYandex(values) {
    const url = new URL(FORM_PAGE);
    Object.entries(values).forEach(function (entry) {
      if (entry[1]) url.searchParams.set(entry[0], entry[1]);
    });
    window.open(url.toString(), "_blank", "noopener");
    if (status) {
      status.textContent = "Форма Яндекса открыта с этими данными. Прикрепите выбранный файл там и нажмите «Отправить».";
    }
  }

  async function uploadFile(file) {
    const body = new FormData();
    body.append("file", file);
    body.append("surveyId", SURVEY_ID);
    const response = await fetch(GATEWAY + "uploadFile", {
      method: "POST",
      body: body,
      credentials: "include"
    });
    if (!response.ok) throw new Error("upload");
    const data = await response.json();
    return {
      name: data.name,
      size: data.size,
      url: data.url,
      path: data.path,
      loading: false
    };
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const button = form.querySelector("button[type='submit']");
    const files = Array.from(form.elements.namedItem("files").files || []);
    if (!files.length) {
      form.reportValidity();
      return;
    }
    if (button) button.disabled = true;
    if (status) status.textContent = "";
    const values = textValues();
    try {
      const uploaded = [];
      for (const file of files) uploaded.push(await uploadFile(file));
      const response = await fetch(GATEWAY + "postSurvey", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          surveyId: SURVEY_ID,
          values: Object.assign({}, values, { files: uploaded }),
          parent: null,
          key: null,
          dryRun: false,
          timestamp: Date.now(),
          timezone: -new Date().getTimezoneOffset()
        })
      });
      if (!response.ok) throw new Error("submit");
      if (status) status.textContent = "Заявка отправлена.";
      form.reset();
      if (productField && product) productField.value = product;
    } catch (_) {
      openYandex(values);
    }
    if (button) button.disabled = false;
  });
})();
