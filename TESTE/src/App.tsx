/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Coffee, 
  Globe, 
  Sparkles, 
  Clock, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Twitter,
  MapPin,
  Phone
} from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/55119955000";

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-[#131313]/80 backdrop-blur-xl border-b border-white/5 flex justify-between items-center px-6 md:px-12 py-6">
    <div className="text-2xl font-black text-primary italic font-headline tracking-tight">
      The Sensory Brew
    </div>
    <div className="hidden md:flex items-center gap-x-8">
      <a href="#story" className="font-headline tracking-tight text-sm text-primary border-b-2 border-primary pb-1">Our Story</a>
      <a href="#selection" className="font-headline tracking-tight text-sm text-white/70 hover:text-primary transition-colors duration-500">Bean Selection</a>
      <a href="#ritual" className="font-headline tracking-tight text-sm text-white/70 hover:text-primary transition-colors duration-500">Brewing Ritual</a>
      <a href="#experience" className="font-headline tracking-tight text-sm text-white/70 hover:text-primary transition-colors duration-500">Experience</a>
    </div>
    <a 
      href={WHATSAPP_LINK}
      className="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold hover:scale-95 transition-transform duration-700 flex items-center justify-center text-sm"
    >
      Order Now
    </a>
  </nav>
);

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
    <div className="absolute inset-0 z-0">
      <img 
        alt="Cinematic close-up of dark coffee" 
        className="w-full h-full object-cover opacity-60 scale-110" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlkvd5lpO_isu4zMwDWJ-PMHuhqF4_0C_5aL1qa_gn1E0yvFXZwfiTSKrlVI_l_p104qMPabGLTxczEvFhRG9gV8e_ll7x-3o1x9mEXnZa1G-GJeFbTt3FwAkVSZ6mYPRJV9D0HE6pKcSnqRDG0vBmdJRZnTCnPB1VmNuJVnpEPkMrat-H_WL8dNKjxAxAOflFnhgbuytXnAZVqmw3J8kgV3gwJ8w3ZjE-zhqrDE5wUBJm_NUszcWoJTU2S4D3Ll6C35crWv7glLw"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent"></div>
    </div>
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.2 }}
      className="relative z-10 text-center px-6 max-w-5xl mx-auto"
    >
      <span className="text-tertiary uppercase tracking-[0.3em] font-bold text-xs mb-6 block">Aura Roast • Edição Limitada</span>
      <h1 className="font-headline text-5xl md:text-8xl font-black text-primary leading-[1.1] mb-8 tracking-tighter">
        O silêncio que precede o primeiro gole.
      </h1>
      <p className="font-body text-lg md:text-2xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
        Você não está apenas pedindo um café. Você está reivindicando dez minutos de sanidade em um mundo que nunca para. Grãos selecionados pela densidade da sombra, torrados sob a precisão do mestre alquimista.
      </p>
      <div className="flex flex-col md:flex-row items-center justify-center gap-6">
        <a 
          href={WHATSAPP_LINK}
          className="bg-primary text-on-primary px-10 py-5 rounded-lg text-lg font-extrabold shadow-2xl hover:bg-primary/90 transition-all duration-500 scale-100 hover:scale-105 active:scale-95 flex items-center justify-center"
        >
          RESERVAR MEU RITUAL
        </a>
        <div className="flex items-center gap-3 text-secondary border-b border-secondary/20 pb-1">
          <Clock size={18} />
          <span className="text-sm font-semibold tracking-wide">Disponibilidade Restrita hoje</span>
        </div>
      </div>
    </motion.div>
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[0.5px] h-32 bg-gradient-to-b from-primary to-transparent opacity-50"></div>
  </section>
);

