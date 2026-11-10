export interface BaseModalProps {
  isOpen?: boolean;
  ariaLabel?: string;
  position?: "top" | "bottom" | "left" | "right" | "center";
  overlay?: "black" | "darker" | "dark" | "medium" | "light" | "none";
}
