export const buttonVariantNames = [
  "primary",
  "icon",
  "outline",
  "secondary",
  "ghost",
  "destructive",
  "link",
] as const;

export type ButtonVariant = (typeof buttonVariantNames)[number];
