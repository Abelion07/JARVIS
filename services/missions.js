import supabase from "./supabase.js";

const TABLE_NAME = "missions";

function mapMission(row) {
  return {
    id: row.id,
    title: row.title,
    due: row.due ?? "",
    priority: row.priority ?? "Normal",
    done: Boolean(row.done),
    createdAt: row.created_at ?? null,
  };
}

export async function fetchMissions() {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select("*")
    .order("done", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw error;
  }

  return (data ?? []).map(mapMission);
}

export async function createMission(payload) {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .insert({
      title: payload.title,
      due: payload.due,
      priority: payload.priority,
      done: false,
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return mapMission(data);
}

export async function updateMissionDone(id, done) {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update({ done })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return mapMission(data);
}

export async function removeMission(id) {
  const { error } = await supabase.from(TABLE_NAME).delete().eq("id", id);

  if (error) {
    throw error;
  }
}
