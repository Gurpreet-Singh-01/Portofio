import React from 'react'
import { FaExternalLinkAlt } from 'react-icons/fa'

const Projects = ({ index, project, setModal }) => {
    return (
        <div
            onMouseEnter={() => setModal({ active: true, index })}
            onMouseLeave={() => setModal({ active: false, index })}
            className="project-item flex w-full justify-between items-center py-12 px-24 border-t border-gray-300 cursor-pointer transition-all duration-200 hover:opacity-50 last:border-b [&:hover>h2]:-translate-x-[10px] [&:hover>p]:translate-x-[10px]"
        >
            <h2 className="text-6xl font-normal m-0 transition-all duration-400" >{project.title}</h2>
            <p className="transition-all  duration-400 font-light"><a href={project.live} target='_blank'><FaExternalLinkAlt /></a></p>
        </div>
    )
}

export default Projects