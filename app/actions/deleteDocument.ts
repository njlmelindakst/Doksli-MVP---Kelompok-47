"use server";

import { supabase } from "@/lib/supabase";

/**
 * Task 4 — Server Action untuk delete
 * Dipanggil oleh useOptimistic di DocumentList.tsx
 * UI sudah diupdate secara instan SEBELUM fungsi ini selesai.
 */
export async function deleteDocument(id: string): Promise<void> {
  const { error } = await supabase
    .from("documents")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Delete error:", error.message);
    throw new Error("Gagal menghapus dokumen.");
  }
}
