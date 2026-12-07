/* ==========================================================================
   CONECTA SALUD — LÓGICA DE INTERACCIÓN HCI, ACCESIBILIDAD Y TRAZABILIDAD
   ========================================================================== */

// Estado centralizado de consultas (Resuelve fragmentación, duplicados y gestión familiar)
let consultasState = [
  {
    id: 101,
    servicio: "Consultas especializadas (Cardiología)",
    sede: "Sede Central (San Isidro)",
    fecha: "2026-12-10",
    hora: "08:00 AM",
    persona: "Para mí (Titular)",
    estado: "Confirmada y verificada"
  },
  {
    id: 102,
    servicio: "Actividades preventivas (Chequeo general)",
    sede: "Sede Norte (Independencia)",
    fecha: "2026-12-14",
    hora: "06:30 PM",
    persona: "Familiar a cargo",
    estado: "Confirmada y verificada"
  }
];

let lastChangeLog = "Registro inicial verificado en Sede Central (08:00 AM).";
let currentFontSize = 16;
let docTTSActive = false;

// Los 12 Hallazgos de la Investigación de Campo (Página 2 del caso)
const hciFindings = [
  {
    num: "Hallazgo 1",
    problem: "Poco tiempo por responsabilidades laborales y postergación de trámites de salud.",
    solution: "Flujo de reserva en 2 pasos con horarios extendidos (08:00 AM, almuerzo y 06:30 PM) en Pantalla 1."
  },
  {
    num: "Hallazgo 2",
    problem: "Acudir a un establecimiento y descubrir que el servicio no estaba disponible.",
    solution: "Panel 'Sedes' con disponibilidad en tiempo real y sincronización IA desde el portal médico (Pantalla 3)."
  },
  {
    num: "Hallazgo 3",
    problem: "Repetir varias veces la misma operación por falta de certeza de finalización.",
    solution: "Confirmación explícita con código único y etiqueta 'Confirmación verificada (Cero duplicados)' en Mis Consultas."
  },
  {
    num: "Hallazgo 4",
    problem: "Necesidad de comparar costo, ubicación, disponibilidad y experiencias antes de decidir.",
    solution: "Comparador transparente integrado en cada módulo con tarifas, cupos libres y valoraciones reales."
  },
  {
    num: "Hallazgo 5",
    problem: "Olvido de compromisos médicos al mezclarlos con tareas personales y laborales.",
    solution: "Recordatorios activos, historial unificado 'Mis consultas' y alerta automática de próximos turnos."
  },
  {
    num: "Hallazgo 6",
    problem: "Dependencia de familiares por exceso de pasos o términos especializados.",
    solution: "Modo Inclusivo (Segmento 2) con 3 botones grandes, lenguaje cotidiano y Chat IA guía paso a paso."
  },
  {
    num: "Hallazgo 7",
    problem: "Confusión al administrar actividades propias y de familiares en paralelo.",
    solution: "Etiquetado explícito por titular ('Para mí' vs 'Familiar a cargo') en cada tarjeta de consulta."
  },
  {
    num: "Hallazgo 8",
    problem: "Dificultad para leer textos extensos o tocar elementos pequeños en desplazamiento.",
    solution: "Controles 'A+ a+' en cabecera, botones amplios y tarjetas escaneables con icono lateral."
  },
  {
    num: "Hallazgo 9",
    problem: "Abandono cuando se pide información innecesaria o se desconoce su uso.",
    solution: "Formulario minimalista con aviso transparente de privacidad sobre el uso exclusivo de datos."
  },
  {
    num: "Hallazgo 10",
    problem: "Dificultad para modificar o reprogramar una operación ante imprevistos.",
    solution: "Botón directo 'Modificar / Reprogramar' en cada cita activa sin tener que cancelar ni empezar de cero."
  },
  {
    num: "Hallazgo 11",
    problem: "Dificultad para distinguir colores, elementos visuales o mensajes técnicos.",
    solution: "Paleta 60-30-10 con alto contraste, 'Modo daltónico', 'Leer en voz alta' y redacción clara."
  },
  {
    num: "Hallazgo 12",
    problem: "Información dispersa en múltiples canales de mensajería difícil de reencontrar.",
    solution: "Centralización total en 'Mis consultas' + Bot IA que rastrea y resume cada cambio realizado."
  }
];

// ==========================================================================
// INICIALIZACIÓN
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initNavigationTabs();
  renderConsultasS1();
  renderFindingsGrid();
  initScreen1Events();
  initScreen2Events();
  initScreen3Events();
});

// Cambio entre las 3 pantallas del wireframe y el análisis de hallazgos
function initNavigationTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  const screens = document.querySelectorAll(".viewport-screen");

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      screens.forEach((s) => s.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const target = document.getElementById(btn.dataset.target);
      if (target) target.classList.add("active");
    });
  });
}

