"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Smartphone, Globe } from "lucide-react";
import { useTranslations } from "next-intl";

export function HeroSection() {
  const t = useTranslations("hero");
  const [typedText, setTypedText] = useState("");
  const fullText = `console.log("${t('consoleTitle')}");`;

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
        setTimeout(() => {
          setTypedText("");
          i = 0;
        }, 2000);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(112,192,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(112,192,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Floating Icons */}
          <div className="absolute -top-20 -left-20 animate-float">
            <Code className="w-12 h-12 text-primary/30" />
          </div>
          <div
            className="absolute -top-10 -right-20 animate-float"
            style={{ animationDelay: "2s" }}
          >
            <Smartphone className="w-10 h-10 text-accent/30" />
          </div>
          <div
            className="absolute top-20 -left-32 animate-float"
            style={{ animationDelay: "4s" }}
          >
            <Globe className="w-8 h-8 text-primary/20" />
          </div>

          {/* <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              Software House & Development Company
            </span>
          </div> */}

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance">
            {t.rich("title", {
              highlight: (chunks) => (
                // <span className="text-primary">{chunks}</span>
                <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                  {chunks}
                </span>
              ),
              subHighlight: (chunks) => (<p className="text-foreground">{chunks}</p>)
            })}
            {/* <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
              Building Digital
            </span>
            <br />
            <span className="text-foreground">Excellence</span> */}
          </h1>

          <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            {t("subtitle")}
            {/* We craft exceptional web applications, mobile apps, and custom
            software solutions that drive your business forward in the digital
            age. */}
          </p>

          {/* Code Animation */}
          <div className="bg-card border border-border rounded-lg p-4 mb-8 max-w-2xl mx-auto">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-muted-foreground text-sm ml-4">
                bizzernest.js
              </span>
            </div>
            <div className="font-mono text-left text-sm">
              <span className="text-accent">{">"}</span>
              <span className="text-foreground ml-2">{typedText}</span>
              <span className="animate-pulse">|</span>
            </div>
          </div>

          {/* <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="group">
              Start Your Project
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg">
              View Our Work
            </Button>
          </div> */}

          <div className="mt-12 text-sm text-muted-foreground">
            Trusted by startups and enterprises worldwide
          </div>
        </div>
      </div>
    </section>
  );
}
