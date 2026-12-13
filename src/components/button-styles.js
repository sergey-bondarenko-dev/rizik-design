// Общие варианты для кнопок с текстом и с одной иконкой.
export const buttonVariants = {
  primary: 'bg-primary text-primary-foreground [&:not(:disabled):hover]:bg-primary-hover',
  purchase: 'bg-purchase text-primary-foreground [&:not(:disabled):hover]:bg-purchase-hover',
  secondary: 'border border-border bg-surface text-text [&:not(:disabled):hover]:bg-background',
  ghost: 'bg-transparent text-text [&:not(:disabled):hover]:bg-background',
};

export const buttonBase = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg text-base font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60';
