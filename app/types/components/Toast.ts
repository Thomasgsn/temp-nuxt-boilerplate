export interface BaseToastProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

export type ToastState = "success" | "error" | "warning" | "info";

export interface Toast {
  id: string;
  message: string;
  type: ToastState;
  duration: number;
}
