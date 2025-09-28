import React, { useRef, useState } from 'react'
import Projects from './Projects'
import Modal from './Modal'
import { FaExternalLinkAlt } from 'react-icons/fa';

const ProjectListing = () => {
    const [modal, setModal] = useState({ active: false, index: 0 });
    const mobileRef = useRef(null);

   
    const projects = [
        {
            title: "The Vellor",
            src: "/images/vellor.png",
            live: "https://www.thevellor.com/",
            tech: ["React", "MongoDB", "NodeJs", "Cloudinary", "Razorpay", "Redux toolkit", "Tailwind"]
        },
        {
            title: "Excellence Group",
            src: "/images/excellence.png",
            live: "https://www.excellencegroupofinstitutes.com/",
            tech: ["React", "NodeJs", "Tailwind"]

        },
        {
            title: "Razorpay UI",
            src: "/images/razorpay.png",
            live: "https://razorpay-template-clone.vercel.app/",
            tech: ["Html", "JS", "Tailwind"]

        },
    ]
    return (
        <div id='project-section' className='max-w-[1560px] mx-auto h-full'>
            <main className=" w-full min-h-[600px] hidden md:block ">
                <div>
                    {projects.map((project, index) => (
                        <Projects key={index} index={index} project={project} setModal={setModal} />
                    ))}
                </div>
            </main>

            <div ref={mobileRef} className='md:hidden  p-6 grid grid-cols-1 sm:grid-cols-2 gap-6'>

                {
                    projects.map((project, index) => (
                        <div
                            key={index}
                            className="mobile-card bg-white/5 border border-white/10 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition-transform duration-200"
                        >
                            <img
                                src={project.src}
                                alt={project.title}
                                className="w-full h-48 object-cover"
                            />

                            <div className="p-4 space-y-3">
                                <h3 className="text-lg font-semibold text-white">{project.title}</h3>

                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((t, i) => (
                                        <span
                                            key={i}
                                            className="text-xs bg-black/10 border border-white/20 text-zinc-900 px-2 py-1 rounded-full"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block mt-2 text-sm font-medium text-blue-400 hover:text-blue-300 underline underline-offset-4"
                                >
                                    Live Link <FaExternalLinkAlt className="inline ml-1 text-xs" />
                                </a>
                            </div>
                        </div>
                    ))
                }

            </div>
            <Modal modal={modal} projects={projects} />
        </div>
    )
}

export default ProjectListing