// ==========================================================================
// PANTALLA 1: SEGMENTO 1 (Adultos con trabajo fijo)
// ==========================================================================
function initScreen1Events() {
  // Menú hamburguesa
  const menuBtn = document.getElementById("toggle-menu-s1");
  const drawer = document.getElementById("quick-drawer-s1");
  menuBtn.addEventListener("click", () => {
    drawer.classList.toggle("hidden");
  });

  // Botón superior "Turnos - Consultas"
  document.getElementById("btn-jump-consultas").addEventListener("click", () => {
    document.getElementById("section-mis-consultas").scrollIntoView({ behavior: "smooth" });
  });

  // Control A+ / a+ del wireframe
  document.getElementById("font-increase-s1").addEventListener("click", () => {
    if (currentFontSize < 20) {
      currentFontSize += 1;
      document.documentElement.style.setProperty("--base-font-size", `${currentFontSize}px`);
    }
  });

  document.getElementById("font-reset-s1").addEventListener("click", () => {
    currentFontSize = 16;
    document.documentElement.style.setProperty("--base-font-size", "16px");
  });

  // Buscador en vivo de módulos
  const searchInput = document.getElementById("search-s1");
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    document.querySelectorAll(".module-row").forEach((row) => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(query) ? "flex" : "none";
    });
  });

  // Selección de sedes en columna derecha
  document.querySelectorAll(".sede-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      document.querySelectorAll(".sede-tile").forEach((t) => t.classList.remove("active"));
      tile.classList.add("active");
      const sedeName = tile.dataset.sede;
      document.getElementById("sede-detail-msg").textContent =
        `${sedeName}: Disponibilidad verificada en tiempo real para hoy.`;
    });
  });
}

function renderConsultasS1() {
  const container = document.getElementById("consultas-list-s1");
  container.innerHTML = consultasState
    .map(
      (item) => `
      <div class="consulta-item">
        <div>
          <strong>${item.servicio}</strong>
          <div style="font-size:0.86rem; color:#475569;">
            📍 ${item.sede} | 📅 ${item.fecha} (${item.hora}) | 👤 <strong>${item.persona}</strong>
          </div>
          <span style="font-size:0.78rem; color:#267d61; font-weight:700;">✔ ${item.estado} (ID #${item.id})</span>
        </div>
        <div style="display:flex; gap:0.45rem;">
          <button type="button" class="btn-sm-primary" onclick="openEditBooking(${item.id})">Modificar</button>
          <button type="button" class="btn-sm-mint" onclick="cancelBooking(${item.id})">Cancelar</button>
        </div>
      </div>
    `
    )
    .join("");
}

// Bot IA Pantalla 1 (Pregunta 3: Organiza cambios y guía pasos)
function askBotS1(type) {
  if (type === "orden") {
    appendBotMessageS1(
      "¿Qué pasos debo seguir?",
      "Orden recomendado: 1) Verifica disponibilidad en 'Sedes', 2) Elige servicio y horario en 2 clics, 3) Revisa tu confirmación en 'Mis consultas' sin repetir la operación."
    );
  } else if (type === "cambio") {
    appendBotMessageS1(
      "¿Cuál fue mi último cambio?",
      `Último cambio registrado: ${lastChangeLog}`
    );
  }
}

function handleBotSubmitS1(e) {
  e.preventDefault();
  const input = document.getElementById("bot-input-s1");
  const question = input.value.trim();
  if (!question) return;

  let reply = `He revisado tus ${consultasState.length} consultas activas. ${lastChangeLog} Puedes modificar cualquiera desde 'Mis consultas'.`;
  if (question.toLowerCase().includes("paso") || question.toLowerCase().includes("orden")) {
    reply = "1) Selecciona tu módulo médico, 2) Confirma sede y hora, 3) Verifica el sello verde en 'Mis consultas'.";
  }

  appendBotMessageS1(question, reply);
  input.value = "";
}

function appendBotMessageS1(userText, botText) {
  const log = document.getElementById("bot-log-s1");
  log.innerHTML += `<div class="user-msg">${userText}</div>`;
  log.innerHTML += `<div class="bot-msg">🤖 ${botText}</div>`;
  log.scrollTop = log.scrollHeight;
}

// ==========================================================================
// MODALES DE RESERVA, EDICIÓN Y COMPARACIÓN
// ==========================================================================
function openBookingModal(serviceName) {
  document.getElementById("modal-title").textContent = "Reservar Turno en 2 Pasos";
  document.getElementById("edit-booking-id").value = "";
  document.getElementById("booking-service").value = serviceName;
  document.getElementById("booking-date").value = "2026-12-15";
  document.getElementById("booking-modal").classList.remove("hidden");
}

