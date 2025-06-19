import { Theme } from "@/interfaces/cli"

export const links =  {
    github: "https://github.com/Ojas025",
    linkedin: "https://linkedin.com/deshpande-ojas",
    leetcode: "https://leetcode.com/u/Ojas025/",
}

export const themes: Record<string,Theme> = {
    "dark": {
        head: "#222222",
        body: "#000000",
        text: "#ffffff"
    },
    "light": {
        head: "#f0f0f0",
        body: "#ffffff",
        text: "#000000"
    },
    "ghost": {
        head: "#6B4CAF",
        body: "rgba(255, 255, 255, 0.1)",
        text: "#ffffff"
    },
    "frozen": {
        head: "#A3D8F4",
        body: "rgba(220, 240, 255, 0.3)",
        text: "#ffffff"
    },
}