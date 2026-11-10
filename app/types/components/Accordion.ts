export interface BaseAccordionProps {
  icon?: string;
  name?: string;
  open?: boolean;
  iconSize?: number;
  iconAnimation?: "rotate-180" | "rotate-90" | "scale" | "opacity" | "none";
  disabledIconRotation?: boolean;
  summaryPadding?: string;
  hideIcon?: boolean;
  gapBetweenItems?: string;
}
