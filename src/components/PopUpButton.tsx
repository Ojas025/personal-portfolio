import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative z-10 flex items-center justify-center border-2 border-black cursor-pointer whitespace-nowrap transition-transform duration-150 hover:translate-x-1.5 hover:translate-y-1 font-bold",
  {
    variants: {
      variant: {
        default: "text-black bg-white",
        ghost: "text-sky-300 bg-slate-800 border-slate-800",
        link: "text-blue-700 bg-white",
        danger: "bg-white text-red-600 border-red-600",
        green: "bg-green-100/60 border-black",
        pink: "bg-violet-100 border-black",
        blue: "bg-blue-100 border-black",
      },
      size: {
        default: "h-9 px-4 py-2 text-base",
        sm: "h-9 px-4 text-sm",
        lg: "h-12 px-6 text-lg",
        xl: "h-16 px-8 text-2xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const shadowBorderVariants: Record<string, string> = {
  default: "border-black",
  ghost: "border-slate-800",
  link: "border-blue-500",
  danger: "border-red-600",
  green: "border-black",
  pink: "border-black",
  blue: "border-black",
};

export interface PopUpButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  shadowClassName?: string;
}

export const PopUpButton = ({
  className,
  shadowClassName,
  variant = "default",
  size,
  ...props
}: PopUpButtonProps) => {
  const resolvedVariant = variant ?? "default";
  const shadowBorderClass =
    shadowBorderVariants[resolvedVariant] ?? "border-black";

  return (
    <div className="relative inline-block">
      {/* shadow tracks the button's actual rendered size, not a fixed box */}
      <div
        className={cn(
          "absolute inset-0 translate-x-1.5 translate-y-1 border-b-6 border-r-6 pointer-events-none",
          shadowBorderClass,
          shadowClassName
        )}
        aria-hidden="true"
      />
      <button
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {props.children}
      </button>
    </div>
  );
};