import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils" 

const buttonVariants = cva(
    "cursor-pointer w-max rounded-sm text-sm shadow-black shadow-sm transition-all duration-200",
    {
        variants: {
            variant: {
                default: "text-white bg-black hover:bg-black/90",
                light: "text-black bg-white hover:bg-gray-300/90",
                ghost: "text-sky-300 bg-slate-800 hover:bg-slate-800/90",
                neon: "text-lime-400 bg-black border border-lime-400 drop-shadow-[0_0_2px_#a3e635] hover:drop-shadow-[0_0_4px_#a3e635] shadow-none",
                link: "text-blue-700 bg-white shadow-black hover:bg-white/80 rounded-none",
                danger: "bg-white text-red-600 hover:text-white hover:bg-red-600" 
            },
            size: {
                default: "h-9 px-4 py-2",
                sm: "text-sm h-8 px-3",
                lg: "text-lg h-10 px-6", 
            }
        },
        defaultVariants: {
            variant: "default",
            size: "sm",
        },
    }
)

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>,VariantProps<typeof buttonVariants> {};

export const Button = ({ className, variant, size, ...props }: ButtonProps) => (
        <button
            className={cn(buttonVariants({ variant, size, className }))}
            { ...props }
        />
)