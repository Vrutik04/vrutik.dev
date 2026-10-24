export type ToastVariant = "success" | "info" | "coming-soon";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
}

export type ToastListener = (toast: ToastItem) => void;
export const toastListeners = new Set<ToastListener>();

export function showToast(title: string, description?: string, variant: ToastVariant = "success") {
  const toast: ToastItem = {
    id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    title,
    description,
    variant,
  };
  toastListeners.forEach((listener) => listener(toast));
}
