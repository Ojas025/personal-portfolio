import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "bg-blue-400 w-full flex items-center justify-center border-black border-2 cursor-pointer transition-transform duration-150 hover:translate-x-1.5 hover:translate-y-1",
  {
    variants: {
      variant: {
        default: "text-black bg-white",
        ghost: "text-sky-300 bg-slate-800 border-slate-800",
        link: "text-blue-700 bg-white",
        danger: "bg-white text-red-600 border-red-600",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "text-sm h-9 px-3",
        lg: "text-lg h-10 px-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "sm",
    },
  }
);

const shadowBorderVariants: Record<string, string> = {
  default: "border-black",
  ghost: "border-slate-800",
  link: "border-blue-500",
  danger: "border-red-600",
};

export interface PopUpButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const PopUpButton = ({
  className,
  variant = "default",
  size,
  ...props
}: PopUpButtonProps) => {
    if (!variant) variant = "default";
    const shadowClass = shadowBorderVariants[variant] || "border-black";

    return (
  <div className="relative w-28 h-9">
    <div className={cn(
          "w-full h-full border-b-6 border-r-6 absolute top-1 left-1.5 pointer-events-none",
          shadowClass
        )}></div>
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {props.children}
    </button>
  </div>
)};
