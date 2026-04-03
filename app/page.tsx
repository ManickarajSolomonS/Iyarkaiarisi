'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wheat as Grain, Leaf, Award, Users, Phone, Mail, MapPin, Clock, ChevronRight, Star, Sparkles, TrendingUp, Zap } from "lucide-react"
import { useEffect, useState } from "react"

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-950 text-white overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-emerald-500/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 left-10 w-96 h-96 bg-teal-500/20 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-emerald-600/10 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl supports-[backdrop-filter]:bg-slate-950/50 shadow-2xl border-b border-emerald-500/20">
        <div className="container mx-auto px-4 py-5 flex items-center justify-between">
          <div className="flex items-center space-x-4 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-300"></div>
              <img src="newlogo.png" width="70" height="70" alt="Iyarkai Arisi Logo" className="relative rounded-lg shadow-xl" />
            </div>
            <div>
              <span className="text-2xl font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">IYARKAI ARISI</span>
              <p className="text-xs text-emerald-400/70 font-semibold tracking-widest">Traditional Rice Manufacturing</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-0">
            {[
              { en: "Home" },
              { en: "About" },
              { en: "Products" },
              { en: "Process" },
              { en: "Contact" }
            ].map((item) => (
              <a
                key={item.en}
                href={`#${item.en.toLowerCase()}`}
                className="px-5 py-2.5 rounded-full text-emerald-300 hover:text-emerald-100 hover:bg-emerald-600/20 font-semibold transition-all duration-300 relative overflow-hidden group"
              >
                <span className="relative z-10">{item.en}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 opacity-0 group-hover:opacity-20 transition duration-300"></div>
              </a>
            ))}
          </nav>
          <a href="https://api.whatsapp.com/send/?phone=917598146980&text=Hi&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer">
            <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-2xl hover:shadow-emerald-500/50 hover:shadow-2xl transition-all duration-300 gap-2 font-bold px-6 py-2.5">
              <Sparkles className="h-4 w-4" />
              Chat Now
            </Button>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-4 py-32 overflow-hidden">
        <div className="container mx-auto text-center relative z-20">
          <div className="mb-8 inline-block" style={{ transform: mounted ? `translateY(0px)` : 'translateY(-20px)', opacity: mounted ? 1 : 0, transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
            <Badge className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border border-emerald-500/50 px-6 py-2.5 text-sm font-bold backdrop-blur-xl">
              <Star className="h-4 w-4 mr-2 fill-current animate-spin" />
              Trusted for Generations
            </Badge>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 leading-tight tracking-tighter" style={{ transform: mounted ? `translateY(0px)` : 'translateY(40px)', opacity: mounted ? 1 : 0, transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)', transitionDelay: '0.1s' }}>
            <span className="bg-gradient-to-r from-emerald-200 via-teal-200 to-emerald-200 bg-clip-text text-transparent drop-shadow-lg">Pure Rice,</span>
            <br />
            <span className="bg-gradient-to-r from-teal-300 via-emerald-300 to-teal-300 bg-clip-text text-transparent drop-shadow-lg">Timeless Taste</span>
          </h1>

          <p className="text-xl md:text-2xl text-emerald-300/90 mb-14 max-w-3xl mx-auto leading-relaxed font-light" style={{ transform: mounted ? `translateY(0px)` : 'translateY(40px)', opacity: mounted ? 1 : 0, transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)', transitionDelay: '0.2s' }}>
            Experience centuries of heritage in every grain. We preserve age-old methods to bring you the finest quality rice with unmatched taste and nutrition.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center" style={{ transform: mounted ? `translateY(0px)` : 'translateY(40px)', opacity: mounted ? 1 : 0, transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)', transitionDelay: '0.3s' }}>
            <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 px-10 py-4 text-lg shadow-2xl hover:shadow-emerald-500/50 font-bold gap-2 group relative overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                <Grain className="h-5 w-5" />
                View Products
              </span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition duration-300"></div>
            </Button>
            <Button size="lg" className="border-2 border-emerald-400 text-emerald-300 hover:bg-emerald-600/30 px-10 py-4 text-lg font-bold gap-2 backdrop-blur-xl transition-all duration-300 group">
              <span className="relative z-10 flex items-center gap-2">
                Learn Our Process
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 px-4 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-t border-emerald-500/20">
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Our Heritage</h2>
            <p className="text-lg text-emerald-300/80 max-w-2xl mx-auto leading-relaxed">
              Rooted in tradition, committed to excellence. Our family has been perfecting the art of rice processing for generations, maintaining the highest standards.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: "Premium Quality", description: "Every grain is carefully selected and processed to maintain the highest standards of quality and purity.", number: "100%" },
              { icon: Leaf, title: "Natural Process", description: "We use traditional, chemical-free methods that preserve natural nutrients and authentic taste.", number: "100%" },
              { icon: Users, title: "Trusted by Families", description: "Thousands of families trust us for their daily rice needs, making us a household name.", number: "5000+" },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/10 to-teal-600/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <Card className="relative border border-emerald-500/30 hover:border-emerald-400/60 transition-all duration-500 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <CardHeader className="text-center relative z-10">
                      <div className="w-20 h-20 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/50 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-10 w-10 text-emerald-400" />
                      </div>
                      <CardTitle className="text-emerald-300 text-2xl font-bold mb-2">{item.title}</CardTitle>
                      <div className="text-4xl font-black text-transparent bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text">{item.number}</div>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <p className="text-emerald-300/70 text-center leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="relative py-32 px-4 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-t border-emerald-500/20">
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Our Rice Varieties</h2>
            <p className="text-lg text-emerald-300/80 max-w-2xl mx-auto leading-relaxed">
              From aromatic varieties to nutritious options, we offer premium rice perfect for every meal and preference.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Unpolished Ponni Rice", description: "Naturally Crafted, Nutritionally Rich", features: ["Aged 2+ years", "Premium quality", "Traditional"], img: "unpolishedrice.png", badge: "★ Popular" },
              { name: "Brown Rice", description: "Whole grain with natural bran layer", features: ["High fiber", "Rich nutrients", "Naturally processed"], img: "brownrice.png", badge: "Healthy" },
              { name: "Red Rice", description: "Nutrient-rich with red bran layer", features: ["High antioxidants", "Unique flavor", "Health benefits"], img: "brownrice.png", badge: "Antioxidant" },
              { name: "Ponni Rice", description: "Popular South Indian short-grain variety", features: ["Traditional variety", "Perfect daily meals", "Great taste"], img: "ponnirice.png", badge: "Traditional" },
            ].map((product, index) => (
              <div key={index} className="group relative h-full">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-600/20 to-teal-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 -z-10"></div>
                <div className="h-full p-6 rounded-2xl bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-emerald-500/30 hover:border-emerald-400/60 transition-all duration-500 backdrop-blur-xl overflow-hidden relative group/card">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <Badge className="bg-emerald-500/30 text-emerald-200 border border-emerald-400/50 font-semibold text-xs">{product.badge}</Badge>
                      <Zap className="h-5 w-5 text-amber-400 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    </div>
                    
                    <div className="relative w-full h-48 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 rounded-xl mb-6 flex items-center justify-center overflow-hidden group-hover/card:border-emerald-400/60 transition-all duration-300">
                      <img src={product.img} alt={product.name} className="h-full object-cover group-hover:scale-110 transition-transform duration-500 filter group-hover:brightness-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-emerald-300 mb-2 group-hover:text-emerald-200 transition-colors">{product.name}</h3>
                    <p className="text-emerald-400/70 text-sm mb-6 leading-relaxed">{product.description}</p>
                    
                    <ul className="space-y-3 mb-6">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-emerald-300/80 group-hover:text-emerald-300 transition-colors">
                          <div className="w-1.5 h-1.5 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Button className="w-full bg-gradient-to-r from-emerald-500/30 to-teal-500/30 border border-emerald-400/50 text-emerald-300 hover:from-emerald-500/50 hover:to-teal-500/50 transition-all duration-300 font-semibold">
                      Learn More
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="relative py-32 px-4 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-t border-emerald-500/20 overflow-hidden">
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Traditional Process</h2>
            <p className="text-lg text-emerald-300/80 max-w-2xl mx-auto leading-relaxed">
              Every step is carefully executed to preserve natural goodness and authentic taste
            </p>
          </div>

          <div className="relative">
            <svg className="absolute top-1/2 left-0 right-0 w-full h-1 -translate-y-1/2 hidden lg:block" preserveAspectRatio="none">
              <line x1="0" y1="0.5" x2="100%" y2="0.5" stroke="url(#grad)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: 'rgb(52, 211, 153)', stopOpacity: 0.3 }} />
                  <stop offset="50%" style={{ stopColor: 'rgb(20, 184, 166)', stopOpacity: 0.6 }} />
                  <stop offset="100%" style={{ stopColor: 'rgb(52, 211, 153)', stopOpacity: 0.3 }} />
                </linearGradient>
              </defs>
            </svg>

            <div className="grid lg:grid-cols-4 gap-8 relative">
              {[
                { step: "1", title: "Selection", description: "Carefully selecting the finest paddy from trusted farmers", icon: "🌾" },
                { step: "2", title: "Cleaning", description: "Traditional cleaning methods to remove impurities naturally", icon: "🧹" },
                { step: "3", title: "Processing", description: "Time-tested techniques passed down through generations", icon: "⚙️" },
                { step: "4", title: "Packaging", description: "Hygienic packaging to preserve freshness and quality", icon: "📦" },
              ].map((process, index) => (
                <div key={index} className="text-center group/process">
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-teal-600/20 rounded-full blur-2xl opacity-0 group-hover/process:opacity-100 transition-all duration-500 scale-75 group-hover/process:scale-100"></div>
                    <div className="w-24 h-24 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border-2 border-emerald-500/50 group-hover/process:border-emerald-400 text-white rounded-full flex flex-col items-center justify-center text-3xl font-black mx-auto shadow-2xl group-hover/process:shadow-emerald-500/50 hover:shadow-2xl transition-all duration-300 relative z-10 group-hover/process:scale-110">
                      <span className="mb-1">{process.icon}</span>
                      <span className="text-base">{process.step}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-emerald-300 mb-3 group-hover/process:text-emerald-200 transition-colors">{process.title}</h3>
                  <p className="text-emerald-300/70 group-hover/process:text-emerald-300/90 transition-colors leading-relaxed">{process.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-4 bg-gradient-to-br from-slate-950 to-slate-900 border-t border-emerald-500/20">
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Get In Touch</h2>
            <p className="text-lg text-emerald-300/80 max-w-2xl mx-auto leading-relaxed">
              Ready to experience the finest traditional rice? We&apos;re here to help with any inquiries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-3xl font-bold text-emerald-300 mb-10">Contact Information</h3>
              <div className="space-y-6">
                {[
                  { icon: Phone, label: "+91 7598146980", color: "from-emerald-500" },
                  { icon: Mail, label: "iyarkaiarisi@gmail.com", color: "from-teal-500" },
                  { icon: MapPin, label: "Tirunelveli, Tamil Nadu, India", color: "from-emerald-500" },
                  { icon: Clock, label: "Mon-Sun: 9:00 AM - 8:00 PM", color: "from-teal-500" },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="group/contact flex items-start gap-5 p-6 rounded-xl bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-emerald-500/30 hover:border-emerald-400/60 transition-all duration-300 hover:bg-slate-800/50">
                      <div className={`w-14 h-14 bg-gradient-to-br ${item.color} to-teal-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover/contact:scale-110 transition-transform duration-300 shadow-lg`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <span className="text-emerald-300 font-semibold pt-2 group-hover/contact:text-emerald-200 transition-colors">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="group/form relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-600/30 to-teal-600/30 rounded-2xl blur-2xl opacity-0 group-hover/form:opacity-100 transition-all duration-500 -z-10"></div>
              <div className="relative p-8 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-emerald-500/30 group-hover/form:border-emerald-400/60 transition-all duration-500 backdrop-blur-xl">
                <CardHeader className="p-0 mb-8">
                  <CardTitle className="text-emerald-300 text-2xl font-bold">Send us a Message</CardTitle>
                  <CardDescription className="text-emerald-400/60 mt-2">We&apos;ll respond within 24 hours</CardDescription>
                </CardHeader>
                <form className="space-y-6" action="https://formsubmit.co/iyarkaiarisi@gmail.com" method="POST">
                  <div>
                    <label className="block text-sm font-bold text-emerald-300 mb-3">Full Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3.5 border border-emerald-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 bg-slate-900/50 text-white placeholder:text-emerald-400/40"
                      placeholder="Your full name"
                      name="name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-emerald-300 mb-3">Email Address</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3.5 border border-emerald-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 bg-slate-900/50 text-white placeholder:text-emerald-400/40"
                      placeholder="your@email.com"
                      name="email"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-emerald-300 mb-3">Message</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3.5 border border-emerald-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 bg-slate-900/50 text-white placeholder:text-emerald-400/40 resize-none"
                      placeholder="Tell us about your needs..."
                      name="message"
                      required
                    ></textarea>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 py-3.5 font-bold shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 group/btn relative overflow-hidden">
                    <span className="relative z-10">Send Message</span>
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/btn:opacity-100 transition duration-300"></div>
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-gradient-to-b from-slate-900 to-slate-950 text-emerald-50 py-20 px-4 border-t border-emerald-500/20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-64 h-64 bg-emerald-600/10 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-teal-600/10 rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="group">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/30 to-teal-600/30 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition duration-300"></div>
                  <img src="newlogo.png" width="70" height="70" alt="Logo" className="relative rounded-lg shadow-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-emerald-300">IYARKAI ARISI</h3>
                  <p className="text-emerald-400/60 text-xs font-semibold">Traditional Rice</p>
                </div>
              </div>
              <p className="text-emerald-300/70 text-sm leading-relaxed">
                Preserving the legacy of traditional rice manufacturing for generations with excellence.
              </p>
            </div>

            <div>
              <h4 className="text-emerald-300 font-bold mb-6 text-sm uppercase tracking-widest">Quick Links</h4>
              <div className="space-y-3 text-emerald-300/70">
                <a href="#home" className="hover:text-emerald-300 transition-colors block font-medium">Home</a>
                <a href="#about" className="hover:text-emerald-300 transition-colors block font-medium">About</a>
                <a href="#products" className="hover:text-emerald-300 transition-colors block font-medium">Products</a>
                <a href="#process" className="hover:text-emerald-300 transition-colors block font-medium">Process</a>
              </div>
            </div>

            <div>
              <h4 className="text-emerald-300 font-bold mb-6 text-sm uppercase tracking-widest">Contact</h4>
              <div className="space-y-3 text-emerald-300/70">
                <p className="font-medium hover:text-emerald-300 transition-colors flex items-center gap-2">
                  <Phone className="h-4 w-4" /> +91 7598146980
                </p>
                <p className="font-medium hover:text-emerald-300 transition-colors flex items-center gap-2">
                  <Mail className="h-4 w-4" /> iyarkaiarisi@gmail.com
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-emerald-300 font-bold mb-6 text-sm uppercase tracking-widest">Follow</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-300 hover:from-emerald-500/40 hover:to-teal-500/40 transition-all duration-300">
                  f
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-300 hover:from-emerald-500/40 hover:to-teal-500/40 transition-all duration-300">
                  𝕏
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-300 hover:from-emerald-500/40 hover:to-teal-500/40 transition-all duration-300">
                  in
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-emerald-500/20 pt-12 text-center">
            <p className="text-emerald-300/70 mb-3 font-semibold">Traditional Rice Manufacturing - Preserving Heritage, Delivering Quality</p>
            <p className="text-emerald-400/50 text-sm">© 2025 Iyarkaiarisi. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
