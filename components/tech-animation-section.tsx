"use client"

import { useEffect, useState } from "react"
import { Code2, Database, Smartphone, Globe, Cpu, Zap, Layers, GitBranch, Terminal, Braces } from "lucide-react"
import { useTranslations } from "next-intl"

export function TechAnimationSection() {
  const t = useTranslations("contact")
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([])

  useEffect(() => {
    // Generate random particles
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
    }))
    setParticles(newParticles)
  }, [])

  const techIcons = [
    { Icon: Code2, delay: "0s", position: "top-20 left-20" },
    { Icon: Database, delay: "1s", position: "top-32 right-32" },
    { Icon: Smartphone, delay: "2s", position: "top-40 left-1/4" },
    { Icon: Globe, delay: "0.5s", position: "top-16 right-1/4" },
    { Icon: Cpu, delay: "1.5s", position: "top-28 left-1/3" },
    { Icon: Zap, delay: "2.5s", position: "top-36 right-1/3" },
    { Icon: Layers, delay: "3s", position: "top-24 left-1/2" },
    { Icon: GitBranch, delay: "0.8s", position: "top-44 right-1/5" },
    { Icon: Terminal, delay: "1.8s", position: "top-12 left-1/5" },
    { Icon: Braces, delay: "2.2s", position: "top-48 right-1/2" },
  ]

  const codeSnippets = [
    "const innovation = () => { return 'endless possibilities'; }",
    "function buildFuture() { return technology + creativity; }",
    "let success = await developSolution(yourIdea);",
    "export default class Excellence extends Innovation {}",
  ]

  const [currentSnippet, setCurrentSnippet] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSnippet((prev) => (prev + 1) % codeSnippets.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-background to-card/50">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(112,192,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(112,192,255,0.05)_1px,transparent_1px)] bg-[size:60px_60px] animate-pulse" />

      {/* Floating Particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-1 h-1 bg-primary/30 rounded-full animate-float-1"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}

      {/* Floating Tech Icons */}
      {techIcons.map(({ Icon, delay, position }, index) => (
        <div
          key={index}
          className={`absolute ${position} animate-float-gentle opacity-20 hover:opacity-40 transition-opacity duration-300`}
          style={{ animationDelay: delay }}
        >
          <Icon className="w-8 h-8 text-primary" />
        </div>
      ))}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Content */}
          <div className="mb-12 animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              <span>Powered by Innovation</span>
            </div>

						{/* Let's Build Something Amazing */}

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance">
              {
                t.rich("title", {
                  focus1: (children) =><span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">{children}</span>,
                  focus2: (children) =><span className="text-foreground">{children}</span>,
                })
              }
              {/* <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Let's Build Something
              </span>
              <br />
              <span className="text-foreground">Amazing</span> */}
            </h2>
          </div>

		

					{/* Ready to start your next project? Get in touch and let's discuss how we can help bring your ideas to life. */}

          {/* Animated Code Window */}
          {/* <div className="bg-card border border-border rounded-xl p-6 mb-12 max-w-3xl mx-auto animate-fade-in-delay shadow-2xl">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <div
                className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"
                style={{ animationDelay: "0.5s" }}
              ></div>
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "1s" }}></div>
              <span className="text-muted-foreground text-sm ml-4">innovation.js</span>
            </div>

            <div className="font-mono text-left text-sm space-y-2">
              <div className="text-muted-foreground">// Building tomorrow's solutions today</div>
              <div className="flex items-center">
                <span className="text-accent mr-2">{">"}</span>
                <span className="text-foreground transition-all duration-500">{codeSnippets[currentSnippet]}</span>
                <span className="animate-pulse ml-1">|</span>
              </div>
              <div className="text-primary text-xs mt-2">✓ Compiled successfully</div>
            </div>
          </div> */}
					
					<p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t("subtitle")}
            {/* Ready to start your next project? Get in touch and let's discuss how we can help bring your ideas to life. */}
          </p>

          {/* Tech Stats */}
          {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in-delay">
            {[
              { number: "100+", label: "Projects Delivered", icon: Code2 },
              { number: "50+", label: "Happy Clients", icon: Globe },
              { number: "24/7", label: "Support", icon: Zap },
              { number: "99%", label: "Uptime", icon: Database },
            ].map(({ number, label, icon: Icon }, index) => (
              <div
                key={index}
                className="text-center group hover:scale-105 transition-transform duration-300"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-3 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{number}</div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </div>
            ))}
          </div> */}
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
