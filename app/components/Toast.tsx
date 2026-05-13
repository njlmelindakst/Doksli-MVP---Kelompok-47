"use client";

import { useEffect, useState } from "react";

export type ToastType = "success" | "error" | "info";

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

export function Toast({ toasts, onRemove }: ToastProps) {
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

function ToastItem({
  toast,
  onRemove,
}: {
  toast: ToastMessage;
  onRemove: (id: string) => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Mount animation
    const showTimer = setTimeout(() => setVisible(true), 10);
    // Auto-dismiss after 3.5s
    const hideTimer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onRemove(toast.id), 300);
    }, 3500);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [toast.id, onRemove]);

  const styles = {
    success: {
      bg: "bg-green-600",
      icon: "✓",
      iconBg: "bg-green-700",
    },
    error: {
      bg: "bg-red-600",
      icon: "✕",
      iconBg: "bg-red-700",
    },
    info: {
      bg: "bg-blue-600",
      icon: "ℹ",
      iconBg: "bg-blue-700",
    },
  }[toast.type];

  return (
    <div
      className={`
        pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl
        text-white text-sm font-medium min-w-[240px] max-w-[320px]
        transition-all duration-300 ease-out
        ${styles.bg}
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
      `}
    >
      <span
        className={`
          flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center
          text-xs font-black ${styles.iconBg}
        `}
      >
        {styles.icon}
      </span>
      <span className="flex-1 leading-snug">{toast.message}</span>
      <button
        onClick={() => {
          setVisible(false);
          setTimeout(() => onRemove(toast.id), 300);
        }}
        className="flex-shrink-0 text-white/60 hover:text-white text-xs transition-colors ml-1"
        aria-label="Tutup notifikasi"
      >
        ✕
      </button>
    </div>
  );
}

// Hook helper untuk manage toasts
import { useCallback } from "react";

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((message: string, type: ToastType = "info") => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, type, message }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
}
