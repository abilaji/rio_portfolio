export default function CTA() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden border border-accent/20 bg-gradient-to-br from-accent/10 via-surface to-accent-2/10 p-12 md:p-16 text-center">
          {/* Background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent/10 rounded-full blur-[80px]" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-2/10 rounded-full blur-[80px]" />

          <div className="relative z-10">
            <span className="inline-block font-mono text-xs text-accent tracking-widest uppercase mb-5">Let's build together</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-text mb-4 leading-tight">
              Have an idea <span className="text-gradient">in mind?</span>
            </h2>
            <p className="font-body text-text-2 text-lg max-w-xl mx-auto mb-10">
              I will help you get the most out of it. Let's collaborate and create something extraordinary.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-bg font-display font-bold text-base rounded-full hover:bg-accent/90 transition-all duration-200 hover:scale-105 active:scale-95 shadow-xl shadow-accent/20"
            >
              Contact Me
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
