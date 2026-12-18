const form = document.querySelector("#health-form");

if (form) {
  const errorMessage = document.querySelector("#form-error");
  const placeholder = document.querySelector("#results-placeholder");
  const results = document.querySelector("#results-content");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorMessage.hidden = true;

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const age = Number(formData.get("age"));
    const weight = Number(formData.get("weight"));
    const height = Number(formData.get("height"));
    const activity = Number(formData.get("activity"));

    if (
      !Number.isFinite(age) || age < 18 || age > 100 ||
      !Number.isFinite(weight) || weight < 30 || weight > 300 ||
      !Number.isFinite(height) || height < 120 || height > 230 ||
      !Number.isFinite(activity)
    ) {
      errorMessage.hidden = false;
      return;
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    const equationOffset = formData.get("equation") === "male" ? 5 : -161;
    const bmr = (10 * weight) + (6.25 * height) - (5 * age) + equationOffset;
    const dailyEnergy = bmr * activity;
    const waterLiters = (weight * 0.035);
    const name = String(formData.get("name") || "").trim();

    document.querySelector("#results-title").textContent = name
      ? `${name}, tu resumen.`
      : "Tus estimaciones.";
    document.querySelector("#bmi-value").textContent = bmi.toFixed(1);
    document.querySelector("#bmi-caption").textContent = bmiCaption(bmi);
    document.querySelector("#bmr-value").textContent = Math.round(bmr).toLocaleString("es-MX");
    document.querySelector("#tdee-value").textContent = Math.round(dailyEnergy).toLocaleString("es-MX");
    document.querySelector("#water-value").textContent = waterLiters.toFixed(1);
    document.querySelector("#next-step-copy").textContent = nextStepFor(activity);

    placeholder.hidden = true;
    results.hidden = false;
  });

  document.querySelector("#recalculate").addEventListener("click", () => {
    results.hidden = true;
    placeholder.hidden = false;
    document.querySelector("#age").focus();
  });
}

function bmiCaption(bmi) {
  if (bmi < 18.5) return "Por debajo del rango de referencia habitual para adultos.";
  if (bmi < 25) return "Dentro del rango de referencia habitual para adultos.";
  if (bmi < 30) return "Por encima del rango de referencia habitual para adultos.";
  return "En un rango alto según referencias habituales para adultos.";
}

function nextStepFor(activity) {
  if (activity <= 1.2) {
    return "Si te resulta adecuado y tu salud lo permite, prueba incorporar pausas breves de movimiento a tu día. Empieza por algo que puedas sostener.";
  }
  if (activity >= 1.725) {
    return "Busca un equilibrio sostenible entre actividad y descanso. Si tienes molestias o dudas sobre tu entrenamiento, consulta con un profesional.";
  }
  return "Elige actividades que disfrutes y puedas mantener con regularidad. Esta estimación depende del nivel de actividad que seleccionaste.";
}

const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {
  const savedTheme = localStorage.getItem("brujula-theme");
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : systemPrefersDark ? "dark" : "light";

  setTheme(initialTheme);

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("brujula-theme", nextTheme);
    setTheme(nextTheme);
  });
}

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  document.querySelector("#theme-toggle").setAttribute("aria-pressed", String(isDark));
  document.querySelector("#theme-icon").textContent = isDark ? "☀" : "☾";
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#151c18" : "#f5f7f2";
}

