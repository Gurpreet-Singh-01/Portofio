import React, { useRef, useState, useCallback, useEffect } from 'react';
import { DiMongodb } from 'react-icons/di';
import { FaCss3Alt, FaHtml5, FaJs, FaNode, FaReact, FaGithub } from 'react-icons/fa';
import { MdOutlineSettingsApplications } from 'react-icons/md';
import { RiTailwindCssFill } from 'react-icons/ri';
import { SiExpress } from 'react-icons/si';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Skills = () => {
    const skillIcons = [
        {
            skill: 'HTML',
            description: 'HTML - HyperText Markup Language',
            icon: <FaHtml5 />,
            color: '#E44D26',
            hoverBg: 'hover:bg-orange-50 hover:border-orange-300',
        },
        {
            skill: 'CSS',
            description: 'CSS - Cascading Style Sheets',
            icon: <FaCss3Alt />,
            color: '#1572B6',
            hoverBg: 'hover:bg-blue-50 hover:border-blue-300',
        },
        {
            skill: 'JavaScript',
            description: 'JavaScript - Dynamic Programming Language',
            icon: <FaJs />,
            color: '#F7DF1E',
            hoverBg: 'hover:bg-yellow-50 hover:border-yellow-300',
        },
        {
            skill: 'Tailwind CSS',
            description: 'Tailwind CSS - Utility-First CSS Framework',
            icon: <RiTailwindCssFill />,
            color: '#38BDF8',
            hoverBg: 'hover:bg-cyan-50 hover:border-cyan-300',
        },
        {
            skill: 'GSAP',
            description: 'GSAP - Professional Animation Library',
            icon: <MdOutlineSettingsApplications />,
            color: '#88CE02',
            hoverBg: 'hover:bg-green-50 hover:border-green-300',
        },
        {
            skill: 'Node.js',
            description: 'Node.js - JavaScript Runtime Environment',
            icon: <FaNode />,
            color: '#68A063',
            hoverBg: 'hover:bg-green-50 hover:border-green-300',
        },
        {
            skill: 'React',
            description: 'React - JavaScript Library for UI',
            icon: <FaReact />,
            color: '#61DAFB',
            hoverBg: 'hover:bg-blue-50 hover:border-blue-300',
        },
        {
            skill: 'Express.js',
            description: 'Express.js - Fast Node.js Web Framework',
            icon: <SiExpress />,
            color: '#333333',
            hoverBg: 'hover:bg-gray-50 hover:border-gray-400',
        },
        {
            skill: 'MongoDB',
            description: 'MongoDB - NoSQL Database',
            icon: <DiMongodb />,
            color: '#47A248',
            hoverBg: 'hover:bg-green-50 hover:border-green-300',
        },



        {
            skill: 'GitHub',
            description: 'GitHub - Version Control & Collaboration',
            icon: <FaGithub />,
            color: '#181717',
            hoverBg: 'hover:bg-gray-50 hover:border-gray-400',
        },
    ];

    const tooltipRef = useRef(null);
    const tooltipTextRef = useRef(null);
    const tooltipArrowRef = useRef(null);
    const containerRef = useRef(null);
    const [currentTooltip, setCurrentTooltip] = useState('');
    const timeoutRef = useRef(null);

    useGSAP(() => {
        if (tooltipRef.current) {
            gsap.set(tooltipRef.current, {
                opacity: 0,
                scale: 0.8,
                y: 10,
                visibility: 'hidden',
                transformOrigin: 'center bottom'
            });
        }
    }, { scope: containerRef });

    const showTooltip = useCallback((element, text) => {
        if (window.innerWidth < 768) return;

        const tooltip = tooltipRef.current;
        const tooltipText = tooltipTextRef.current;

        if (!tooltip || !tooltipText) return;

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        setCurrentTooltip(text);
        tooltipText.textContent = text;

        const rect = element.getBoundingClientRect();
        const tooltipRect = tooltip.getBoundingClientRect();

        const left = rect.left + rect.width / 2 - tooltipRect.width / 2;
        const top = rect.top - tooltipRect.height - 12;

        const finalLeft = Math.max(10, Math.min(left, window.innerWidth - tooltipRect.width - 10));

        gsap.set(tooltip, {
            left: finalLeft + 'px',
            top: top + 'px',
            visibility: 'visible'
        });

        gsap.to(tooltip, {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: 'back.out(1.7)',
            overwrite: 'auto'
        });

    }, []);

    const hideTooltip = useCallback(() => {
        const tooltip = tooltipRef.current;
        if (!tooltip) return;

        timeoutRef.current = setTimeout(() => {
            gsap.to(tooltip, {
                opacity: 0,
                scale: 0.8,
                y: 10,
                duration: 0.2,
                ease: 'power2.in',
                onComplete: () => {
                    gsap.set(tooltip, { visibility: 'hidden' });
                },
                overwrite: 'auto'
            });
        }, 50);

    }, []);

    const handleMouseEnter = useCallback((e, description) => {
        showTooltip(e.currentTarget, description);
    }, [showTooltip]);

    const handleMouseLeave = useCallback(() => {
        hideTooltip();
    }, [hideTooltip]);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    useEffect(() => {
        const handleScrollOrResize = () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
            const tooltip = tooltipRef.current;
            if (tooltip) {
                gsap.set(tooltip, { opacity: 0, visibility: 'hidden' });
            }
        };

        window.addEventListener('scroll', handleScrollOrResize, { passive: true });
        window.addEventListener('resize', handleScrollOrResize, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScrollOrResize);
            window.removeEventListener('resize', handleScrollOrResize);
        };
    }, []);

    return (
        <div ref={containerRef} className="min-h-screen bg-white py-12 flex items-center justify-center">
            <div className="relative max-w-5xl mx-auto">
                <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">My Skills</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-9 gap-y-10 px-4">
                    {skillIcons.map((skill, index) => (
                        <div
                            key={index}
                            className={`skill-icon z-[10] relative flex items-center justify-center p-4 bg-gray-100 border border-gray-200 rounded-xl shadow-sm transition-all duration-300 cursor-pointer ${skill.hoverBg}`}
                            style={{ color: skill.color }}
                            onMouseEnter={(e) => handleMouseEnter(e, skill.description)}
                            onMouseLeave={handleMouseLeave}
                        >
                            <div className="text-4xl">{skill.icon}</div>
                        </div>
                    ))}
                </div>

                <div
                    ref={tooltipRef}
                    className="fixed pointer-events-none z-50"
                    style={{ visibility: 'hidden' }}
                >
                    <div className="relative bg-gray-900 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-xl border border-gray-700">
                        {/* Tooltip Text */}
                        <span ref={tooltipTextRef} className="whitespace-nowrap">
                            {currentTooltip}
                        </span>

                        {/* Tooltip Arrow */}
                        <div
                            ref={tooltipArrowRef}
                            className="absolute top-full left-1/2 transform -translate-x-1/2"
                            style={{
                                width: 0,
                                height: 0,
                                borderLeft: '6px solid transparent',
                                borderRight: '6px solid transparent',
                                borderTop: '6px solid #1f2937'
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Skills;