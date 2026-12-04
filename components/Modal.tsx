import type { ReactNode } from "react";
import { IconX } from "@tabler/icons-react";

export function Modal({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <button className="modal-close" onClick={onClose} aria-label="Закрити"><IconX size={18} /></button>
      {children}
    </section>
  </div>;
}
