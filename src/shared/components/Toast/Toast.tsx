import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { CheckCircle2, Sparkles, Info, X } from "lucide-react";
import { toastListeners, type ToastItem, type ToastListener } from "./toastStore";

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const handleToast: ToastListener = (toast) => {
      setToasts((prev) => [...prev, toast]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, 4200);
    };

    toastListeners.add(handleToast);
    return () => {
      toastListeners.delete(handleToast);
    };
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-40px)] pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const isSuccess = toast.variant === "success";
          const isComingSoon = toast.variant === "coming-soon";

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
              transition={{ type: "spring", stiffness: 450, damping: 30 }}
              className="pointer-events-auto relative overflow-hidden rounded-2xl border border-border/80 bg-card/95 p-4 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] backdrop-blur-xl"
            >
              {/* Subtle top accent gradient line */}
              <div
                className={`absolute inset-x-0 top-0 h-1 ${
                  isSuccess
                    ? "bg-gradient-to-r from-emerald-500 to-teal-400"
                    : isComingSoon
                      ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                      : "bg-gradient-to-r from-primary to-indigo-500"
                }`}
              />

              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl ${
                    isSuccess
                      ? "bg-emerald-500/15 text-emerald-500"
                      : isComingSoon
                        ? "bg-purple-500/15 text-purple-400"
                        : "bg-primary/15 text-primary"
                  }`}
                >
                  {isSuccess ? (
                    <CheckCircle2 className="h-4.5 w-4.5" />
                  ) : isComingSoon ? (
                    <Sparkles className="h-4.5 w-4.5" />
                  ) : (
                    <Info className="h-4.5 w-4.5" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-bold text-ink leading-tight">{toast.title}</h4>
                  {toast.description && (
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      {toast.description}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => removeToast(toast.id)}
                  aria-label="Dismiss"
                  className="rounded-lg p-1 text-muted-foreground/60 transition-colors hover:bg-surface hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