const StorySection = () => (
  <section id="story" className="py-32 bg-[#1c1b1b] overflow-hidden">
    <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative group"
      >
        <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full opacity-30 group-hover:opacity-50 transition-opacity"></div>
        <img 
          alt="Preparation of coffee ritual" 
          className="relative rounded-xl cinematic-shadow z-10 w-full" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJHeSxljfpL2nV46sCBAGeu5aMGVT4Ksq7yE6g9ey-Dib-AXbaC3ELIBor315Nqpl2jC-MYBEPZq6QolDX66-R3r6JfImlxA2-JQuDgMC2g6K3c1jpKA55bEU0mqIoRTIMxShHSM1_Uzero8soJB2Ypljlcd_w3c1o62ewVxefaKuCNmt6kuU9lz9I-GsAju8DOz7w_RonTwa_ovV4WOk9tbbuZb2RUfVd7TYLHAZtsALGNZuFHw5-0xLpXJdqwMEi-DBVcqEiaIk"
          referrerPolicy="no-referrer"
        />
        <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-primary/20 rounded-full flex items-center justify-center bg-surface/80 backdrop-blur-md z-20">
          <span className="text-primary font-headline italic text-xl">Artesanal</span>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="space-y-8"
      >
        <h2 className="font-headline text-4xl md:text-5xl text-white">Uma sinfonia tátil e olfativa.</h2>
        <div className="space-y-6 text-white/70 text-lg leading-relaxed">
          <p>Feche os olhos. O som do moedor é apenas o prelúdio. Quando o vapor toca o ar, notas de chocolate amargo e casca de laranja queimada preenchem o vazio, transformando o ambiente em um santuário privado.</p>
          <p>O calor da cerâmica feita à mão em suas mãos é o primeiro contato real com o presente. No Sensory Brew, não servimos cafeína para acordar; servimos alquimia para que você finalmente se sinta desperto.</p>
          <p className="italic text-secondary">"A densidade do líquido, a persistência do aroma no paladar... é como se o tempo decidisse diminuir a marcha apenas para você."</p>
        </div>
      </motion.div>
    </div>
  </section>
);

