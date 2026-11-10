export interface BaseSliderProps {
  items?: SliderItem[];
  wholeCardLink?: boolean;
  gap?: number | false;
  leftArrow?: string;
  rightArrow?: string;
  leftPadding?: boolean;
  rightPadding?: boolean;
  arrowColor?: string;
  arrowPadding?: "smaller" | "small" | "medium" | "large" | "larger" | "none";
  arrowBackgroundColor?: string;
  arrowTextColor?: string;
  arrowHoverEffect?: "grow" | "shrink" | "underline" | "animated-underline" | "opacity" | undefined;
  allArrowLeftPosition?: boolean;
  allArrowRightPosition?: boolean;
  progressBarPosition?: "top" | "bottom";
  imageSameHeight?: number | false;
  hideProgressBar?: boolean;
  hideProgressPercentage?: boolean;
  hideImage?: boolean;
  hideTitle?: boolean;
  hideText?: boolean;
  hideArrow?: boolean;
  hideCta?: boolean;
  cardClass?: string;
  arrowClass?: string;
  imageClass?: string;
  titleClass?: string;
  textClass?: string;
  ctaClass?: string;
  disableKeyboardNavigation?: boolean;
  shuffle?: boolean;
  autoPlay?: boolean;
  autoPlayDelay?: number;
}

export interface SliderItem {
  id?: number | string;
  image?: string;
  alt?: string;
  title?: string;
  description?: string;
  ctaText?: string;
  ctaIcon?: string;
  link?: string;
  target?: "_blank" | "_self" | "_top" | "_parent";
}
