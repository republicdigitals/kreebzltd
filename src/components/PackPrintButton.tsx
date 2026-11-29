"use client";

import { Printer } from "lucide-react";

export default function PackPrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="flex items-center gap-2 bg-black text-white text-xs font-medium px-5 py-2.5 rounded-full hover:bg-black/85 transition-colors"
    >
      <Printer size={13} strokeWidth={1.5} /> Save as PDF
    </button>
  );
}
