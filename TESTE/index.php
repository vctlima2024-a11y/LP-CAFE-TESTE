<?php
// The Sensory Brew - Versão Limpa para Hospedagem PHP
$whatsapp_number = "55119955000";
$whatsapp_url = "https://wa.me/" . $whatsapp_number;
?>
<!DOCTYPE html>
<html lang="pt-BR" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Sensory Brew | Ritual de Alquimia do Café</title>
    
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,700;1,900&family=Manrope:wght@300;400;600;800&display=swap" rel="stylesheet">
    
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        headline: ['"Noto Serif"', 'serif'],
                        body: ['Manrope', 'sans-serif'],
                    },
                    colors: {
                        surface: '#131313',
                        primary: '#e9c349',
                        'on-primary': '#3c2f00',
                        secondary: '#e7bdb1',
                        tertiary: '#ffb59a',
                    }
                }
            }
        }
    </script>

    <style>
        body { background-color: #131313; color: white; }
        .cinematic-shadow { box-shadow: 0 40px 80px -20px rgba(60, 47, 0, 0.15); }
        .glass-card {
            background: rgba(58, 57, 57, 0.4);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
        }
    </style>
</head>
<body class="font-body selection:bg-primary selection:text-on-primary">

    <!-- Navigation -->
    <nav class="fixed top-0 w-full z-50 bg-[#131313]/80 backdrop-blur-xl border-b border-white/5 flex justify-between items-center px-6 md:px-12 py-6">
        <div class="text-2xl font-black text-primary italic font-headline tracking-tight">
            The Sensory Brew
        </div>
        <div class="hidden md:flex items-center gap-x-8">
            <a href="#story" class="font-headline tracking-tight text-sm text-primary border-b-2 border-primary pb-1">Our Story</a>
            <a href="#selection" class="font-headline tracking-tight text-sm text-white/70 hover:text-primary transition-colors duration-500">Bean Selection</a>
            <a href="#ritual" class="font-headline tracking-tight text-sm text-white/70 hover:text-primary transition-colors duration-500">Brewing Ritual</a>
            <a href="#experience" class="font-headline tracking-tight text-sm text-white/70 hover:text-primary transition-colors duration-500">Experience</a>
        </div>
        <a href="<?php echo $whatsapp_url; ?>" class="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold hover:scale-95 transition-transform duration-700 text-sm">
            Order Now
        </a>
    </nav>

    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div class="absolute inset-0 z-0">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlkvd5lpO_isu4zMwDWJ-PMHuhqF4_0C_5aL1qa_gn1E0yvFXZwfiTSKrlVI_l_p104qMPabGLTxczEvFhRG9gV8e_ll7x-3o1x9mEXnZa1G-GJeFbTt3FwAkVSZ6mYPRJV9D0HE6pKcSnqRDG0vBmdJRZnTCnPB1VmNuJVnpEPkMrat-H_WL8dNKjxAxAOflFnhgbuytXnAZVqmw3J8kgV3gwJ8w3ZjE-zhqrDE5wUBJm_NUszcWoJTU2S4D3Ll6C35crWv7glLw" 
                 class="w-full h-full object-cover opacity-60 scale-110" alt="Hero Coffee">
            <div class="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent"></div>
        </div>
        <div class="relative z-10 text-center px-6 max-w-5xl mx-auto">
            <span class="text-tertiary uppercase tracking-[0.3em] font-bold text-xs mb-6 block">Aura Roast • Edição Limitada</span>
            <h1 class="font-headline text-5xl md:text-8xl font-black text-primary leading-[1.1] mb-8 tracking-tighter">
                O silêncio que precede o primeiro gole.
            </h1>
            <p class="text-lg md:text-2xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
                Você não está apenas pedindo um café. Você está reivindicando dez minutos de sanidade em um mundo que nunca para. Grãos selecionados pela densidade da sombra, torrados sob a precisão do mestre alquimista.
            </p>
            <div class="flex flex-col md:flex-row items-center justify-center gap-6">
                <a href="<?php echo $whatsapp_url; ?>" class="bg-primary text-on-primary px-10 py-5 rounded-lg text-lg font-extrabold shadow-2xl hover:scale-105 transition-all">
                    RESERVAR MEU RITUAL
                </a>
                <div class="flex items-center gap-3 text-secondary border-b border-secondary/20 pb-1">
                    <span class="text-sm font-semibold tracking-wide">Disponibilidade Restrita hoje</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Story Section -->
    <section id="story" class="py-32 bg-[#1c1b1b] overflow-hidden">
        <div class="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div class="relative group">
                <div class="absolute -inset-4 bg-primary/10 blur-3xl rounded-full opacity-30"></div>
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJHeSxljfpL2nV46sCBAGeu5aMGVT4Ksq7yE6g9ey-Dib-AXbaC3ELIBor315Nqpl2jC-MYBEPZq6QolDX66-R3r6JfImlxA2-JQuDgMC2g6K3c1jpKA55bEU0mqIoRTIMxShHSM1_Uzero8soJB2Ypljlcd_w3c1o62ewVxefaKuCNmt6kuU9lz9I-GsAju8DOz7w_RonTwa_ovV4WOk9tbbuZb2RUfVd7TYLHAZtsALGNZuFHw5-0xLpXJdqwMEi-DBVcqEiaIk" 
                     class="relative rounded-xl cinematic-shadow z-10 w-full" alt="Story Image">
                <div class="absolute -bottom-8 -right-8 w-48 h-48 border border-primary/20 rounded-full flex items-center justify-center bg-surface/80 backdrop-blur-md z-20">
                    <span class="text-primary font-headline italic text-xl">Artesanal</span>
                </div>
            </div>
            <div class="space-y-8">
                <h2 class="font-headline text-4xl md:text-5xl text-white">Uma sinfonia tátil e olfativa.</h2>
                <div class="space-y-6 text-white/70 text-lg leading-relaxed">
                    <p>Feche os olhos. O som do moedor é apenas o prelúdio. Quando o vapor toca o ar, notas de chocolate amargo e casca de laranja queimada preenchem o vazio, transformando o ambiente em um santuário privado.</p>
                    <p>O calor da cerâmica feita à mão em suas mãos é o primeiro contato real com o presente. No Sensory Brew, não servimos cafeína para acordar; servimos alquimia para que você finalmente se sinta desperto.</p>
                    <p class="italic text-secondary">"A densidade do líquido, a persistência do aroma no paladar... é como se o tempo decidisse diminuir a marcha apenas para você."</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Offer Section -->
    <section id="selection" class="py-32 relative">
        <div class="max-w-5xl mx-auto px-8">
            <div class="bg-[#2a2a2a] rounded-3xl p-12 md:p-20 relative overflow-hidden border border-white/5">
                <div class="absolute top-0 right-0 p-8">
                    <span class="bg-primary/10 text-primary px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">Valor Exclusivo</span>
                </div>
                <div class="relative z-10 text-center md:text-left">
                    <h3 class="font-headline text-3xl md:text-5xl text-primary mb-6 italic">O Combo Ritual de Boas-Vindas</h3>
                    <p class="text-xl text-white/70 mb-12 max-w-2xl leading-relaxed">
                        Desenhamos a porta de entrada perfeita para o universo Aura Roast. Um pacote de experiência completa que custaria o dobro se adquirido separadamente, mas que oferecemos para sua primeira visita como um pacto de fidelidade.
                    </p>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-left">
                        <div class="space-y-2">
                            <span class="text-primary font-black text-2xl">01.</span>
                            <p class="text-white font-bold">Café Aura Single Origin</p>
                            <p class="text-sm text-white/50">V60 ou Sifão, extraído à sua mesa.</p>
                        </div>
                        <div class="space-y-2">
                            <span class="text-primary font-black text-2xl">02.</span>
                            <p class="text-white font-bold">Petit Four Alquimista</p>
                            <p class="text-sm text-white/50">Acompanhamento autoral harmonizado.</p>
                        </div>
                        <div class="space-y-2">
                            <span class="text-primary font-black text-2xl">03.</span>
                            <p class="text-white font-bold">Guia de Notas Sensoriais</p>
                            <p class="text-sm text-white/50">Mapa físico da origem e perfil do grão.</p>
                        </div>
                    </div>
                    <div class="flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-white/10">
                        <div>
                            <span class="text-white/40 block text-sm line-through">Valor Real: R$ 145,00</span>
                            <span class="text-4xl font-headline text-white font-bold">Por apenas R$ 68,00</span>
                        </div>
                        <a href="<?php echo $whatsapp_url; ?>" class="w-full md:w-auto bg-primary text-on-primary px-12 py-5 rounded-lg text-lg font-black tracking-tight hover:brightness-110 transition-all flex items-center justify-center">
                            REIVINDICAR MEU COMBO
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-[#0e0e0e] w-full py-24 border-t border-white/5">
        <div class="max-w-7xl mx-auto px-12 grid grid-cols-1 md:grid-cols-3 gap-16 text-center md:text-left">
            <div class="space-y-6">
                <div class="text-xl font-bold text-primary">The Sensory Brew</div>
                <p class="font-body text-secondary leading-relaxed">Crafted for the Midnight Alchemist. Uma jornada editorial através do sabor e da sombra.</p>
            </div>
            <div class="flex flex-col gap-4">
                <h4 class="text-primary font-bold mb-2">Links</h4>
                <a href="#" class="text-white/50 hover:text-primary transition-colors">Privacy Policy</a>
                <a href="#" class="text-white/50 hover:text-primary transition-colors">Contact</a>
            </div>
            <div class="space-y-4">
                <div class="text-primary font-bold">Localização</div>
                <p class="text-white/50">Rua da Alquimia, 1024<br />São Paulo, SP</p>
                <p class="text-white/50">WhatsApp: +55 11 99550-0000</p>
                <p class="text-xs opacity-30 pt-4">© 2024 The Sensory Brew. Crafted for the Midnight Alchemist.</p>
            </div>
        </div>
    </footer>

</body>
</html>
