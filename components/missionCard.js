function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderTask(task) {
  const dueLabel = task.due || "No deadline";
  const statusLabel = task.done ? "Done" : task.priority || "Open";

  return `<div class="mission-item ${task.done ? "is-done" : ""}" data-task-id="${task.id}">
    <button class="mission-toggle" type="button" data-action="toggle" data-task-id="${task.id}" aria-label="Toggle task">
      ${task.done ? "●" : "○"}
    </button>
    <div class="mission-copy">
      <div class="mission-title">${escapeHtml(task.title)}</div>
      <div class="mission-meta">${escapeHtml(dueLabel)}</div>
    </div>
    <span class="tag mission-status">${escapeHtml(statusLabel)}</span>
    <button class="mission-delete" type="button" data-action="delete" data-task-id="${task.id}" aria-label="Delete task">
      ×
    </button>
  </div>`;
}

function renderEmptyState() {
  return `<div class="mission-empty">
    <p>No active missions.</p>
    <button class="mission-add-inline" type="button" data-action="open-modal">Create first task</button>
  </div>`;
}

export default function missionCard(tasks = []) {
  const orderedTasks = [...tasks].sort((a, b) => Number(a.done) - Number(b.done));

  return `<section id="mission-module">
    <div class="card mission-card lower-card">
      <div class="mission-head">
        <h3>Mission Objectives</h3>
        <button class="mission-add" type="button" data-action="open-modal">+ Add</button>
      </div>
      <div class="mission-list">
        ${orderedTasks.length ? orderedTasks.map(renderTask).join("") : renderEmptyState()}
      </div>
    </div>
    <div class="mission-modal-backdrop is-hidden" id="mission-modal-backdrop">
      <div class="mission-modal" role="dialog" aria-modal="true" aria-labelledby="mission-modal-title">
        <div class="mission-modal-head">
          <h3 id="mission-modal-title">New Mission</h3>
          <button class="mission-close" type="button" data-action="close-modal" aria-label="Close modal">×</button>
        </div>
        <form id="mission-form" class="mission-form">
          <label class="mission-field">
            <span>Task</span>
            <input type="text" name="title" maxlength="60" required placeholder="Add a mission target">
          </label>
          <label class="mission-field">
            <span>Deadline</span>
            <input type="text" name="due" maxlength="30" placeholder="Today, 18:00">
          </label>
          <label class="mission-field">
            <span>Priority</span>
            <select name="priority">
              <option value="Priority">Priority</option>
              <option value="Normal">Normal</option>
              <option value="Low">Low</option>
            </select>
          </label>
          <button class="mission-submit" type="submit">Save Mission</button>
        </form>
      </div>
    </div>
  </section>`;
}
