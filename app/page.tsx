import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wheat as Grain, Leaf, Award, Users, Phone, Mail, MapPin, Clock, ChevronRight, Star, Sparkles } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-emerald-50 to-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-md border-b border-emerald-100">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src="newlogo.png" width="80" height="80" alt="Iyarkai Arisi Logo" className="rounded-lg shadow-sm" />
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-transparent">IYARKAI ARISI</span>
              <p className="text-xs text-emerald-600 font-medium">பாரம்பரிய அரிசி உற்பத்தி</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-1">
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
                className="px-4 py-2 rounded-lg text-emerald-700 hover:bg-emerald-100 hover:text-emerald-900 font-medium transition-all duration-200"
              >
                {item.ta}
              </a>
            ))}
          </nav>
          <a href="https://api.whatsapp.com/send/?phone=917598146980&text=Hi&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer">
            <Button className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 gap-2">
              <Sparkles className="h-4 w-4" />
              இப்போது விசாரிக்கவும்
            </Button>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-200 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-teal-200 to-transparent rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto text-center relative z-10">
          <Badge className="mb-4 bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 border-emerald-300 px-4 py-1.5 text-sm font-semibold">
            <Star className="h-4 w-4 mr-2 fill-current" />
            தலைமுறைகளாக நம்பிக்கை
          </Badge>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-emerald-900 via-teal-700 to-emerald-900 bg-clip-text text-transparent">தூய அரிசி,</span>
            <br />
            <span className="bg-gradient-to-r from-teal-500 to-emerald-600 bg-clip-text text-transparent">கால அளவிலான சுவை</span>
          </h1>
          <p className="text-xl md:text-2xl text-emerald-800 mb-10 max-w-3xl mx-auto leading-relaxed font-light">
            ஒவ்வொரு தானியத்தில் நூற்றாண்டுகளின் மரபு அனுபவ செய்யுங்கள். நாங்கள் பழைய முறைகளைப் பாதுகாத்து, சிறந்த தரமான அரிசியை உங்களுக்குக் கொண்டு வருகிறோம்.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-200 gap-2">
              <Grain className="h-5 w-5" />
              பொருட்களைக் காண்க
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-emerald-400 text-emerald-700 hover:bg-emerald-50 px-8 py-6 text-lg font-semibold transition-all duration-200 gap-2">
              எங்கள் செயல்முறையை அறியுங்கள்
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white/50 backdrop-blur">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-900 to-teal-700 bg-clip-text text-transparent">எங்கள் மரபு</h2>
            <p className="text-lg text-emerald-700 max-w-2xl mx-auto leading-relaxed">
              பாரம்பரியத்தில் வேரூன்றிய, சிறப்புக்கு நிবேதிக்கப்பட்ட. எங்கள் குடும்பம் தலைமுறைகளாக அரிசி செயல்முறையின் கலையை நன்றாக கற்றுக்கொண்டுள்ளது.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: "உயர்ந்த தரம்", description: "ஒவ்வொரு தானியமும் கவனமாக தேர்ந்தெடுக்கப்பட்டு, சிறந்த தர மற்றும் தூய்மையைப் பராமரிக்கவும் செயல்பட்டுள்ளது." },
              { icon: Leaf, title: "இயற்கையான செயல்முறை", description: "நாங்கள் பாரம்பரிய, இரசாயன-இல்லாத முறைகளைப் பயன்படுத்துகிறோம் இயற்கையான ஊட்டச்சத்து மற்றும் உண்மையான சுவையைப் பாதுகாக்க." },
              { icon: Users, title: "குடும்பங்களால் நம்பிக்கை", description: "ஆயிரக்கணக்கான குடும்பங்கள் தங்களின் தினசரி அரிசி தேவைக்கு எங்களை நம்புகின்றன, எங்களை ஒரு குடும்ப பெயரை செய்துள்ளது." },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Card key={idx} className="border-emerald-200/50 hover:shadow-xl hover:border-emerald-300 transition-all duration-300 bg-gradient-to-br from-emerald-50 to-white">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-emerald-600" />
                    </div>
                    <CardTitle className="text-emerald-900 text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-emerald-700 text-center leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 bg-gradient-to-br from-emerald-50 via-transparent to-teal-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-900 to-teal-700 bg-clip-text text-transparent">எங்கள் அரிசி வகைகள்</h2>
            <p className="text-lg text-emerald-700 max-w-2xl mx-auto leading-relaxed">
              வாசனையுடைய வகைகளிலிருந்து ஊட்டச்சத்துமிக்க விருப்பங்கள் வரை, ஒவ்வொரு உணவு மற்றும் விருப்பத்திற்குப் பொருத்தமான உயர்ந்த தரமான அரிசி வகைகளை வழங்குகிறோம்.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "மெருகு இல்லாத பொன்னி அரிசி", description: "இயற்கையாக உருவாக்கப்பட்ட, ஊட்டச்சத்தில் நிறைந்த", features: ["2+ ஆண்டு வயது", "உயர்ந்த தரம்", "பாரம்பரிய"], img: "unpolishedrice.png" },
              { name: "பழுப்பு அரிசி", description: "இயற்கையான தவிடு அடுக்குடன் முழு தானியம்", features: ["அதிக நார்", "வளமான ஊட்டச்சத்து", "இயற்கையாக செயல்பட்ட"], img: "brownrice.png" },
              { name: "சிவப்பு அரிசி", description: "சிவப்பு தவிடு அடுக்குடன் ஊட்டச்சத்திலிருந்து", features: ["உயர் ஆக்ஸிஜனேற்றிகள்", "தனித்துவமான சுவை", "ஆரோக்கிய நன்மைகள்"], img: "brownrice.png" },
              { name: "பொன்னி அரிசி", description: "பிரபல தென்னிந்திய குறுகிய-தானியம் வகை", features: ["பாரம்பரிய வகை", "சிறந்த தினசரி உணவு", "சிறந்த சுவை"], img: "ponnirice.png" },
            ].map((product, index) => (
              <div key={index} className="group">
                <Card className="border-emerald-200/50 hover:shadow-2xl hover:border-emerald-400 transition-all duration-300 bg-white h-full overflow-hidden">
                  <CardHeader className="p-4">
                    <div className="relative w-full h-40 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                      <img src={product.img} alt={product.name} className="h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <CardTitle className="text-emerald-900 text-lg">{product.name}</CardTitle>
                    <CardDescription className="text-emerald-700 text-sm">{product.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <ul className="space-y-2">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-emerald-700">
                          <Star className="h-3 w-3 fill-emerald-600 text-emerald-600 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 px-4 bg-gradient-to-r from-white via-emerald-50/50 to-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-900 to-teal-700 bg-clip-text text-transparent">பாரம்பரிய செயல்முறை</h2>
            <p className="text-lg text-emerald-700 max-w-2xl mx-auto leading-relaxed">
              ஒவ்வொரு படியும் இயற்கையான நன்மை மற்றும் உண்மையான சுவையைப் பாதுகாக்க கவனமாக செயல்பட்டுள்ளது
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-200 via-teal-300 to-emerald-200 -translate-y-1/2"></div>
            <div className="grid lg:grid-cols-4 gap-8 relative">
              {[
                { step: "1", title: "தேர்வு", description: "நம்பகமான விவசாயிகளிடமிருந்து சிறந்த நெல்களை கவனமாக தேர்ந்தெடுக்கல்" },
                { step: "2", title: "சுத்திகரிப்பு", description: "பாரம்பரிய சுத்திகரிப்பு முறைகளால் அசுத்தங்களை இயற்கையாக அகற்றுதல்" },
                { step: "3", title: "செயலாக்கம்", description: "தலைமுறைகளாக கடந்துவந்த பரீட்சிக்கப்பட்ட நுட்பங்கள்" },
                { step: "4", title: "பொதிதல்", description: "புதেயமை மற்றும் தரம் பாதுகாக்க சுத்தமான பொதிதல்" },
              ].map((process, index) => (
                <div key={index} className="text-center">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-emerald-600 to-teal-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 relative z-10">
                      {process.step}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-emerald-900 mb-2">{process.title}</h3>
                  <p className="text-emerald-700 leading-relaxed">{process.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-900 to-teal-700 bg-clip-text text-transparent">தொடர்பு கொள்ளுங்கள்</h2>
            <p className="text-lg text-emerald-700 max-w-2xl mx-auto leading-relaxed">
              சிறந்த பாரம்பரிய அரிசி அனுபவம் செய்ய தயாரா? எந்த விசாரணைக்கும் நாங்கள் இங்கே உள்ளோம்.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-3xl font-bold text-emerald-900 mb-8">தொடர்பு தகவல்</h3>
              <div className="space-y-6">
                {[
                  { icon: Phone, label: "+91 7598146980" },
                  { icon: Mail, label: "iyarkaiarisi@gmail.com" },
                  { icon: MapPin, label: "Tirunelveli, Tamil Nadu, India" },
                  { icon: Clock, label: "Mon-Sun: 9:00 AM - 8:00 PM" },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4 p-4 rounded-lg bg-white/50 hover:bg-white transition-colors duration-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-emerald-600" />
                      </div>
                      <span className="text-emerald-800 font-medium pt-1">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <Card className="border-emerald-200/50 shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-emerald-900 text-2xl">எங்களுக்கு செய்தி அனுப்புங்கள்</CardTitle>
                <CardDescription className="text-emerald-700">நாங்கள் 24 மணி நேரத்திற்குள் பதிலளிப்போம்</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-5" action="https://formsubmit.co/iyarkaiarisi@gmail.com" method="POST">
                  <div>
                    <label className="block text-sm font-semibold text-emerald-900 mb-2">முழு பெயர்</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-emerald-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-emerald-50/50"
                      placeholder="உங்கள் முழு பெயர்"
                      name="name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-emerald-900 mb-2">மின்னஞ்சல் முகவரி</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-emerald-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-emerald-50/50"
                      placeholder="உங்கள்@மின்னஞ்சல்.com"
                      name="email"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-emerald-900 mb-2">செய்தி</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-emerald-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-emerald-50/50 resize-none"
                      placeholder="உங்கள் தேவைகள் பற்றி எங்களுக்கு சொல்லுங்கள்..."
                      name="message"
                      required
                    ></textarea>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white py-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-200">
                    செய்தி அனுப்புங்கள்
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-emerald-900 via-teal-800 to-emerald-900 text-emerald-50 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="flex items-center gap-4">
              <img src="newlogo.png" width="80" height="80" alt="Logo" className="rounded-lg shadow-lg" />
              <div>
                <h3 className="text-xl font-bold">IYARKAI ARISI</h3>
                <p className="text-emerald-200 text-sm">பாரம்பரிய அரிசி உற்பத்தி</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">விரைவு இணைப்புகள்</h4>
              <div className="space-y-2 text-emerald-100">
                <a href="#about" className="hover:text-white transition-colors">பற்றி</a><br/>
                <a href="#products" className="hover:text-white transition-colors">பொருட்கள்</a><br/>
                <a href="#contact" className="hover:text-white transition-colors">தொடர்பு</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">தொடர்பு</h4>
              <p className="text-emerald-100">+91 7598146980</p>
              <p className="text-emerald-100">iyarkaiarisi@gmail.com</p>
            </div>
          </div>
          <div className="border-t border-emerald-700 pt-8 text-center text-emerald-200">
            <p className="mb-2">பாரம்பரிய அரிசி உற்பத்தி - மரபை பாதுகாக்கல், தர வழங்கல்</p>
            <p className="text-sm">© 2025 Iyarkaiarisi. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டுள்ளது.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
