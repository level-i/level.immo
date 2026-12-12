const WEBHOOK_URL = "https://hook.eu1.make.com/x09eli5jwdtxxvk5wx24xgnzg13z30sv";

document.addEventListener("DOMContentLoaded", () => {
  // Gestión Banner Cookies (AEPD)
  const cookieBanner = document.getElementById("cookie-banner");
  const consent = localStorage.getItem("level_immo_cookie_consent");
  if (!consent && cookieBanner) {
    cookieBanner.style.display = "block";
  }

  const acceptBtn = document.getElementById("cookie-accept");
  const rejectBtn = document.getElementById("cookie-reject");
  if (acceptBtn) {
    acceptBtn.addEventListener("click", () => {
      localStorage.setItem("level_immo_cookie_consent", "accepted");
      cookieBanner.style.display = "none";
    });
  }
  if (rejectBtn) {
    rejectBtn.addEventListener("click", () => {
      localStorage.setItem("level_immo_cookie_consent", "rejected");
      cookieBanner.style.display = "none";
    });
  }

  // Envío Formulario al Webhook de Make
  const form = document.getElementById("consultoria-form");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const origen = params.get("origen") || "corporativo_level_immo";
  const idioma = document.documentElement.lang || "es";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("form-msg");
    msg.style.color = "#d4af37";
    msg.textContent = form.dataset.sending || "Enviando...";

    const cesionCheck = document.getElementById("cesion_partner");

    const payload = {
      dominio: "level.immo",
      idioma: idioma,
      origen: origen,
      fecha: new Date().toISOString(),
      nombre: document.getElementById("nombre").value,
      contacto: document.getElementById("contacto").value,
      ubicacion: document.getElementById("ubicacion").value,
      codigo_ruta: document.getElementById("servicio").value,
      servicio_texto: document.getElementById("servicio").options[document.getElementById("servicio").selectedIndex].text,
      cesion_anunciante_exclusivo: cesionCheck ? cesionCheck.checked : false,
      notas: document.getElementById("notas").value
    };

    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      msg.style.color = "#4ade80";
      msg.textContent = form.dataset.success || "Solicitud registrada correctamente.";
      form.reset();
    } catch (err) {
      msg.style.color = "#f87171";
      msg.textContent = form.dataset.error || "Error de conexión. Inténtelo de nuevo.";
    }
  });
});
