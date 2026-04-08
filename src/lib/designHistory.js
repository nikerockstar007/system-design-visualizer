import { supabase } from "./supabase";

export async function saveDesignToDb(prompt, design) {
  const { data, error } = await supabase
    .from("saved_designs")
    .insert([
      {
        prompt,
        title: design.title,
        design_json: design,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function fetchSavedDesigns() {
  const { data, error } = await supabase
    .from("saved_designs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function deleteSavedDesign(id) {
  const { error } = await supabase
    .from("saved_designs")
    .delete()
    .eq("id", id);

  if (error) throw error;
}