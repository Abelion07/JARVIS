import supabase from "../services/supabase.js";

export default async function getWinner() {
  const { data, error } = await supabase
    .from("nyertes")
    .select("*")
    .order("id", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error("Supabase query failed:", error);

    return {
      status: "Error",
      date: new Date().toLocaleDateString("hu-HU"),
      winner: "Lekerdezes sikertelen",
    };
  }

  return {
    status: "Connected",
    date: data?.date ?? new Date().toLocaleDateString("hu-HU"),
    winner: data?.nyertesnev ?? "Nincs adat",
  };
}
