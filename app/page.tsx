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
              <p className="text-xs text-emerald-400/70 font-semibold tracking-widest">பாரம்பரிய அரிசி உற்பத்தி</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-0">
            {[
              { en: "Home", ta: "முகப்பு" },
              { en: "About", ta: "பற்றி" },
              { en: "Products", ta: "பொருட்கள்" },
              { en: "Process", ta: "செயல்முறை" },
              { en: "Contact", ta: "தொடர்பு" }
            ].map((item) => (
              <a
                key={item.en}
                href={`#${item.en.toLowerCase()}`}
                className="px-5 py-2.5 rounded-full text-emerald-300 hover:text-emerald-100 hover:bg-emerald-600/20 font-semibold transition-all duration-300 relative overflow-hidden group"
              >
                <span className="relative z-10">{item.ta}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 opacity-0 group-hover:opacity-20 transition duration-300"></div>
              </a>
            ))}
          </nav>
          <a href="https://api.whatsapp.com/send/?phone=917598146980&text=Hi&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer">
            <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-2xl hover:shadow-emerald-500/50 hover:shadow-2xl transition-all duration-300 gap-2 font-bold px-6 py-2.5">
              <Sparkles className="h-4 w-4" />
              இப்போது விசாரிக்கவும்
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
              தலைமுறைகளாக நம்பிக்கை
            </Badge>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 leading-tight tracking-tighter" style={{ transform: mounted ? `translateY(0px)` : 'translateY(40px)', opacity: mounted ? 1 : 0, transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)', transitionDelay: '0.1s' }}>
            <span className="bg-gradient-to-r from-emerald-200 via-teal-200 to-emerald-200 bg-clip-text text-transparent drop-shadow-lg">தூய அரிசி,</span>
            <br />
            <span className="bg-gradient-to-r from-teal-300 via-emerald-300 to-teal-300 bg-clip-text text-transparent drop-shadow-lg">கால அளவிலான சுவை</span>
          </h1>

          <p className="text-xl md:text-2xl text-emerald-300/90 mb-14 max-w-3xl mx-auto leading-relaxed font-light" style={{ transform: mounted ? `translateY(0px)` : 'translateY(40px)', opacity: mounted ? 1 : 0, transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)', transitionDelay: '0.2s' }}>
            ஒவ்வொரு தானியத்தில் நூற்றாண்டுகளின் மரபு அனுபவ செய்யுங்கள். நாங்கள் பழைய முறைகளைப் பாதுகாத்து, சிறந்த தரமான அரிசியை உங்களுக்குக் கொண்டு வருகிறோம்.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center" style={{ transform: mounted ? `translateY(0px)` : 'translateY(40px)', opacity: mounted ? 1 : 0, transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)', transitionDelay: '0.3s' }}>
            <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 px-10 py-4 text-lg shadow-2xl hover:shadow-emerald-500/50 font-bold gap-2 group relative overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                <Grain className="h-5 w-5" />
                பொருட்களைக் காண்க
              </span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition duration-300"></div>
            </Button>
            <Button size="lg" className="border-2 border-emerald-400 text-emerald-300 hover:bg-emerald-600/30 px-10 py-4 text-lg font-bold gap-2 backdrop-blur-xl transition-all duration-300 group">
              <span className="relative z-10 flex items-center gap-2">
                எங்கள் செயல்முறையை அறியுங்கள்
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
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">எங்கள் மரபு</h2>
            <p className="text-lg text-emerald-300/80 max-w-2xl mx-auto leading-relaxed">
              பாரம்பரியத்தில் வேரூன்றிய, சிறப்புக்கு நிபந்திக்கப்பட்ட. எங்கள் குடும்பம் தலைமுறைகளாக அரிசி செயல்முறையின் கலையை நன்றாக கற்றுக்கொண்டுள்ளது.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: "உயர்ந்த தரம்", description: "ஒவ்வொரு தானியமும் கவனமாக தேர்ந்தெடுக்கப்பட்டு, சிறந்த தர மற்றும் தூய்மையைப் பராமரிக்கவும் செயல்பட்டுள்ளது.", number: "100%" },
              { icon: Leaf, title: "இயற்கையான செயல்முறை", description: "நாங்கள் பாரம்பரிய, இரசாயன-இல்லாத முறைகளைப் பயன்படுத்துகிறோம் இயற்கையான ஊட்டச்சத்து மற்றும் உண்மையான சுவையைப் பாதுகாக்க.", number: "100%" },
              { icon: Users, title: "குடும்பங்களால் நம்பிக்கை", description: "ஆயிரக்கணக்கான குடும்பங்கள் தங்களின் தினசரி அரிசி தேவைக்கு எங்களை நம்புகின்றன, எங்களை ஒரு குடும்ப பெயரை செய்துள்ளது.", number: "5000+" },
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
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">எங்கள் அரிசி வகைகள்</h2>
            <p className="text-lg text-emerald-300/80 max-w-2xl mx-auto leading-relaxed">
              வாசனையுடைய வகைகளிலிருந்து ஊட்டச்சத்துமிக்க விருப்பங்கள் வரை, ஒவ்வொரு உணவு மற்றும் விருப்பத்திற்குப் பொருத்தமான உயர்ந்த தரமான அரிசி வகைகளை வழங்குகிறோம்.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "மெருகு இல்லாத பொன்னி அரிசி", description: "இயற்கையாக உருவாக்கப்பட்ட, ஊட்டச்சத்தில் நிறைந்த", features: ["2+ ஆண்டு வயது", "உயர்ந்த தரம்", "பாரம்பரிய"], img: "unpolishedrice.png", badge: "★ பிரபலம்" },
              { name: "பழுப்பு அரிசி", description: "இயற்கையான தவிடு அடுக்குடன் முழு தானியம்", features: ["அதிக நார்", "வளமான ஊட்டச்சத்து", "இயற்கையாக செயல்பட்ட"], img: "brownrice.png", badge: "ஆரோக்கிய" },
              { name: "சிவப்பு அரிசி", description: "சிவப்பு தவிடு அடுக்குடன் ஊட்டச்சத்திலிருந்து", features: ["உயர் ஆக்ஸிஜனேற்றிகள்", "தனித்துவமான சுவை", "ஆரோக்கிய நன்மைகள்"], img: "brownrice.png", badge: "ஆன்டিঅக்ஸ்" },
              { name: "பொன்னி அரிசி", description: "பிரபல தென்னிந்திய குறுகிய-தானியம் வகை", features: ["பாரம்பரிய வகை", "சிறந்த தினசரி உணவு", "சிறந்த சுவை"], img: "ponnirice.png", badge: "பாரம்பரிய" },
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
                      மேலும் அறிந়து கொள்ளுங்கள்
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
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">பாரம்பரிய செயல்முறை</h2>
            <p className="text-lg text-emerald-300/80 max-w-2xl mx-auto leading-relaxed">
              ஒவ்வொரு படியும் இயற்கையான நன்மை மற்றும் உண்மையான சுவையைப் பாதுகாக்க கவனமாக செயல்பட்டுள்ளது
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
                { step: "1", title: "தேர்வு", description: "நம்பகமான விவசாயிகளிடமிருந்து சிறந்த நெல்களை கவனமாக தேர்ந்தெடுக்கல்", icon: "🌾" },
                { step: "2", title: "சுத்திகரிப்பு", description: "பாரம்பரிய சுத்திகரிப்பு முறைகளால் அசுத்தங்களை இயற்கையாக அகற்றுதல்", icon: "🧹" },
                { step: "3", title: "செயலாக்கம்", description: "தலைமுறைகளாக கடந்துவந்த பரீட்சிக்கப்பட்ட நுட்பங்கள்", icon: "⚙️" },
                { step: "4", title: "பொதிதல்", description: "புதேயமை மற்றும் தரம் பாதுகாக்க சுத்தமான பொதிதல்", icon: "📦" },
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
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">தொடர்பு கொள்ளுங்கள்</h2>
            <p className="text-lg text-emerald-300/80 max-w-2xl mx-auto leading-relaxed">
              சிறந்த பாரம்பரிய அரிசி அனுபவம் செய்ய தயாரா? எந்த விசாரணைக்கும் நாங்கள் இங்கே உள்ளோம்.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-3xl font-bold text-emerald-300 mb-10">தொடர்பு தகவல்</h3>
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
                  <CardTitle className="text-emerald-300 text-2xl font-bold">எங்களுக்கு செய்தி அனுப்புங்கள்</CardTitle>
                  <CardDescription className="text-emerald-400/60 mt-2">நாங்கள் 24 மணி நேரத்திற்குள் பதிலளிப்போம்</CardDescription>
                </CardHeader>
                <form className="space-y-6" action="https://formsubmit.co/iyarkaiarisi@gmail.com" method="POST">
                  <div>
                    <label className="block text-sm font-bold text-emerald-300 mb-3">முழு பெயர்</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3.5 border border-emerald-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 bg-slate-900/50 text-white placeholder:text-emerald-400/40"
                      placeholder="உங்கள் முழு பெயர்"
                      name="name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-emerald-300 mb-3">மின்னஞ்சல் முகவரி</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3.5 border border-emerald-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 bg-slate-900/50 text-white placeholder:text-emerald-400/40"
                      placeholder="உங்கள்@மின்னஞ்சல்.com"
                      name="email"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-emerald-300 mb-3">செய்தி</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3.5 border border-emerald-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 bg-slate-900/50 text-white placeholder:text-emerald-400/40 resize-none"
                      placeholder="உங்கள் தேவைகள் பற்றி எங்களுக்கு சொல்லுங்கள்..."
                      name="message"
                      required
                    ></textarea>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 py-3.5 font-bold shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 group/btn relative overflow-hidden">
                    <span className="relative z-10">செய்தி அனுப்புங்கள்</span>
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
                  <p className="text-emerald-400/60 text-xs font-semibold">பாரம்பரிய அரிசி</p>
                </div>
              </div>
              <p className="text-emerald-300/70 text-sm leading-relaxed">
                தலைமுறைகளாக தங்கியுள்ள ஐயற்கை அரிசி மரபை தொடர்ந்து பாதுகாக்கிறோம்.
              </p>
            </div>

            <div>
              <h4 className="text-emerald-300 font-bold mb-6 text-sm uppercase tracking-widest">விரைவு இணைப்புகள்</h4>
              <div className="space-y-3 text-emerald-300/70">
                <a href="#home" className="hover:text-emerald-300 transition-colors block font-medium">முகப்பு</a>
                <a href="#about" className="hover:text-emerald-300 transition-colors block font-medium">பற்றி</a>
                <a href="#products" className="hover:text-emerald-300 transition-colors block font-medium">பொருட்கள்</a>
                <a href="#process" className="hover:text-emerald-300 transition-colors block font-medium">செயல்முறை</a>
              </div>
            </div>

            <div>
              <h4 className="text-emerald-300 font-bold mb-6 text-sm uppercase tracking-widest">தொடர்பு</h4>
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
              <h4 className="text-emerald-300 font-bold mb-6 text-sm uppercase tracking-widest">பின்தொடர்க</h4>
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
            <p className="text-emerald-300/70 mb-3 font-semibold">பாரம்பரிய அரிசி உற்பத்தி - மரபை பாதுகாக்கல், தர வழங்கல்</p>
            <p className="text-emerald-400/50 text-sm">© 2025 Iyarkaiarisi. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டுள்ளது.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