function openEditBooking(id) {
  const item = consultasState.find((c) => c.id === id);
  if (!item) return;
  document.getElementById("modal-title").textContent = `Modificar Consulta #${id}`;
  document.getElementById("edit-booking-id").value = id;
  document.getElementById("booking-service").value = item.servicio;
  document.getElementById("booking-date").value = item.fecha;
  document.getElementById("booking-time").value = item.hora;
  document.getElementById("booking-person").value = item.persona;
  document.getElementById("booking-modal").classList.remove("hidden");
}

function closeBookingModal() {
  document.getElementById("booking-modal").classList.add("hidden");
}

function submitBooking(e) {
  e.preventDefault();
  const editId = document.getElementById("edit-booking-id").value;
  const servicio = document.getElementById("booking-service").value;
  const sede = document.getElementById("booking-sede").value;
  const fecha = document.getElementById("booking-date").value;
  const hora = document.getElementById("booking-time").value;
  const persona = document.getElementById("booking-person").value;

  if (editId) {
    const idx = consultasState.findIndex((c) => c.id === Number(editId));
    if (idx !== -1) {
      consultasState[idx] = {
        ...consultasState[idx],
        sede,
        fecha,
        hora,
        persona,
        estado: "Reprogramada y verificada"
      };
      lastChangeLog = `Cita #${editId} (${servicio}) modificada al ${fecha} a las ${hora} en ${sede}.`;
    }
  } else {
    const newId = Math.floor(200 + Math.random() * 700);
    consultasState.unshift({
      id: newId,
      servicio,
      sede,
      fecha,
      hora,
      persona,
      estado: "Confirmada y verificada"
    });
    lastChangeLog = `Nueva reserva #${newId} (${servicio}) confirmada para ${persona} el ${fecha} (${hora}).`;
  }

  renderConsultasS1();
  closeBookingModal();
  appendBotMessageS1("Actualizar registro", lastChangeLog);
}

function cancelBooking(id) {
  const target = consultasState.find((c) => c.id === id);
  consultasState = consultasState.filter((c) => c.id !== id);
  lastChangeLog = `Consulta #${id} (${target ? target.servicio : ""}) cancelada correctamente.`;
  renderConsultasS1();
}

function openCompareModal(serviceTitle = "Servicios Médicos") {
  document.getElementById("compare-title").textContent = `Comparar Opciones: ${serviceTitle}`;
  document.getElementById("compare-modal").classList.remove("hidden");
}

function closeCompareModal() {
  document.getElementById("compare-modal").classList.add("hidden");
}

function selectFromCompare(sedeValue) {
  closeCompareModal();
  openBookingModal("Consulta Seleccionada desde Comparador");
  document.getElementById("booking-sede").value = sedeValue;
}

// ==========================================================================
// PANTALLA 2: SEGMENTO 2 (Diseño Inclusivo y Chat IA Instructivo)
// ==========================================================================
function initScreen2Events() {
  document.getElementById("toggle-contrast-s2").addEventListener("click", () => {
    document.body.classList.toggle("high-contrast");
  });
}

function speakText(text) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  } else {
    alert("Lectura por voz: " + text);
  }
}

function startVoiceDictation() {
  const msg = "Micrófono listo. Ejemplo detectado: 'Quiero sacar una cita médica para mañana por la mañana'.";
  speakText(msg);
  const log = document.getElementById("chat-log-s2");
  log.innerHTML += `<div class="chat-bubble-ai">🎙️ ${msg}</div>`;
}

function handleChatS2(e) {
  e.preventDefault();
  const input = document.getElementById("chat-input-s2");
  const q = input.value.trim();
  if (!q) return;

  const log = document.getElementById("chat-log-s2");
  const guideReply =
    `Pasos para "${q}":<br>1. Presiona el botón grande azul <strong>"1. Sacar una Cita Nueva"</strong>.<br>2. Elige el día y la hora que prefieras.<br>3. Presiona el botón azul <strong>"Confirmar Reserva"</strong>. ¡Listo!`;

  log.innerHTML += `<div class="user-msg">${q}</div>`;
  log.innerHTML += `<div class="chat-bubble-ai">${guideReply}</div>`;
  speakText("Te muestro los 3 pasos en pantalla para completar tu solicitud.");
  input.value = "";
}

