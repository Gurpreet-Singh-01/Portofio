import React, { useRef } from 'react'
import { useHoverCursor } from '../../../hooks/useHoverCursor'

const Navbar = ({ cursorRef }) => {

  return (
    <div className=' px-4 py-3 
    fixed top-0 left-0 w-full z-[10]
    bg-white/10 
    backdrop-blur-md 
    border-b border-white/20' >
      <div className='max-w-[1280px] mx-auto '>
        <div className='flex justify-between'>
          <h2 className='cursor-pointer' style={{ fontSize: "clamp(1rem, 2vw, 2rem)" }} >Portfolio</h2>
          <div className='flex gap-4 items-center'>
            <p className='cursor-pointer' onClick={() => {
              const projectSection = document.getElementById("project-section");
              if (projectSection) {
                const top = projectSection.getBoundingClientRect().top + window.scrollY - 150;
                window.scrollTo({ top, behavior: "smooth" });
              }
            }}>Projects</p>
            <p className='cursor-pointer' >Education</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar