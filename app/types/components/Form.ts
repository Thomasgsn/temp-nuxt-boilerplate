import type { BaseButtonProps } from "./Button";

export interface BaseFormProps {
  composition?: FormComposition;
  error?: string;
  disabled?: boolean;
  gap?: string;
  labelClass?: string;
}

export interface FormItem {
  type:
    | "slot"
    | "text"
    | "spacer"
    | "textarea"
    | "select"
    | "checkbox"
    | "radio"
    | "file"
    | "date"
    | "time"
    | "datetime-local"
    | "email"
    | "password"
    | "number"
    | "url"
    | "tel"
    | "range"
    | "color"
    | "hidden"
    | "image"
    | "reset"
    | "button"
    | "submit";
  label?: string;
  name: string;
  modelValue?: any;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  min?: number | string;
  max?: number | string;
  onClick?: () => void;
  itemClass?: string;
  error?: string;
  extraClasses?: string;
  validator?: (value: any) => boolean | string;
  infoString?: string;
  formatter?: (value: any) => string;
  accept?: string;
  multiple?: boolean;

  selectProps?: SelectProps;
  buttonProps?: BaseButtonProps;
  checkboxProps?: CheckboxProps;
  fileProps?: FileProps;
}

export interface Line {
  items: FormItem[];
  gap?: string;
  breakpoint?: "4xs" | "3xs" | "2xs" | "xs" | "s" | "m" | "l" | "xl" | "2xl" | "3xl" | "4xl";
}

export interface FormComposition {
  lines: Line[];
  width?: "full-width" | "fit";
  position?: "centered" | "left" | "right";
}

// Custom fields

export interface CheckboxProps {
  options: { label: string; value: number | string }[];
  singleSelection?: boolean;
}

export interface FileEntry {
  name: string;
  blob: Blob;
}

export interface FileProps {
  accept?: string;
  multiple?: boolean;
}

export interface SelectProps {
  options: { label: string; value: number | string }[];
}