// ==========================================================================
// PANTALLA 3: SEGMENTO 3 (Profesionales de la Salud — Wireframe Página 10)
// ==========================================================================
function initScreen3Events() {
  document.getElementById("toggle-contrast-s3").addEventListener("click", () => {
    document.body.classList.toggle("high-contrast");
  });

  document.querySelectorAll(".nav-item-s3").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-item-s3").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const tab = btn.dataset.docTab;
      const box = document.getElementById("doc-workspace-box");
      const labels = {
        perfil: "<strong>Mi perfil:</strong> Dr. Usuario — Especialista Clínico | Sede Central y Telemedicina activa.",
        consultas: `<strong>Mis consultas:</strong> ${consultasState.length} atenciones programadas sincronizadas en tiempo real.`,
        actualizar: "<strong>Actualizar:</strong> Disponibilidad de consultorio y horarios actualizados sin demoras.",
        ajustes: "<strong>Ajustes:</strong> Preferencias de notificaciones clínicas y accesibilidad visual.",
        tyc: "<strong>T&C:</strong> Protocolo de confidencialidad clínica y protección de datos del paciente."
      };
      box.innerHTML = `<h3>Sección: ${btn.textContent}</h3><p>${labels[tab] || ""}</p>`;
    });
  });
}

function toggleDocTTS(enabled) {
  docTTSActive = enabled;
  if (enabled) {
    speakText("Lectura en voz alta activada para el portal del profesional de la salud.");
  }
}

function toggleColorblindMode(enabled) {
  document.body.classList.toggle("colorblind-mode", enabled);
}

function selectPatientS3(name, modality, time, reason) {
  document.querySelectorAll(".pending-patient-btn").forEach((b) => b.classList.remove("active"));
  event.currentTarget.classList.add("active");

  const detail = document.getElementById("consultas-detail-s3");
  detail.innerHTML = `
    <h4>Consultas</h4>
    <div class="patient-card-s3">
      <p><strong>Paciente:</strong> ${name}</p>
      <p><strong>Modalidad:</strong> ${modality}</p>
      <p><strong>Hora:</strong> ${time}</p>
      <p><strong>Motivo:</strong> ${reason}</p>
      <div class="patient-actions-s3">
        <button type="button" class="btn-sm-primary" onclick="markAttendedS3()">Marcar atendido</button>
        <button type="button" class="btn-sm-mint" onclick="notifyDelayS3()">Notificar cambio</button>
      </div>
    </div>
  `;

  if (docTTSActive) {
    speakText(`Paciente ${name}, modalidad ${modality}, hora ${time}, motivo ${reason}`);
  }
}

function openDocAction(action) {
  const box = document.getElementById("doc-workspace-box");
  const templates = {
    "nueva-consulta": `
      <h3>Agregar nueva consulta</h3>
      <p>Registro clínico rápido con guardado verificado y actualización automática en el historial del paciente.</p>
      <button type="button" class="btn-sm-primary" style="margin-top:0.5rem;" onclick="alert('Consulta clínica guardada y sincronizada con el paciente.')">Guardar ficha clínica</button>
    `,
    "registrar-cita": `
      <h3>Registrar cita</h3>
      <p>Asigna un nuevo turno y verifica al instante que el consultorio de la sede esté libre.</p>
      <button type="button" class="btn-sm-primary" style="margin-top:0.5rem;" onclick="openBookingModal('Cita Asignada por Médico')">Abrir agenda</button>
    `,
    "editar-paciente": `
      <h3>Editar datos del paciente</h3>
      <p>Actualiza alergias, medicación vigente y contacto de emergencia con trazabilidad de cambios.</p>
    `,
    "notificaciones": `
      <h3>Sistema de notificaciones</h3>
      <p>⚡ IA Activa: Si cambias el horario o sede, el paciente recibe una alerta clara de inmediato para evitar traslados innecesarios.</p>
    `
  };
  box.innerHTML = templates[action] || "";
}

function markAttendedS3() {
  document.getElementById("doc-workspace-box").innerHTML =
    "<h3>✔ Atención Finalizada</h3><p>El paciente ha sido marcado como atendido y su resumen quedó disponible en 'Mis consultas'.</p>";
}

function notifyDelayS3() {
  document.getElementById("doc-workspace-box").innerHTML =
    "<h3>🔔 Notificación Enviada</h3><p>Se notificó al paciente el cambio de disponibilidad de sede en tiempo real.</p>";
}

// ==========================================================================
// RENDER DE LOS 12 HALLAZGOS HCI
// ==========================================================================
function renderFindingsGrid() {
  const grid = document.getElementById("findings-grid");
  grid.innerHTML = hciFindings
    .map(
      (f) => `
      <article class="finding-card">
        <span class="tag-num">${f.num}</span>
        <h4>Problema detectado: ${f.problem}</h4>
        <p><strong>Solución HCI aplicada:</strong> ${f.solution}</p>
      </article>
    `
    )
    .join("");
}
