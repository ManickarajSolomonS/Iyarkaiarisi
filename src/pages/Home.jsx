import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Leaf, Sprout, Wheat, PackageCheck, MessageCircle, ShieldCheck, CookingPot, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import { ScrollReveal } from "../components/ScrollReveal";
import { buildWhatsAppLink } from "../utils/whatsapp";

const heroImage = "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=90";
const brands = [{name:"ANIL",mark:"A"},{name:"ULAVAN",mark:"உ"},{name:"CHITTU PURA",mark:"ச"}];

export default function Home() {
  const { language, t } = useLanguage();
  const ta = language === "ta";
  const wa = buildWhatsAppLink("Hello Iyarkai Arisi, I would like to enquire about your boiled rice brands and varieties. Please share availability and pack sizes.");
  return <>
    <section className="hero" style={{backgroundImage:`linear-gradient(90deg,rgba(9,27,18,.82),rgba(9,27,18,.12)),linear-gradient(0deg,rgba(9,27,18,.45),transparent 45%),url("${heroImage}")`}}>
      <div className="hero-grain"/>
      <motion.div className="hero-content" initial={{opacity:0,y:48}} animate={{opacity:1,y:0}} transition={{duration:1.1,ease:[.2,.7,.2,1]}}>
        <span className="eyebrow">{ta?"தென்னிந்திய பாரம்பரியம் · புழுங்கல் அரிசி":"SOUTH INDIAN HERITAGE · PARBOILED RICE"}</span>
        <h1>{ta?<>பாரம்பரியத்தின்<br/><em>நல்லுணவு.</em></>:<>Tradition, served<br/><em>beautifully.</em></>}</h1>
        <p>{ta?"இயற்கை அரிசியின் கீழ், எங்கள் மூன்று அரிசி பிராண்டுகள் மற்றும் புழுங்கல் அரிசி வகைகளை அறிந்துகொள்ளுங்கள்.":"Meet three distinctive rice brands and a considered collection of South Indian boiled rice, brought together by Iyarkai Arisi."}</p>
        <div className="hero-actions"><Link className="button button-gold" to="/products">{ta?"அரிசி வகைகளைப் பாருங்கள்":"Explore the rice collection"} <ArrowUpRight size={17}/></Link><Link className="button button-outline" to="/about">{ta?"எங்கள் கதையை அறிய":"Discover our story"}</Link></div>
      </motion.div>
      <div className="hero-bottom"><span>01 / 05</span><span className="scroll-cue">{ta?"தொடர்ந்து பாருங்கள்":"SCROLL TO DISCOVER"} <ArrowDown size={14}/></span><span>IYARKAI ARISI · TAMIL NADU</span></div>
    </section>
    <section className="intro-section section-pad">
      <div className="intro-left"><span className="eyebrow eyebrow-dark">{ta?"எங்கள் அடையாளம்":"A SOUTH INDIAN RICE HOUSE"}</span><h2>{ta?"ஒவ்வொரு உணவிலும் ஒரு பாரம்பரியம்.":"A familiar grain. A place at every table."}</h2></div>
      <ScrollReveal className="intro-right"><p>{ta?"இயற்கை அரிசி, பாரம்பரிய புழுங்கல் அரிசி வகைகளை குடும்பங்களுக்கும் வணிக வாடிக்கையாளர்களுக்கும் அறிமுகப்படுத்துகிறது. எங்கள் தயாரிப்புகள், பிராண்டுகள் மற்றும் செயல்முறைகள் குறித்து தெளிவான தகவல்களைப் பகிர்வதே எங்கள் நோக்கம்.":"Iyarkai Arisi brings together traditional boiled rice varieties for homes and business customers. We want every visitor to understand what we offer, discover the right rice for their kitchen and speak with our team easily."}</p><Link className="text-link" to="/about">{ta?"இயற்கை அரிசி பற்றி":"More about Iyarkai Arisi"} <ArrowUpRight size={16}/></Link></ScrollReveal>
    </section>
    <section className="brand-section section-pad">
      <div className="section-heading"><div><span className="eyebrow eyebrow-dark">{ta?"எங்கள் பிராண்டுகள்":"THREE DISTINCTIVE IDENTITIES"}</span><h2>{ta?"எங்கள் அரிசி பிராண்டுகள்.":"Meet our rice brands."}</h2></div><p className="section-side-note">{ta?"இயற்கை அரிசியின் கீழ்.":"Part of the Iyarkai Arisi family."}</p></div>
      <div className="brand-grid">{brands.map((b,i)=><motion.div className={`brand-tile brand-tile-${i+1}`} key={b.name} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}}><span className="brand-tile-mark">{b.mark}</span><span className="brand-tile-kicker">IYARKAI ARISI PRESENTS</span><strong>{b.name}</strong><small>BRAND RICE</small><span className="brand-tile-line"/></motion.div>)}</div>
      <p className="brand-disclaimer">{ta?"ஒவ்வொரு பிராண்டின் கீழ் கிடைக்கும் தயாரிப்புகள் மற்றும் பாக்கெட் அளவுகளுக்கு எங்களைத் தொடர்புகொள்ளுங்கள்.":"Ask our team which products and pack sizes are currently available under each brand."}</p>
    </section>
    <section className="products-section section-pad">
      <div className="section-heading"><div><span className="eyebrow eyebrow-dark">{ta?"எங்கள் புழுங்கல் அரிசி தொகுப்பு":"OUR BOILED RICE COLLECTION"}</span><h2>{ta?"உங்கள் சமையலறைக்கான தேர்வுகள்.":"Find your everyday favourite."}</h2></div><Link className="text-link" to="/products">{t.common.viewAll} <ArrowUpRight size={16}/></Link></div>
      <div className="product-grid">{products.map((p,i)=><ProductCard key={p.slug} product={p} index={i}/>)}</div>
      <div className="boiled-note"><span className="boiled-note-icon"><CookingPot size={22}/></span><div><strong>{ta?"எங்கள் தயாரிப்புகள் அனைத்தும் புழுங்கல் அரிசி.":"Every variety in this collection is boiled (parboiled) rice."}</strong><p>{ta?"வகை, தரம் மற்றும் பாக்கெட் அளவுகள் குறித்து எங்கள் குழுவிடம் கேளுங்கள்.":"For exact product specifications, current availability and pack sizes, please enquire with our team."}</p></div></div>
    </section>
    <section className="image-story"><div className="image-story-photo"/><div className="image-story-copy"><span className="eyebrow">{ta?"வயலிலிருந்து உணவு மேசை வரை":"FROM FIELD TO FAMILY"}</span><h2>{ta?<>நல்ல உணவின் தொடக்கம்<br/><em>நம்பிக்கையில்.</em></>:<>Good food begins<br/><em>with trust.</em></>}</h2><p>{ta?"நெல் தேர்வு, சுத்தம் செய்தல், புழுங்கல் செயல்முறை, அரிசி தயாரித்தல் மற்றும் பொதி செய்தல் ஆகியவற்றை உண்மையான படங்களுடன் பகிர்வோம்.":"We believe customers should understand how their rice is prepared. Explore the steps behind paddy selection, cleaning, parboiling, milling and packing."}</p><Link className="text-link text-link-light" to="/process">{t.nav.process} <ArrowUpRight size={16}/></Link></div></section>
    <section className="trust-section section-pad"><div className="section-heading"><div><span className="eyebrow eyebrow-dark">{ta?"தெளிவான தகவல் · எளிய தொடர்பு":"CLARITY AT EVERY STEP"}</span><h2>{ta?"தெரிந்துகொள்ளுங்கள். தேர்ந்தெடுங்கள். தொடர்புகொள்ளுங்கள்.":"Know your rice. Choose with confidence."}</h2></div></div>
      <div className="trust-grid"><article><span><ShieldCheck/></span><h3>{ta?"தெளிவான தயாரிப்பு விவரங்கள்":"Clear product information"}</h3><p>{ta?"ஒவ்வொரு அரிசி வகைக்கும் தனிப்பட்ட விவரங்கள்.":"Understand the variety, rice type and available pack options before enquiring."}</p></article><article><span><CookingPot/></span><h3>{ta?"சமையலுக்கான வழிகாட்டுதல்":"Cooking guidance"}</h3><p>{ta?"உங்கள் தேவைக்கேற்ற அரிசி வகையைத் தேர்ந்தெடுக்க உதவி.":"Ask us about cooking use, preparation and the right variety for your kitchen."}</p></article><article><span><Truck/></span><h3>{ta?"வீடு மற்றும் வணிக விசாரணைகள்":"Home and trade enquiries"}</h3><p>{ta?"சில்லறை, மொத்த மற்றும் விநியோக விசாரணைகளுக்கு தொடர்புகொள்ளுங்கள்.":"Speak to our team about household purchases, wholesale and distribution enquiries."}</p></article></div>
    </section>
    <section className="process-band"><div className="process-band-image"/><div className="process-band-content"><span className="eyebrow">{t.home.processEyebrow}</span><h2>{t.home.processTitle}</h2><p>{t.home.processText}</p><div className="process-icons"><span><Sprout/><small>Paddy</small></span><span><Wheat/><small>Cleaning</small></span><span><Leaf/><small>Processing</small></span><span><PackageCheck/><small>Packing</small></span></div><Link className="button button-gold" to="/process">{t.common.learn} <ArrowUpRight size={17}/></Link></div></section>
    <section className="cta-section section-pad"><div className="cta-leaf"><Leaf size={44}/></div><span className="eyebrow eyebrow-dark">{ta?"உங்கள் விசாரணையை வரவேற்கிறோம்":"LET'S FIND YOUR RICE"}</span><h2>{ta?"உங்கள் குடும்பத்திற்கான அரிசியைத் தேர்ந்தெடுங்கள்.":"Let's find the right rice for your table."}</h2><p>{ta?"பிராண்டுகள், அரிசி வகைகள், இருப்பு மற்றும் பாக்கெட் அளவுகள் குறித்து எங்களிடம் கேளுங்கள்.":"Ask us about our brands, boiled rice varieties, current availability and pack sizes."}</p><div className="cta-actions"><Link to="/contact" className="button button-green">{t.nav.contact} <ArrowUpRight size={17}/></Link>{wa?<a className="button button-gold" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17}/>{t.common.enquire} <ArrowUpRight size={16}/></a>:<span className="config-hint">Add your WhatsApp number in src/config/site.js to activate direct enquiries.</span>}</div></section>
  </>;
}
