"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Users, Target, Lightbulb, Award } from "lucide-react"
import { TechAnimationSection } from "./tech-animation-section"
import { useTranslations } from "next-intl"

export function AboutSection() {
  const t = useTranslations("about")
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".fade-in-element")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-background relative overflow-hidden">
      {/* Geometric background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="fade-in-element opacity-0">
            <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
              {t("header")}
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              {
                t.rich("title", {
                  highlight: (children) =><p className="text-primary">{children}</p>,
                })
              }
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
              {t("description")}
            </p>
            {/* <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="group">
                Our Story
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg">
                Meet the Team
              </Button>
            </div> */}
          </div>
        </div>

        {/* <TechAnimationSection /> */}
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {[
            { number: "100+", label: "Projects Delivered", delay: "0s" },
            { number: "5+", label: "Years Experience of Team", delay: "0.1s" },
            { number: "100%", label: "Client Satisfaction", delay: "0.2s" },
            { number: "24/7", label: "Support Available", delay: "0.3s" },
          ].map((stat, index) => (
            <div
              key={index}
              className="fade-in-element opacity-0 text-center p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-card/80 transition-all duration-300"
              style={{ animationDelay: stat.delay }}
            >
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.number}</div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Values Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="fade-in-element opacity-0">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{t('mission.title')}</h2>
            {
              t.rich('mission.description', {
                paragraph1: (children) => <p className="text-muted-foreground text-lg mb-6 leading-relaxed">{children}</p>,
                paragraph2: (children) => <p className="text-muted-foreground text-lg leading-relaxed">{children}</p>,
              })
            }
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: Users, title: t('value.teamFirst.title'), description: t('value.teamFirst.description') },
              { icon: Target, title: t('value.goalOriented.title'), description: t('value.goalOriented.description') },
              { icon: Lightbulb, title: t('value.innovative.title'), description: t('value.innovative.description') },
              { icon: Award, title: t('value.excellence.title'), description: t('value.excellence.description') },
            ].map((value, index) => (
              <div
                key={index}
                className="fade-in-element opacity-0 p-6 rounded-lg bg-card/30 backdrop-blur-sm border border-border/30 hover:bg-card/60 transition-all duration-300 group"
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                <value.icon className="h-8 w-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Company Story */}
        <div className="max-w-4xl mx-auto text-center">
          <div className="fade-in-element opacity-0">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">{t('story.title')}</h2>
            <div className="prose prose-lg prose-invert mx-auto">
              {
                t.rich('story.description', {
                  paragraph1: (children) => <p className="text-muted-foreground text-lg leading-relaxed mb-6">{children}</p>,
                  paragraph2: (children) => <p className="text-muted-foreground text-lg leading-relaxed mb-6">{children}</p>,
                  paragraph3: (children) => <p className="text-muted-foreground text-lg leading-relaxed">{children}</p>,
                })
              }
              {/* <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Founded with a vision to bridge the gap between innovative technology and practical business solutions,
                Bizzernest has grown from a small team of passionate developers into a trusted partner for businesses
                looking to thrive in the digital age.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Our journey began with a simple belief: that every business, regardless of size, deserves access to
                world-class technology solutions. Today, we continue to uphold this principle while pushing the
                boundaries of what's possible in web and mobile development.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                As we look to the future, we remain committed to our core values of innovation, quality, and client
                success. Every project we undertake is an opportunity to create something extraordinary.
              </p> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
