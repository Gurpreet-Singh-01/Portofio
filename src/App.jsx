import React, { useRef } from "react"
import Hero from "./components/Hero"
import { useHoverCursor } from "./hooks/useHoverCursor";
import Navbar from "./components/common/navbar/Navbar";
import ProjectListing from "./components/ProjectListing";
import Skills from "./components/Skills";
const App = () => {

  

  const cursorRef = useRef(null);
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
  useHoverCursor(cursorRef)

  return (
    <div className="relative ">
      {!isTouchDevice && (
        <div
          ref={cursorRef}
          id="cursor"
          className='h-[40px] w-[40px] select-none rounded-full pointer-events-none fixed z-[9] border-1'
        ></div>
      )}
      
        <Navbar cursorRef={cursorRef} />
        <Hero cursorRef={cursorRef} />
        <ProjectListing cursorRef={cursorRef}/>
        <Skills/>
    </div>
  )
}
export default App


