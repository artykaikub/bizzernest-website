import { Users, Clock, TrendingUp, Zap } from "lucide-react"

const whyChooseUs = [
  {
    icon: Users,
    title: "Expert Team",
    description: "Senior developers with 5+ years experience in modern technologies",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "98% of projects delivered on schedule with transparent progress tracking",
  },
  {
    icon: TrendingUp,
    title: "Proven Results",
    description: "Average 200% improvement in performance metrics for our clients",
  },
  {
    icon: Zap,
    title: "Future-Ready",
    description: "Built with scalability in mind, ready to grow with your business",
  },
]

export function SuccessStoriesSection() {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-full px-4 py-2 mb-6">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-sm text-slate-300">Why Choose Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white text-balance">
            Why choose <span className="text-emerald-400">Bizzernest</span>?
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto text-pretty">
            We don't just build software – we build partnerships that drive your business forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyChooseUs.map((item, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-emerald-400/10 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-400/20 transition-all duration-300 group-hover:scale-110">
                <item.icon className="w-8 h-8 text-emerald-400" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">{item.title}</h4>
              <p className="text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
