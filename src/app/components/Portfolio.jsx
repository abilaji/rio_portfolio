'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'

const projects = [
  {
    title: 'E-wallet of SPE',
    category: 'App Design',
    desc: 'Improving the conversion rate of the Prakerja course purchase.',
    image: '/work/school.png',
    link: 'https://www.figma.com/design/Unqi6dqng6O7st9DYNj8eo/VOKRAF?node-id=1-2&t=tY2ydUz8rAanNKiY-1',
  },
  {
    title: 'Travel Booking Platform',
    category: 'Dashboard',
    desc: 'A clean dashboard for real-time business monitoring with clear data visualization and structured insights.',
    image: '/work/dashboard.png',
    link: 'https://dribbble.com/shots/22782656-Dashboard-CRM?utm_source=Clipboard_Shot&utm_campaign=abilaji&utm_content=Dashboard%20CRM&utm_medium=Social_Share',
  },
  {
    title: 'Agency Landing Page',
    category: 'Landingpage',
    desc: 'A clean and modern landing page designed for an IoT tracking company.',
    image: '/work/tracking.png',
    link: 'https://dribbble.com/shots/22900203-GPS-Tracking-Website-Page?utm_source=Clipboard_Shot&utm_campaign=abilaji&utm_content=GPS%20Tracking%20Website%20Page&utm_medium=Social_Share&utm_source=Clipboard_Shot&utm_campaign=abilaji&utm_content=GPS%20Tracking%20Website%20Page&utm_medium=Social_Share',
  },
  {
    title: 'Food Delivery App',
    category: 'App Design',
    desc: 'A modern food ordering experience with real-time tracking and smooth checkout.',
    image: '/work/food-dev.png',
    link: 'https://dribbble.com/shots/23041596-Mobile-App-Food-Delivery?utm_source=Clipboard_Shot&utm_campaign=abilaji&utm_content=Mobile%20App%20Food%20Delivery&utm_medium=Social_Share',
  },
]

const tabs = ['All', 'App Design', 'Dashboard', 'Landingpage']

const categoryColors = {
  'App Design': 'text-accent',
  'Dashboard': 'text-accent-2',
  'Landingpage': 'text-accent-3',
}

function ProjectCard({ project }) {
  return (
    <div className="group flex-shrink-0 w-[280px] sm:w-auto rounded-2xl overflow-hidden border border-border bg-card hover:border-accent/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/5">
      {/* Image */}
      <div className="relative w-full h-48 overflow-hidden bg-surface">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.parentElement.classList.add('fallback-bg')
          }}
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <span className={`font-display font-bold text-base ${categoryColors[project.category] || 'text-accent'}`}>
          {project.category}
        </span>
        <p className="font-body text-xs text-text-2 leading-relaxed mt-1.5 mb-3 line-clamp-2">
          {project.desc}
        </p>
        <a
          href={project.link}
          target="_blank"
          className="inline-flex items-center gap-1 font-body text-xs text-text-2 hover:text-accent transition-colors"
        >
          View More
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('All')
  const cardRefs = useRef([])

  const filtered = activeTab === 'All'
    ? projects
    : projects.filter((p) => p.category === activeTab)

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, filtered.length)

    const observers = cardRefs.current.map((ref, i) => {
      if (!ref) return null
      ref.style.transitionDelay = `${i * 0.1}s`
      ref.classList.remove('animate-in')

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            ref.classList.add('animate-in')
            observer.disconnect()
          }
        },
        { threshold: 0.1 }
      )
      observer.observe(ref)
      return observer
    })

    return () => observers.forEach((obs) => obs?.disconnect())
  }, [filtered])

  return (
    <section id="portfolio" className="py-20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-2/5 rounded-full blur-[120px]" />

      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">

          {/* Left: Title */}
          <div>
            <p className="font-body text-sm text-text-2 mb-2">Some Of My Recent Work</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-text">
              My Portfolio
            </h2>
          </div>

          {/* Right: Tabs + Arrows */}
          <div className="flex items-center gap-3 flex-wrap">
            {/* Tab pills */}
            <div className="flex items-center gap-1 p-1 rounded-full border border-border bg-surface flex-wrap">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full font-display font-semibold text-xs transition-all duration-200 ${activeTab === tab
                    ? 'bg-gradient-btn text-bg shadow-sm'
                    : 'text-text-2 hover:text-text'
                    }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Arrow nav */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => {
                  document.getElementById('portfolio-scroll')?.scrollBy({ left: -300, behavior: 'smooth' })
                }}
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-text-2 hover:border-accent/40 hover:text-accent transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => {
                  document.getElementById('portfolio-scroll')?.scrollBy({ left: 300, behavior: 'smooth' })
                }}
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-text-2 hover:border-accent/40 hover:text-accent transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Grid — desktop | horizontal scroll — mobile */}
        <div
          id="portfolio-scroll"
          className="flex md:grid md:grid-cols-2 xl:grid-cols-4 gap-5 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-hide snap-x snap-mandatory md:snap-none"
        >
          {filtered.map((project,i) => (
            <div
              key={project.title}
              ref={(el) => (cardRefs.current[i] = el)}
              className="snap-start slide-in-right"
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* Dribbble link */}
        <div className="mt-10 text-center">
          <a
            href="https://dribbble.com/abilaji"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-sm text-text-2 hover:text-accent transition-colors"
          >
            Discover more on Dribbble
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}