import { clsx,ClassValue } from "clsx"
import { Dispatch, SetStateAction } from "react";
import { twMerge } from "tailwind-merge"

export const cn = (...inputs: ClassValue[]) => {
    return twMerge(clsx(inputs));
} 

export const displayString = (setValue: Dispatch<SetStateAction<string>> , str: string, speed: number) => {
    return new Promise<void>(resolve => {
        let index = 0;

        const interval = setInterval(() => {
            if (index < str.length){
                const ch = str.charAt(index);
                setValue(prev => prev.slice(0,prev.length - 1) + ch + '|');
                index++;
            }
            else {
                setValue(prev => prev.slice(0,prev.length - 1));
                clearInterval(interval);
                resolve();
            }
        },speed);
    });
}