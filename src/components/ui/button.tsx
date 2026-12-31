import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "group/btn inline-flex min-h-12 select-none items-center justify-center gap-2.5 rounded-full px-7 text-[0.95rem] font-semibold leading-tight transition-[background-color,color,border-color,transform] duration-300 ease-out-soft active:scale-[0.98] disabled:opacity-55 disabled:active:scale-100 [&_svg]:size-[1.1em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        gold: "bg-gold-light text-emerald-dark hover:bg-white",
        emerald: "bg-emerald text-white hover:bg-forest",
        wine: "bg-burgundy text-cream hover:bg-wine",
        outline: "border border-current/35 hover:border-current hover:bg-current/[0.06]",
        quiet: "rounded-none px-0 underline decoration-current/30 underline-offset-[6px] hover:decoration-current",
      },
      size: { md: "", sm: "min-h-11 px-5 text-sm", lg: "min-h-14 px-8" },
    },
    defaultVariants: { variant: "emerald", size: "md" },
  },
);

export function Button({
  className, variant, size, asChild, type, ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp type={asChild ? undefined : (type ?? "button")} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

/** A round seat for the icon at the end of a lead button. Pair it with `pr-2` on the button. */
export function ButtonSeat({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-hidden className={cn("grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-out-soft group-hover/btn:translate-x-0.5", className)} {...props} />;
}
