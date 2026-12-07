/* Comportamentos locais da página de componentes. */
(() => {
  const root = document.querySelector(".vg-demo");
  if (!root) return;

  const solid = root.querySelector("#solid");
  const compact = root.querySelector("#compact");
  const reviewList = root.querySelector("#review-list");
  const reviewStatus = root.querySelector("#review-status");
  const form = root.querySelector("#preview-form");
  const name = root.querySelector("#item-name");
  const error = root.querySelector("#name-error");
  const clear = root.querySelector("#clear");
  const status = root.querySelector("#preview-status");
  const dialog = root.querySelector("#preview");
  const submit = form.querySelector('[type="submit"]');

  function applySettings() {
    root.dataset.glass = solid.checked ? "solid" : "auto";
    root.dataset.density = compact.checked ? "compact" : "comfortable";
  }

  function updateCount() {
    const total = reviewList.querySelectorAll("input").length;
    const checked = reviewList.querySelectorAll("input:checked").length;
    reviewStatus.textContent = checked + " de " + total + " itens concluídos";
  }

  function clearError() {
    error.textContent = "";
    name.removeAttribute("aria-invalid");
  }

  solid.addEventListener("change", applySettings);
  compact.addEventListener("change", applySettings);
  reviewList.addEventListener("change", updateCount);

  name.addEventListener("input", () => {
    clear.disabled = name.value.length === 0;
    if (name.value.trim()) clearError();
    status.textContent = "";
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const value = name.value.trim();
    if (!value) {
      error.textContent = "Digite um nome para continuar.";
      name.setAttribute("aria-invalid", "true");
      status.textContent = "";
      name.focus();
      return;
    }
    clearError();
    status.textContent = "";
    root.querySelector("#preview-name").textContent = value;
    dialog.showModal();
  });

  form.addEventListener("reset", () => {
    clearError();
    clear.disabled = true;
    status.textContent = "Campo limpo.";
    name.focus();
  });

  root.querySelector("#close-preview").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    status.textContent = "Prévia fechada.";
    submit.focus();
  });

  applySettings();
  updateCount();
  clear.disabled = name.value.length === 0;
})();
