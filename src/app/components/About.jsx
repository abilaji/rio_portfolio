'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'


const tools = [
  { name: 'Figma', icon: '/icons/figma.png' },
  { name: 'Notion', icon: '/icons/notion.png' },
  { name: 'Slack', icon: '/icons/slack.png' },
  { name: 'GitHub', icon: '/icons/github.png' },
  { name: 'HTML5', icon: '/icons/html.png' },
  { name: 'JavaScript', icon: '/icons/javascript.png' },
  { name: 'CSS3', icon: '/icons/css.png' },
]

const achievements = [
  {
    image: '/img-spe.png',
    title: 'E-wallet of SPE',
    desc: 'A digital wallet concept to make it easier for users to make payment transactions.',
    link: '#',
  },
]

export default function About() {
  const sectionRefs = useRef([])

  useEffect(() => {
    const observers = sectionRefs.current.map((ref) => {
      if (!ref) return null
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            ref.classList.add('animate-in')
            observer.disconnect()
          }
        },
        { threshold: 0.15 }
      )
      observer.observe(ref)
      return observer
    })
    return () => observers.forEach((obs) => obs?.disconnect())
  }, [])

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section label */}
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-xs text-accent-3 tracking-widest uppercase">01 — About</span>
          <span className="flex-1 h-px bg-border max-w-xs" />
        </div>

        {/* ── ABOUT ME ── */}
        <div 
        ref={(el) => (sectionRefs.current[0] = el)}
        className="fade-up-section grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-6 md:gap-8 items-start mb-16 md:mb-32">

          {/* Left */}
          <div className="relative">
            <div className="flex items-center gap-2 mb-2 md:mb-4">
              <img src="/users.svg" alt="About Me" className="w-5 h-5 md:w-6 md:h-6" />
              <span className="font-display text-accent text-lg md:text-xl font-semibold">About Me</span>
            </div>
            <p className="hidden md:block font-display font-bold text-[160px] leading-none select-none -mt-4"
              style={{
                background: 'linear-gradient(180deg, #0f2a4a 0%, #080c14 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              01
            </p>
          </div>

          {/* Right */}
          <div className="pt-0 md:pt-2 -mt-6 md:mt-0">
            <p className="font-body text-text-2 text-sm md:text-base leading-relaxed mb-4">
              A UI/UX Designer with 5 years of experience, and I bring
              a proven track record of problem-solving and strong
              team coordination.
            </p>
            <p className="font-body text-text-2 text-sm md:text-base leading-relaxed">
              My expertise lies in crafting innovative design solutions
              that elevate user experience while maintaining
              aesthetic appeal.
            </p>
          </div>
        </div>

        {/* ── DESIGN ACHIEVEMENTS ── */}
        <div 
        ref={(el) => (sectionRefs.current[1] = el)}
        className="fade-up-section grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-6 md:gap-8 items-start mb-16 md:mb-32">

          {/* Left */}
          <div className="relative">
            <div className="flex items-center gap-2 mb-2 md:mb-4">
              <img src="/star.svg" alt="Design Achievements" className="w-5 h-5 md:w-6 md:h-6" />
              <span className="font-display text-accent text-lg md:text-xl font-semibold">Design Achievements</span>
            </div>
            <p className="hidden md:block font-display font-bold text-[160px] leading-none select-none -mt-4"
              style={{
                background: 'linear-gradient(180deg, #0f2a4a 0%, #080c14 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              02
            </p>
          </div>

          {/* Right */}
          <div className="pt-0 md:pt-2 -mt-6 md:mt-0">
            {achievements.map((item) => (
              <div key={item.title}>
                <div className="rounded-2xl overflow-hidden mb-5 border border-border">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto block"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                </div>

                <h3 className="font-display font-bold text-2xl md:text-3xl text-gradient mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-text-2 text-sm leading-relaxed mb-3">
                  {item.desc}
                </p>

                <a
                  href="https://medium.com/@abilaji96/ui-ux-case-study-payment-gateway-of-spe-wallet-bbf4636ce1dc"
                  target="_blank"
                  className="inline-flex items-center gap-1.5 font-body text-sm text-text-2"
                >
                  Read{' '}
                  <span className="text-accent underline underline-offset-2 hover:text-accent/80 transition-colors">
                    case study
                  </span>
                  <svg className="w-3.5 h-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* ── TOOLS ── */}
        <div
        ref={(el) => (sectionRefs.current[2] = el)}
        className="fade-up-section grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-6 md:gap-8 items-start">

          {/* Left */}
          <div className="relative">
            <div className="flex items-center gap-2 mb-2 md:mb-4">
              <img src="/tools.svg" alt="Tools" className="w-5 h-5 md:w-6 md:h-6" />
              <span className="font-display text-accent text-lg md:text-xl font-semibold">Tools & Skills</span>
            </div>
            <p className="hidden md:block font-display font-bold text-[160px] leading-none select-none -mt-4"
              style={{
                background: 'linear-gradient(180deg, #0f2a4a 0%, #080c14 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              03
            </p>
          </div>

          {/* Right */}
          <div className="pt-0 md:pt-2 -mt-6 md:mt-0">
            <p className="font-body text-text-2 text-sm mb-6">I use as Web Designer:</p>
            <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-7 gap-3 md:gap-4">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex flex-col items-center gap-1.5 group"
                  title={tool.name}
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-surface border border-border flex items-center justify-center group-hover:border-accent/30 transition-colors overflow-hidden">
                    <img
                      src={tool.icon}
                      alt={tool.name}
                      className="w-6 h-6 md:w-7 md:h-7 object-contain"
                      onError={(e) => {
                        e.target.replaceWith(
                          Object.assign(document.createElement('span'), {
                            className: 'font-mono text-[10px] text-muted',
                            textContent: tool.name.slice(0, 2),
                          })
                        )
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}