import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-full border font-heading font-semibold whitespace-nowrap no-underline transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out outline-none select-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground shadow-soft hover:bg-primary-hover hover:shadow-lift hover:-translate-y-0.5",
        outline:
          "border-foreground/20 bg-background text-foreground hover:border-foreground/40 hover:bg-surface",
        secondary: "border-transparent bg-surface text-foreground hover:bg-border",
        ghost: "border-transparent text-foreground hover:bg-surface",
        navy: "border-transparent bg-foreground text-white hover:bg-[#2B4A5E]",
        link: "border-transparent rounded-sm px-0 text-accent-text underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-6 text-[16px]",
        sm: "h-11 px-5 text-[15px]",
        lg: "h-14 px-8 text-[17px]",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
