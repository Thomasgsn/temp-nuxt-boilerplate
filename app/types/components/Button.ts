export interface BaseButtonProps {
  variant?: "default" | "primary" | "secondary" | "outline" | "ghost";
  color?: string;
  borderRadius?: string | false;
  borderWidth?: string | false;
  size?: "default" | "fit" | "full-width" | "squared";
  hoverEffect?: "grow" | "shrink" | "underline" | "animated-underline" | "opacity" | undefined;
  label?: string;
  tag?: "button" | "NuxtLink" | "summary" | "a";
  to?: string;
  target?: "_blank" | "_self" | "_top" | "_parent";
  type?: "button" | "submit";
  disabled?: boolean;
  gap?: string | false;
  ariaLabel?: string;

  icon?: string | undefined;
  iconColor?: string;
  iconSize?: number;
  iconPosition?: "top" | "left" | "bottom" | "right";
}
