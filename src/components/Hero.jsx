// import React, { useEffect, useRef } from 'react'
// import { SiMongodb, SiReact, SiExpress } from "react-icons/si";
// import { FaNode } from "react-icons/fa";
// import { useHoverCursor } from '../hooks/useHoverCursor';
// import { useGSAP } from '@gsap/react';
// import gsap from 'gsap';
// const Hero = ({ cursorRef }) => {
//     const heroHeadingRef = useRef(null)
//     const heroParagraphRef = useRef(null)
//     const reactIconRef = useRef(null)
//     const expressIconRef = useRef(null)
//     const mongoIconRef = useRef(null)
//     const nodeIconRef = useRef(null)
//     useHoverCursor(cursorRef, [heroHeadingRef, heroParagraphRef, reactIconRef, expressIconRef, mongoIconRef, nodeIconRef])


//     useGSAP(() => {
//         gsap.to(reactIconRef.current, {
//             rotate: 360,
//             repeat: -1,
//             duration: 5,
//             ease: "linear"
//         })



//         const tl = gsap.timeline();
//         tl.from(heroHeadingRef.current, {
//             opacity: 0,
//             y: 100,
//             ease: "expo.out"
//         })

//         tl.from(heroParagraphRef.current, {
//             opacity: 0,
//             y: 100,
//             ease: "expo.out"
//         }, "-=0.3")

//     })

//     return (
//         <div className='w-full min-h-[900px] overflow-hidden'>
//             <div className='p-4 flex h-full flex-col gap-10 md:flex-row max-w-[1280px] mt-[18vh] md:mt-[30vh] mx-auto '>
//                 <div className='px-5'>
//                     <div className='overflow-clip'>
//                         <h1 ref={heroHeadingRef} className='select-none cursor-none' style={{ fontSize: "clamp(2rem, 6vw, 6.5rem)" }} >Gurpreet Singh</h1>
//                     </div>
//                     <div className='overflow-clip'>
//                         <p ref={heroParagraphRef} className='select-none text-justify cursor-none' style={{ fontSize: "clamp(1rem, 1.4vw, 1.6rem)" }}>I am a full stack web developer with expeirence in freelancing projects. I have expertise in creating responsive web applications & solving real world problems with both frontend and backend technologies.</p>
//                     </div>
//                 </div>
//                 <div className='md:-mt-[8vh]'>
//                     <div className='flex gap-4 justify-around'>
//                         {/* r1 */}
//                         <div className='p-4 '>
//                             <SiReact ref={reactIconRef} className='size-[90px] md:size-[120px] cursor-none text-[#61DBFB]  ' />
//                         </div>
//                         <div className='p-4 '>
//                             <SiExpress ref={expressIconRef} className='size-[90px] md:size-[120px] cursor-none text-zinc-900' />
//                         </div>
//                     </div>
//                     <div className='flex gap-4 justify-around'>
//                         {/* r2 */}
//                         <div className='p-4 '>
//                             <SiMongodb ref={mongoIconRef} className='size-[90px] md:size-[120px] cursor-none text-[#00ED64]' />
//                         </div>
//                         <div className='p-4'>
//                             <FaNode ref={nodeIconRef} className='size-[90px] md:size-[120px] cursor-none text-[#303030] ' />
//                         </div>
//                     </div>
//                 </div>
//             </div>

//         </div>
//     )
// }

// export default Hero

import React, { useRef } from 'react'
import { SiMongodb, SiReact, SiExpress } from "react-icons/si";
import { FaNode } from "react-icons/fa";
import { useHoverCursor } from '../hooks/useHoverCursor';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Hero = ({ cursorRef }) => {
  const heroHeadingRef = useRef(null)
  const heroParagraphRef = useRef(null)
  const reactIconRef = useRef(null)
  const expressIconRef = useRef(null)
  const mongoIconRef = useRef(null)
  const nodeIconRef = useRef(null)

  useHoverCursor(cursorRef, [
    heroHeadingRef,
    heroParagraphRef,
    reactIconRef,
    expressIconRef,
    mongoIconRef,
    nodeIconRef
  ])

  useGSAP(() => {
    gsap.to(reactIconRef.current, {
      rotate: 360,
      repeat: -1,
      duration: 5,
      ease: "linear"
    })

    const tl = gsap.timeline()
    tl.from(heroHeadingRef.current, {
      opacity: 0,
      y: 100,
      ease: "expo.out"
    })
    .from(heroParagraphRef.current, {
      opacity: 0,
      y: 100,
      ease: "expo.out"
    }, "-=0.3")
  })

  return (
    <div className='w-full h-screen overflow-hidden flex items-center'>
      <div className='flex flex-col text-center md:text-left md:flex-row justify-between items-center gap-12 md:gap-24 max-w-[1280px] mx-auto px-6'>
        
        {/* TEXT SECTION */}
        <div className='flex-1 space-y-6'>
          <div className='overflow-hidden'>
            <h1
              ref={heroHeadingRef}
              className='select-none cursor-none text-nowrap font-semibold leading-tight'
              style={{ fontSize: "clamp(2rem, 6vw, 6.5rem)" }}
            >
              Gurpreet Singh
            </h1>
          </div>
          <div className='overflow-hidden'>
            <p
              ref={heroParagraphRef}
              className='select-none cursor-none text-justify text-gray-800 leading-relaxed'
              style={{ fontSize: "clamp(1rem, 1.4vw, 1.6rem)" }}
            >
              I am a full stack web developer with experience in freelancing projects. I have expertise in creating responsive web applications & solving real world problems with both frontend and backend technologies.
            </p>
          </div>
        </div>

        {/* ICON SECTION */}
        <div className='flex-1 grid grid-cols-2 gap-8 place-items-center'>
          <SiReact
            ref={reactIconRef}
            className='size-[100px] md:size-[130px] cursor-none text-[#61DBFB]'
          />
          <SiExpress
            ref={expressIconRef}
            className='size-[100px] md:size-[130px] cursor-none text-zinc-900'
          />
          <SiMongodb
            ref={mongoIconRef}
            className='size-[100px] md:size-[130px] cursor-none text-[#00ED64]'
          />
          <FaNode
            ref={nodeIconRef}
            className='size-[100px] md:size-[130px] cursor-none text-[#303030]'
          />
        </div>
      </div>
    </div>
  )
}

export default Hero
