/* Prefills the inquiry form from ?product= and checks the Yandex form URL. */
(function () {
  const CONFIGURED_URL = "https://forms.yandex.ru/u/6ae705ce852af39c86cf9668/";

  function validUrl(value) {
    try {
      const parsed = new URL(value);
      return parsed.protocol === "https:" && /forms\.yandex\.(ru|com)$/i.test(parsed.hostname);
    } catch (_) {
      return false;
    }
  }

  window.AkmanYandexForm = { isValidUrl: validUrl };

  const params = new URLSearchParams(location.search);
  const product = params.get("product");
  const banner = document.getElementById("inquiry-banner");
  const productLabel = document.getElementById("inquiry-product");
  const productField = document.getElementById("inq-product");
  if (banner && productLabel && product) {
    productLabel.textContent = product;
    banner.classList.remove("hidden");
  }
  if (productField && product && !productField.value) {
    productField.value = product;
  }

  const form = document.getElementById("inquiry-form");
  if (form && validUrl(CONFIGURED_URL)) {
    form.action = CONFIGURED_URL;
  }
})();
