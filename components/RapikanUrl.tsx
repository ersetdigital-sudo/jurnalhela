"use client";

import { useEffect } from "react";
import { ambilSumber } from "@/lib/daftar";

// Simpan ?src= ke sessionStorage, lalu buang ?src=/?utm_source= dan #hash dari address bar
// supaya link yang dibagikan/di-copy pengunjung tetap bersih.
export default function RapikanUrl() {
  useEffect(() => {
    ambilSumber();
    const rapikan = () => {
      const u = new URL(window.location.href);
      u.searchParams.delete("src");
      u.searchParams.delete("utm_source");
      const bersih = u.pathname + u.search;
      if (bersih !== window.location.pathname + window.location.search || window.location.hash) {
        window.history.replaceState(null, "", bersih);
      }
    };
    rapikan();
    // Klik #mulai / #tanya: biarkan browser scroll dulu, baru hash-nya dibuang.
    const onHash = () => setTimeout(rapikan, 0);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return null;
}
