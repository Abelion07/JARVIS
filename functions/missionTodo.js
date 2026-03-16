import missionCard from "../components/missionCard.js";
import {
  createMission,
  removeMission,
  updateMissionDone,
} from "../services/missions.js";

export default function initMissionTodo(initialTasks = []) {
  let tasks = initialTasks;

  function emitTasks() {
    document.dispatchEvent(
      new CustomEvent("missions:updated", {
        detail: { tasks },
      })
    );
  }

  function render() {
    const mount = document.getElementById("mission-module");
    if (!mount) {
      return;
    }

    mount.outerHTML = missionCard(tasks);
    emitTasks();
  }

  function openModal() {
    const backdrop = document.getElementById("mission-modal-backdrop");
    const input = document.querySelector('#mission-form input[name="title"]');

    if (!backdrop) {
      return;
    }

    backdrop.classList.remove("is-hidden");
    document.body.classList.add("modal-open");
    input?.focus();
  }

  function closeModal() {
    const backdrop = document.getElementById("mission-modal-backdrop");
    const form = document.getElementById("mission-form");

    if (!backdrop) {
      return;
    }

    backdrop.classList.add("is-hidden");
    document.body.classList.remove("modal-open");
    form?.reset();
  }

  document.addEventListener("click", async (event) => {
    const target = event.target.closest("[data-action]");

    if (!target) {
      if (event.target.id === "mission-modal-backdrop") {
        closeModal();
      }
      return;
    }

    const { action, taskId } = target.dataset;

    if (action === "open-modal") {
      openModal();
      return;
    }

    if (action === "close-modal") {
      closeModal();
      return;
    }

    if (action === "toggle" && taskId) {
      const currentTask = tasks.find((task) => task.id === taskId);
      if (!currentTask) {
        return;
      }

      try {
        const updatedTask = await updateMissionDone(taskId, !currentTask.done);
        tasks = tasks.map((task) => (task.id === taskId ? updatedTask : task));
        render();
      } catch (error) {
        console.error("Failed to update mission:", error);
      }
      return;
    }

    if (action === "delete" && taskId) {
      try {
        await removeMission(taskId);
        tasks = tasks.filter((task) => task.id !== taskId);
        render();
      } catch (error) {
        console.error("Failed to delete mission:", error);
      }
    }
  });

  document.addEventListener("submit", async (event) => {
    if (event.target.id !== "mission-form") {
      return;
    }

    event.preventDefault();

    const formData = new FormData(event.target);
    const title = String(formData.get("title") || "").trim();
    const due = String(formData.get("due") || "").trim();
    const priority = String(formData.get("priority") || "Normal").trim();

    if (!title) {
      return;
    }

    try {
      const newTask = await createMission({
        title,
        due,
        priority,
      });

      tasks = [newTask, ...tasks];
      render();
      closeModal();
    } catch (error) {
      console.error("Failed to create mission:", error);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });

  render();
}