const OfferSection = () => (
  <section id="selection" className="py-32 relative">
    <div className="max-w-5xl mx-auto px-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-[#2a2a2a] rounded-3xl p-12 md:p-20 relative overflow-hidden border border-white/5"
      >
        <div className="absolute top-0 right-0 p-8">
          <span className="bg-primary/10 text-primary px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">Valor Exclusivo</span>
        </div>
        <div className="relative z-10 text-center md:text-left">
          <h3 className="font-headline text-3xl md:text-5xl text-primary mb-6 italic">O Combo Ritual de Boas-Vindas</h3>
          <p className="text-xl text-white/70 mb-12 max-w-2xl leading-relaxed">
            Desenhamos a porta de entrada perfeita para o universo Aura Roast. Um pacote de experiência completa que custaria o dobro se adquirido separadamente, mas que oferecemos para sua primeira visita como um pacto de fidelidade.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-left">
            <div className="space-y-2">
              <span className="text-primary font-black text-2xl">01.</span>
              <p className="text-white font-bold">Café Aura Single Origin</p>
              <p className="text-sm text-white/50">V60 ou Sifão, extraído à sua mesa.</p>
            </div>
            <div className="space-y-2">
              <span className="text-primary font-black text-2xl">02.</span>
              <p className="text-white font-bold">Petit Four Alquimista</p>
              <p className="text-sm text-white/50">Acompanhamento autoral harmonizado.</p>
            </div>
            <div className="space-y-2">
              <span className="text-primary font-black text-2xl">03.</span>
              <p className="text-white font-bold">Guia de Notas Sensoriais</p>
              <p className="text-sm text-white/50">Mapa físico da origem e perfil do grão.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-white/10">
            <div>
              <span className="text-white/40 block text-sm line-through">Valor Real: R$ 145,00</span>
              <span className="text-4xl font-headline text-white font-bold">Por apenas R$ 68,00</span>
            </div>
            <a 
              href={WHATSAPP_LINK}
              className="w-full md:w-auto bg-primary text-on-primary px-12 py-5 rounded-lg text-lg font-black tracking-tight hover:brightness-110 transition-all flex items-center justify-center"
            >
              REIVINDICAR MEU COMBO
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const Features = () => (
  <section id="ritual" className="py-32 bg-surface">
    <div className="max-w-7xl mx-auto px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        {[
          {
            icon: <Globe className="text-primary" size={40} />,
            title: "Origem Curada",
            desc: "Não compramos café, adotamos microlotes. Cada grão tem um CEP, uma história e uma altitude que você pode sentir na língua."
          },
          {
            icon: <Sparkles className="text-primary" size={40} />,
            title: "Maestria Técnica",
            desc: "Nossos baristas são químicos do sabor. A temperatura da água é controlada ao grau, e o tempo de infusão ao milissegundo."
          },
          {
            icon: <Coffee className="text-primary" size={40} />,
            title: "Santuário Privado",
            desc: "Um ambiente projetado para o isolamento acústico e visual. Sem telas, sem pressa, apenas a iluminação âmbar e o seu café."
          }
        ].map((feature, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="text-center space-y-6"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto border border-primary/20">
              {feature.icon}
            </div>
            <h4 className="font-headline text-2xl text-white">{feature.title}</h4>
            <p className="text-white/60 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const SocialProof = () => (
  <section className="py-32 bg-[#0e0e0e] relative overflow-hidden">
    <div className="max-w-5xl mx-auto px-8 text-center">
      <h2 className="font-headline text-4xl mb-16 text-white">Onde o tempo é a moeda de luxo.</h2>
      <div className="space-y-12">
        <p className="text-2xl font-light italic text-white/70 leading-relaxed">
          Você não encontrará filas barulhentas aqui. O que você encontrará são criativos em busca de clareza, investidores planejando o próximo passo em silêncio e entusiastas que sabem que a pressa é o maior inimigo do paladar. No Sensory Brew, a elite da cidade se encontra na discrição de uma poltrona de couro e no aroma de um grão etíope raro.
        </p>
        <div className="flex justify-center items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
          <span className="font-headline font-bold text-xl">Gazeta Gourmet</span>
          <span className="font-headline font-bold text-xl">L'Officiel</span>
          <span className="font-headline font-bold text-xl">Vogue Living</span>
        </div>
      </div>
    </div>
  </section>
);

const FAQ = () => (
  <section id="experience" className="py-32 bg-surface">
    <div className="max-w-4xl mx-auto px-8 text-center space-y-16">
      <div className="space-y-6">
        <h2 className="font-headline text-3xl text-primary">Você pode estar se perguntando...</h2>
        <div className="space-y-8 text-white/70 text-lg">
          <p>Muitos hesitam pensando que um café artesanal demanda tempo demais. A verdade é que os nossos rituais levam exatamente 4 minutos para serem servidos. O tempo que você gasta no Sensory Brew não é tempo perdido, é tempo investido em restaurar sua capacidade de foco.</p>
          <p>E sobre o valor? Um café comum é apenas cafeína. O Sensory Brew é uma experiência multissensorial que redefine o seu padrão de prazer. O custo de um ingresso para o cinema é maior, e dura menos.</p>
        </div>
      </div>
      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="bg-gradient-to-br from-primary/20 to-transparent p-12 rounded-2xl border border-primary/20 relative overflow-hidden"
      >
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary blur-[100px] opacity-20"></div>
        <h3 className="font-headline text-3xl text-white mb-4">Convite: A Hora de Ouro</h3>
        <p className="mb-8 text-white/60">Apenas 12 vagas disponíveis diariamente para o Ritual de Boas-Vindas entre 14h e 16h. Garanta seu lugar agora e receba um upgrade para o Grão Reserva do Mestre sem custo adicional.</p>
        <a 
          href={WHATSAPP_LINK}
          className="bg-primary text-on-primary px-12 py-5 rounded-lg text-lg font-black hover:scale-105 transition-all flex items-center justify-center"
        >
          RESERVAR AGORA (VAGAS LIMITADAS)
        </a>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#0e0e0e] w-full py-24 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-12 grid grid-cols-1 md:grid-cols-3 gap-16 text-center md:text-left">
      <div className="space-y-6">
        <div className="text-xl font-bold text-primary">The Sensory Brew</div>
        <p className="font-body text-secondary leading-relaxed">Crafted for the Midnight Alchemist. Uma jornada editorial através do sabor e da sombra.</p>
        <div className="flex justify-center md:justify-start gap-4">
          <Instagram size={20} className="text-white/50 hover:text-primary cursor-pointer" />
          <Facebook size={20} className="text-white/50 hover:text-primary cursor-pointer" />
          <Twitter size={20} className="text-white/50 hover:text-primary cursor-pointer" />
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <h4 className="text-primary font-bold mb-2">Links</h4>
        <a href="#" className="text-white/50 hover:text-primary transition-colors">Privacy Policy</a>
        <a href="#" className="text-white/50 hover:text-primary transition-colors">Shipping Info</a>
        <a href="#" className="text-white/50 hover:text-primary transition-colors">Wholesale</a>
        <a href="#" className="text-white/50 hover:text-primary transition-colors">Contact</a>
      </div>
      <div className="space-y-4">
        <div className="text-primary font-bold">Localização</div>
        <div className="flex items-start justify-center md:justify-start gap-3 text-white/50">
          <MapPin size={20} className="shrink-0" />
          <p>Rua da Alquimia, 1024<br />São Paulo, SP</p>
        </div>
        <div className="flex items-center justify-center md:justify-start gap-3 text-white/50">
          <Phone size={20} />
          <p>+55 11 99550-0000</p>
        </div>
        <p className="text-xs opacity-30 pt-4">© 2024 The Sensory Brew. Crafted for the Midnight Alchemist.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-surface selection:bg-primary selection:text-on-primary">
      <Navbar />
      <main>
        <Hero />
        <StorySection />
        <OfferSection />
        <Features />
        <SocialProof />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
