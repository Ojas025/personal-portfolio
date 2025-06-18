import React, { Dispatch, SetStateAction } from 'react'
import { Button } from './Button'

interface GUIProps {
    setView: Dispatch<SetStateAction<"cli" | "gui">>;
}


function GraphicalUserInterface({ setView }: GUIProps) {
  return (
    <div className='flex gap-4'>
        <div>Graphical User Interface</div>
        <Button onClick={() => setView("cli")}>CLI</Button> 
    </div>
  )
}

export default GraphicalUserInterface