import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useEffect, useRef } from 'react'

const Modal = ({ modal, projects }) => {
  const { active, index } = modal;
  const modalContainer = useRef(null)

  useGSAP(() => {
    if (active) {
      gsap.to(modalContainer.current, {
        scale: 1,
        x: "-30%",
        y: "-30%",
        ease: 'power3.inOut'
      })
    } else {
      gsap.to(modalContainer.current, {
        scale: 0,
        x: '-30%',
        y: '-30%',
        ease: 'power3.out'
      })
    }
  }, { dependencies: [active] })


  useEffect(() => {
    const xMoveContainer = gsap.quickTo(modalContainer.current, 'left', { duration: 0.08, ease: 'power3' });
    const yMoveContainer = gsap.quickTo(modalContainer.current, 'top', { duration: 0.08, ease: 'power3' });
    const handleMouseMove = (e) => {
      const { pageX, pageY } = e;
      xMoveContainer(pageX);
      yMoveContainer(pageY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [])

  useGSAP(() => {
    gsap.to('.modalSlider', {
      top: `${index * -100}%`,
      duration: 0.05,
      ease: 'power3.inOut'
    });
  }, { dependencies: [index] });

  return (
    <div
      ref={modalContainer}
      className="h-[350px] w-[400px] absolute overflow-hidden pointer-events-none flex items-center justify-center z-[10]"
      style={{ transform: 'translate(-50%, -50%) scale(0)' }}
    >
      <div className="modalSlider h-full w-full absolute transition-top duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]">
        {projects.map((project, idx) => (
          <div
            key={`modal_${idx}`}
            className=" h-full w-full flex items-center justify-center"
          >
            <img
              src={project.src}
              width={300}
              alt="project"
              className="h-auto"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Modal