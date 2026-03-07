import React, { Dispatch, SetStateAction } from 'react'
import { HiCommandLine } from "react-icons/hi2";
import { CiLight } from "react-icons/ci";
import { CiDark } from "react-icons/ci";
import { IoSettingsOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";

type ToolbarProps = {
    setView: Dispatch<SetStateAction<"cli" | "gui">>;
    darkMode: boolean;
    toggleDarkMode: () => void;
    setCommandPallete: Dispatch<SetStateAction<boolean>>;
}

const Toolbar = ({ setView, darkMode, toggleDarkMode, setCommandPallete }: ToolbarProps) => {
  return (
    <div className='fixed left-8 top-1/2 bg-yellow-100/70 border-3 height flex flex-col height-max w-max gap-4 rounded-xl transform -translate-y-1/2'>
        <div title='Command-Line Interface (Ctrl + i)' onClick={() => setView("cli")} className='p-4 hover:bg-yellow-200/60 duration-300 cursor-pointer rounded-t-xl'>
            <HiCommandLine size={36} />
        </div>
        <div onClick={() => setCommandPallete(prev => !prev)} title='Search (Ctrl + k)' className='p-4 hover:bg-yellow-200/60 duration-300 cursor-pointer'>
            <CiSearch size={36} />
        </div>
        <div onClick={toggleDarkMode} className='p-4 hover:bg-yellow-200/60 duration-300 cursor-pointer'>
            { darkMode ? <CiLight title='Set Light Mode' size={36} /> : <CiDark title='Set Dark Mode' size={36} /> }
        </div>
        <div title='Settings' className='p-4 hover:bg-yellow-200/60 duration-300 cursor-pointer rounded-b-xl'>
            <IoSettingsOutline size={36} />
        </div>
    </div>
  )
}

export default Toolbar