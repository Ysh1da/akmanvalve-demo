/* Fills the Yandex form in a hidden frame and submits it from this page. */
(function () {
  const SURVEY_ID = "6ae705ce852af39c86cf9668";
  const FORM_PAGE = "https://forms.yandex.ru/u/" + SURVEY_ID + "/?iframe=1";
  const TEXT_FIELDS = ["name", "Company", "phone", "mail", "product", "comment"];
  const BUTTON_X = 60;
  const BUTTON_FROM_BOTTOM = 77;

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
  const status = document.getElementById("inquiry-status");
  const button = form && form.querySelector("button[type='submit']");
  const fileInput = document.getElementById("inq-files");
  const drop = document.getElementById("inq-drop");
  const fileList = document.getElementById("inq-file-list");
  const MAX_BYTES = 10 * 1024 * 1024;

  function say(text) {
    if (status) status.textContent = text;
  }

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + " Б";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1).replace(".", ",") + " КБ";
    return (bytes / (1024 * 1024)).toFixed(1).replace(".", ",") + " МБ";
  }

  function currentFiles() {
    return Array.from(fileInput && fileInput.files || []);
  }

  function assignFiles(files) {
    if (!fileInput) return;
    const transfer = new DataTransfer();
    files.forEach(function (file) { transfer.items.add(file); });
    fileInput.files = transfer.files;
    fileInput.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function renderFiles() {
    if (!fileList) return;
    const files = currentFiles();
    fileList.innerHTML = "";
    if (fileInput) fileInput.setCustomValidity(files.length ? "" : "Приложите опросный лист.");
    if (!files.length) {
      fileList.classList.add("hidden");
      return;
    }
    fileList.classList.remove("hidden");
    files.forEach(function (file, index) {
      const item = document.createElement("li");
      const name = document.createElement("span");
      name.textContent = file.name + " · " + formatSize(file.size);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.setAttribute("aria-label", "Убрать файл " + file.name);
      remove.dataset.index = String(index);
      remove.textContent = "×";
      item.appendChild(name);
      item.appendChild(remove);
      fileList.appendChild(item);
    });
  }

  function keepWithinLimit(files) {
    const total = files.reduce(function (sum, file) { return sum + file.size; }, 0);
    if (total <= MAX_BYTES) return files;
    say("Суммарный размер файлов не должен превышать 10 МБ.");
    return null;
  }

  function addFiles(incoming) {
    const next = currentFiles().slice();
    const seen = {};
    next.forEach(function (file) { seen[file.name + ":" + file.size] = true; });
    Array.from(incoming || []).forEach(function (file) {
      const key = file.name + ":" + file.size;
      if (seen[key]) return;
      seen[key] = true;
      next.push(file);
    });
    const kept = keepWithinLimit(next);
    if (!kept) return;
    assignFiles(kept);
  }

  if (fileInput && drop && fileList) {
    ["dragenter", "dragover"].forEach(function (type) {
      drop.addEventListener(type, function (event) {
        event.preventDefault();
        drop.classList.add("is-over");
      });
    });
    drop.addEventListener("dragleave", function (event) {
      if (drop.contains(event.relatedTarget)) return;
      drop.classList.remove("is-over");
    });
    drop.addEventListener("drop", function (event) {
      event.preventDefault();
      drop.classList.remove("is-over");
      addFiles(event.dataTransfer && event.dataTransfer.files);
    });
    fileInput.addEventListener("change", function () {
      const files = currentFiles();
      if (!keepWithinLimit(files)) {
        fileInput.value = "";
        renderFiles();
        return;
      }
      if (status && status.textContent === "Суммарный размер файлов не должен превышать 10 МБ.") say("");
      renderFiles();
    });
    fileList.addEventListener("click", function (event) {
      const buttonEl = event.target.closest("button[data-index]");
      if (!buttonEl) return;
      const index = Number(buttonEl.dataset.index);
      assignFiles(currentFiles().filter(function (_, i) { return i !== index; }));
    });
    if (form) {
      form.addEventListener("reset", function () {
        window.setTimeout(renderFiles, 0);
      });
    }
    renderFiles();
  }

  if (!form || !button || !validUrl(FORM_PAGE)) return;

  const wrap = document.createElement("div");
  wrap.className = "inquiry-submit";
  button.parentNode.insertBefore(wrap, button);
  wrap.appendChild(button);

  const bridge = document.createElement("div");
  bridge.className = "inquiry-bridge";
  const frame = document.createElement("iframe");
  frame.title = "Отправка заявки";
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;
  bridge.appendChild(frame);
  wrap.appendChild(bridge);
  bridge.style.pointerEvents = "none";

  let formHeight = 900;
  let frameReady = false;
  let filesReady = true;
  let fileTicket = 0;
  let sent = false;

  function send(slug, value) {
    if (!frame.contentWindow || !frameReady) return;
    frame.contentWindow.postMessage(JSON.stringify({
      message: "set-question-value",
      slug: slug,
      value: value
    }), "https://forms.yandex.ru");
  }

  function fieldValue(name) {
    const field = form.elements.namedItem(name);
    return field && "value" in field ? field.value.trim() : "";
  }

  function sendText() {
    TEXT_FIELDS.forEach(function (name) {
      send(name, fieldValue(name));
    });
  }

  function arm() {
    const open = frameReady && filesReady && form.checkValidity();
    bridge.style.pointerEvents = open ? "auto" : "none";
  }

  function place() {
    const width = wrap.clientWidth || button.offsetWidth || 96;
    const height = wrap.clientHeight || button.offsetHeight || 36;
    const buttonY = formHeight - BUTTON_FROM_BOTTOM;
    const scaleX = width / 96;
    const scaleY = height / 36;
    frame.style.width = "520px";
    frame.style.height = formHeight + "px";
    frame.style.left = (width / 2 - BUTTON_X) + "px";
    frame.style.top = (height / 2 - buttonY) + "px";
    frame.style.transformOrigin = BUTTON_X + "px " + buttonY + "px";
    frame.style.transform = "scale(" + scaleX + ", " + scaleY + ")";
  }

  function readFile(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () { resolve(reader.result); };
      reader.onerror = function () { reject(reader.error); };
      reader.readAsDataURL(file);
    });
  }

  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function sendFiles() {
    const input = form.elements.namedItem("files");
    const files = Array.from(input && input.files || []);
    const ticket = ++fileTicket;
    if (!frameReady) {
      filesReady = files.length === 0;
      return Promise.resolve();
    }
    if (!files.length) {
      filesReady = true;
      return Promise.resolve();
    }
    filesReady = false;
    say("Файл прикрепляется.");
    return files.reduce(function (chain, file) {
      return chain.then(function () {
        if (ticket !== fileTicket) return null;
        return readFile(file).then(function (dataUrl) {
          if (ticket !== fileTicket) return null;
          send("files", { format: "dataUrl", dataUrl: dataUrl, name: file.name });
          return wait(900);
        });
      });
    }, Promise.resolve()).then(function () {
      if (ticket !== fileTicket) return;
      filesReady = true;
      if (status && status.textContent === "Файл прикрепляется.") say("");
      arm();
    }).catch(function () {
      if (ticket !== fileTicket) return;
      filesReady = false;
      say("Не удалось прочитать файл. Выберите его ещё раз.");
    });
  }

  function loadFrame() {
    frameReady = false;
    sent = false;
    frame.src = "about:blank";
    window.setTimeout(function () {
      frame.src = FORM_PAGE;
    }, 0);
  }

  window.addEventListener("message", function (event) {
    if (event.source !== frame.contentWindow) return;
    let data = event.data;
    if (typeof data === "string") {
      try { data = JSON.parse(data); } catch (_) { return; }
    }
    if (!data) return;
    const height = Number(data["iframe-height"]);
    if (height) {
      const first = !frameReady;
      formHeight = height;
      frameReady = true;
      place();
      if (first) {
        sendText();
        sendFiles();
      }
      arm();
    }
    if (data.message === "sent") {
      sent = true;
      say("Заявка отправлена.");
      filesReady = true;
      fileTicket += 1;
      form.reset();
      if (productField && product) productField.value = product;
      loadFrame();
    }
  });

  form.addEventListener("input", function (event) {
    const field = event.target;
    if (!field.name || TEXT_FIELDS.indexOf(field.name) < 0) return;
    send(field.name, field.value.trim());
    arm();
  });

  form.addEventListener("change", function (event) {
    if (event.target && event.target.name === "files") sendFiles();
    arm();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    sendText();
    if (!frameReady) say("Подождите, форма открывается.");
    else if (!filesReady) say("Файл ещё прикрепляется.");
    else {
      form.reportValidity();
      arm();
    }
  });

  frame.addEventListener("pointerdown", function () {
    sent = false;
    say("");
    window.setTimeout(function () {
      if (!sent) say("Не удалось отправить заявку. Проверьте телефон, почту и файл.");
    }, 8000);
  });

  window.addEventListener("resize", place);
  place();
  loadFrame();
})();
