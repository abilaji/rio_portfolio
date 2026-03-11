'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'

export default function Hero() {
  const roles = ['UI/UX Designer', 'Web Designer']
  const [displayed, setDisplayed] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    const speed = isDeleting ? 60 : 100

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayed(current.slice(0, charIndex + 1))
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1500)
        } else {
          setCharIndex((c) => c + 1)
        }
      } else {
        setDisplayed(current.slice(0, charIndex - 1))
        if (charIndex - 1 === 0) {
          setIsDeleting(false)
          setRoleIndex((r) => (r + 1) % roles.length)
          setCharIndex(0)
        } else {
          setCharIndex((c) => c - 1)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, roleIndex])

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-grid">
      {/* Background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-glow-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-2/10 rounded-full blur-[120px] animate-glow-pulse animate-delay-500" />

      {/* Decorative orbit ring */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-10 border border-accent/30 rounded-full hidden lg:block" style={{ right: '-200px' }} />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[450px] h-[450px] opacity-10 border border-accent-2/30 rounded-full hidden lg:block" style={{ right: '-125px' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-2 pb-6 w-full">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          {/* Left: Text */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface mb-8 animate-fade-up animation-fill-both">
              <span className="w-2 h-2 bg-accent-3 rounded-full animate-pulse" />
              <span className="font-mono text-xs text-text-2 tracking-wider uppercase">Available for work</span>
            </div>

            <h1 className="font-display text-2xl md:text-6xl xl:text-6xl font-bold leading-tight mb-6 animate-fade-up animation-fill-both animate-delay-100">
              <span className="text-gradient">
                {displayed}
                <span className="inline-block w-[3px] h-[1em] bg-accent ml-1 align-middle animate-pulse" />
              </span>
            </h1>

            <p className="font-body text-text-2 text-lg leading-relaxed max-w-lg mb-10 animate-fade-up animation-fill-both animate-delay-200">
              Delivering the best user experience to achieve your business goals.
              5 years of crafting interfaces that users love.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-20 animate-fade-up animation-fill-both animate-delay-300">

              <a href="https://drive.google.com/uc?export=download&id=1SDSlIk_ywioUivNI6uS9bHPtoPXerQqh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 border border-border text-text font-display font-semibold text-sm rounded-full hover:border-accent/50 hover:text-accent transition-all duration-200 hover:scale-105 active:scale-95"
              >
                Download My CV
                <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 18">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 1v11m0 0 4-4m-4 4L4 8m11 4v3a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-3" />
                </svg>
              </a>


              <a href="#portfolio"
                className="group flex items-center justify-center gap-3 w-full sm:w-auto px-7 py-3.5 bg-gradient-btn text-bg font-display font-semibold text-sm rounded-full hover:bg-accent/90 transition-all duration-200 hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-accent/25"
              >
                View Portfolio
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-12 animate-fade-up animation-fill-both animate-delay-400">
              {[
                { num: '5+', label: 'Years Exp.' },
                { num: '30+', label: 'Projects' },
                { num: '20+', label: 'Happy Clients' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display font-bold text-4xl text-text">{stat.num}</p>
                  <p className="font-body text-xs text-text-4 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div className="hidden lg:flex items-center justify-center animate-fade-up animation-fill-both animate-delay-200">
            <div className="relative">
              {/* Main card with real photo */}
              <div className="relative w-80 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                {/* Background image */}
                <Image
                  src="/profil.png"
                  alt="Rio Abilaji"
                  width={320}
                  height={480}
                  className="w-full h-auto block"
                  priority
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />

              {/* Floating badge — left */}
              <div className="absolute -left-16 top-12 animate-float animation-fill-both">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface border border-border shadow-xl">
                  <img src="/icons/figma.png" alt="About Me" className="w-5 h-5 md:w-6 md:h-6" />
                  <div>
                    <p className="font-display font-semibold text-xs text-text">Figma Expert</p>
                    <p className="font-mono text-xs text-text-2">Product Designer</p>
                  </div>
                </div>
              </div>

              {/* Floating badge — right bottom */}
              <div className="absolute -right-16 bottom-20 animate-float animation-fill-both animate-delay-300">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface border border-border shadow-xl">
                  <span className="text-lg">⭐</span>
                  <div>
                    <p className="font-display font-semibold text-xs text-text">5.0 Rating</p>
                    <p className="font-mono text-xs text-text-2">Client Reviews</p>
                  </div>
                </div>
              </div>

              {/* Floating badge — right top */}
              <div className="absolute -right-12 top-8 animate-float animation-fill-both animate-delay-500">
                <div className="px-3.5 py-2 rounded-xl bg-accent/10 border border-accent/20 backdrop-blur-sm">
                  <p className="font-mono text-xs text-accent font-medium">5yr+ Experience</p>
                </div>
              </div>

              {/* Glow behind card */}
              <div className="absolute inset-0 -z-10 rounded-3xl bg-accent-2/20 blur-3xl scale-75 translate-y-4" />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in animation-fill-both animate-delay-800">
          <p className="hidden md:block font-mono text-xs text-muted tracking-widest uppercase">Scroll</p>
          <div className="w-px h-10 bg-gradient-to-b from-muted/50 to-transparent" />
        </div>
      </div>
    </section>
  )
}
