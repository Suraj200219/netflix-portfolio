"use client"

import { Github, Linkedin, Mail, FileText } from "lucide-react"

export default function Hero() {
  const handleResumeClick = () => {
    window.location.href = "/resume"
  }

  const handleContactClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-card to-background py-20 md:py-32 min-h-screen flex items-center justify-center"
    >
      {/* Background Video */}
      <video autoPlay muted loop className="absolute inset-0 w-full h-full object-cover opacity-10">
        <source
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ferrari_respects_Ken_Hats_off_scene_Hd_Ford_vs_Ferrari_meme_Template_1080p60%20%28online-video-cutter.com%29-zxrGUHuEbUjIzyWpqkj0Ld9meYEPxc.mp4"
          type="video/mp4"
        />
      </video>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center justify-center min-h-screen text-center">
        {/* Name and Title Section */}
        <div className="space-y-6 mb-12 w-full flex flex-col items-center">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-7xl font-bold text-foreground leading-tight whitespace-nowrap overflow-x-auto">
            SURAJ V.S - SOFTWARE ENGINEER
          </h1>

          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl w-full mx-auto leading-relaxed text-center px-4">
            I am an MCA graduate with a strong foundation in software development and web technologies. I have hands-on
            experience building full-stack web applications through academic projects and enjoy solving problems and
            learning new technologies. I am seeking an entry-level role where I can apply my skills and grow as a
            software professional.
          </p>
        </div>

        <div className="flex flex-nowrap gap-2 sm:gap-3 md:gap-4 justify-center overflow-x-auto px-2 pb-2 w-full">
          <button
            onClick={handleContactClick}
            className="flex items-center gap-1 sm:gap-2 px-3 sm:px-5 md:px-6 py-2 sm:py-3 rounded-lg bg-foreground text-background hover:bg-muted-foreground transition-colors font-semibold text-xs sm:text-sm md:text-base whitespace-nowrap flex-shrink-0"
          >
            <Mail size={16} className="sm:size-5" />
            Contact Me
          </button>

          <button
            onClick={handleResumeClick}
            className="flex items-center gap-1 sm:gap-2 px-3 sm:px-5 md:px-6 py-2 sm:py-3 rounded-lg border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors font-semibold text-xs sm:text-sm md:text-base whitespace-nowrap flex-shrink-0"
          >
            <FileText size={16} className="sm:size-5" />
            Resume
          </button>

          <a
            href="https://github.com/Suraj200219"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 sm:gap-2 px-3 sm:px-5 md:px-6 py-2 sm:py-3 rounded-lg border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors font-semibold text-xs sm:text-sm md:text-base whitespace-nowrap flex-shrink-0"
          >
            <Github size={16} className="sm:size-5" />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/surajvs2002"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 sm:gap-2 px-3 sm:px-5 md:px-6 py-2 sm:py-3 rounded-lg border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors font-semibold text-xs sm:text-sm md:text-base whitespace-nowrap flex-shrink-0"
          >
            <Linkedin size={16} className="sm:size-5" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
