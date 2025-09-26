"use client"

import { useState, useEffect } from "react"
import { Menu, X, ChevronDown, Globe } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { useRouter, usePathname } from "@/i18n/navigation"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false)

  const t = useTranslations("navigation")
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const languages = [
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "th", name: "ไทย", flag: "🇹🇭" },
  ]

  const handleLanguageChange = (langCode: string) => {
    setIsLanguageDropdownOpen(false)
    router.push(pathname, { locale: langCode })
  }

  const currentLanguage = languages.find((lang) => lang.code === locale)

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">B</span>
            </div>
            <span className="text-xl font-bold text-foreground">Bizzernest</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">
              {t("services")}
            </a>
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              {t("about")}
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
              {t("contact")}
            </a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <button
                onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="text-sm">{currentLanguage?.flag}</span>
                <span className="text-sm">{currentLanguage?.code.toUpperCase()}</span>
                <ChevronDown size={14} />
              </button>

              {isLanguageDropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-card border border-border rounded-md shadow-lg">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`w-full text-left px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors flex items-center space-x-2 ${
                        locale === lang.code ? "bg-accent text-accent-foreground" : ""
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border">
            <nav className="flex flex-col space-y-4 p-4">
              <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">
                {t("services")}
              </a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                {t("about")}
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                {t("contact")}
              </a>

              <div className="border-t border-border pt-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Globe size={16} />
                  <span className="text-sm font-medium">Language</span>
                </div>
                <div className="flex space-x-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`px-3 py-1 text-sm rounded-md transition-colors flex items-center space-x-1 ${
                        locale === lang.code
                          ? "bg-primary text-primary-foreground"
                          : "bg-accent text-accent-foreground hover:bg-accent/80"
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
