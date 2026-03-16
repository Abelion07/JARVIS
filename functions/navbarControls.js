function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderTimeline(tasks) {
  const pending = tasks.filter((task) => !task.done);
  const completed = tasks.filter((task) => task.done);
  const sections = [
    {
      title: "In Progress",
      items: pending,
      empty: "No active missions",
    },
    {
      title: "Completed",
      items: completed,
      empty: "Nothing completed yet",
    },
  ];

  return `<div class="panel-stack">
    ${sections
      .map(
        (section) => `<section class="panel-block">
          <div class="panel-block-head">
            <span>${section.title}</span>
            <span>${section.items.length}</span>
          </div>
          ${
            section.items.length
              ? section.items
                  .map(
                    (task) => `<article class="panel-item">
                      <div class="panel-item-title">${escapeHtml(task.title)}</div>
                      <div class="panel-item-meta">${escapeHtml(task.due || "No deadline")} · ${escapeHtml(task.priority || "Normal")}</div>
                    </article>`
                  )
                  .join("")
              : `<div class="panel-empty">${section.empty}</div>`
          }
        </section>`
      )
      .join("")}
  </div>`;
}

function renderSync(state) {
  return `<div class="panel-stack">
    <section class="panel-block">
      <div class="panel-block-head">
        <span>Data Relay</span>
        <span class="panel-live">LIVE</span>
      </div>
      <div class="panel-item">
        <div class="panel-item-title">Weather feed</div>
        <div class="panel-item-meta">${escapeHtml(state.weatherLocation || "Unknown location")}</div>
      </div>
      <div class="panel-item">
        <div class="panel-item-title">Winner feed</div>
        <div class="panel-item-meta">${escapeHtml(state.winnerName || "No winner")}</div>
      </div>
      <div class="panel-item">
        <div class="panel-item-title">Last interface build</div>
        <div class="panel-item-meta">${escapeHtml(state.lastRenderTime || "--:--:--")}</div>
      </div>
    </section>
    <div class="panel-actions">
      <button class="panel-button" type="button" data-panel-action="refresh">Refresh Data</button>
    </div>
  </div>`;
}

function renderSettings(state) {
  return `<div class="panel-stack">
    <section class="panel-block">
      <div class="panel-block-head">
        <span>Interface Modes</span>
        <span>${state.compactGlobe ? "Compact" : "Standard"}</span>
      </div>
      <div class="panel-actions">
        <button class="panel-button" type="button" data-panel-action="toggle-globe">
          ${state.compactGlobe ? "Use Standard Globe" : "Use Compact Globe"}
        </button>
        <button class="panel-button" type="button" data-panel-action="toggle-grid">
          ${state.hideGrid ? "Show Background Grid" : "Hide Background Grid"}
        </button>
      </div>
    </section>
  </div>`;
}

function renderFocus(state) {
  return `<div class="panel-stack">
    <section class="panel-block">
      <div class="panel-block-head">
        <span>Focus Layout</span>
        <span>${state.focusMode ? "ON" : "OFF"}</span>
      </div>
      <div class="panel-item">
        <div class="panel-item-title">Mission-first view</div>
        <div class="panel-item-meta">Dims supporting cards and keeps tasks/weather in front.</div>
      </div>
      <div class="panel-actions">
        <button class="panel-button" type="button" data-panel-action="toggle-focus">
          ${state.focusMode ? "Disable Focus Mode" : "Enable Focus Mode"}
        </button>
      </div>
    </section>
  </div>`;
}

export default function initNavbarControls(initialState) {
  const panel = document.getElementById("control-panel");
  const panelBody = document.getElementById("control-panel-body");
  const panelTitle = document.getElementById("control-panel-title");
  const nav = document.querySelector("nav");

  if (!panel || !panelBody || !panelTitle || !nav) {
    return;
  }

  const state = {
    activePanel: "",
    focusMode: false,
    compactGlobe: false,
    hideGrid: false,
    tasks: initialState.tasks ?? [],
    weatherLocation: initialState.weatherLocation ?? "",
    winnerName: initialState.winnerName ?? "",
    lastRenderTime: initialState.lastRenderTime ?? "",
  };

  const panelMap = {
    focus: {
      title: "Focus Mode",
      render: () => renderFocus(state),
    },
    timeline: {
      title: "Mission Timeline",
      render: () => renderTimeline(state.tasks),
    },
    sync: {
      title: "Sync Center",
      render: () => renderSync(state),
    },
    settings: {
      title: "Settings",
      render: () => renderSettings(state),
    },
  };

  function applyBodyModes() {
    document.body.classList.toggle("focus-mode", state.focusMode);
    document.body.classList.toggle("compact-globe", state.compactGlobe);
    document.body.classList.toggle("grid-hidden", state.hideGrid);
  }

  function closePanel() {
    state.activePanel = "";
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    nav.querySelectorAll(".nav-icon").forEach((button) => {
      button.classList.remove("is-active");
    });
  }

  function openPanel(name) {
    const config = panelMap[name];
    if (!config) {
      return;
    }

    if (state.activePanel === name && panel.classList.contains("is-open")) {
      closePanel();
      return;
    }

    state.activePanel = name;
    panelTitle.textContent = config.title;
    panelBody.innerHTML = config.render();
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");

    nav.querySelectorAll(".nav-icon").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.panel === name);
    });
  }

  nav.addEventListener("click", (event) => {
    const button = event.target.closest("[data-panel]");
    if (!button) {
      return;
    }

    openPanel(button.dataset.panel);
  });

  panel.addEventListener("click", (event) => {
    const closeButton = event.target.closest("[data-panel-close]");
    if (closeButton) {
      closePanel();
      return;
    }

    const action = event.target.closest("[data-panel-action]");
    if (!action) {
      return;
    }

    const actionName = action.dataset.panelAction;

    if (actionName === "toggle-focus") {
      state.focusMode = !state.focusMode;
      applyBodyModes();
      openPanel("focus");
      return;
    }

    if (actionName === "toggle-globe") {
      state.compactGlobe = !state.compactGlobe;
      applyBodyModes();
      openPanel("settings");
      return;
    }

    if (actionName === "toggle-grid") {
      state.hideGrid = !state.hideGrid;
      applyBodyModes();
      openPanel("settings");
      return;
    }

    if (actionName === "refresh") {
      window.location.reload();
    }
  });

  document.addEventListener("missions:updated", (event) => {
    state.tasks = event.detail.tasks ?? [];
    if (state.activePanel === "timeline") {
      openPanel("timeline");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closePanel();
    }
  });

  applyBodyModes();
}
