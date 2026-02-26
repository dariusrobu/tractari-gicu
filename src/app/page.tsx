import Image from "next/image";
import Link from "next/link";
import { Phone, Check, Zap, MessageCircle } from "lucide-react";
import ShareLocationButton from "@/components/ShareLocationButton";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header / Navigation */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-yellow-primary p-1.5 rounded">
                <Zap className="h-6 w-6 text-black" strokeWidth={2} fill="currentColor" />
              </div>
              <span className="text-xl font-extrabold tracking-tighter uppercase italic">
                Tractări <span className="text-yellow-primary">Gicu</span>
              </span>
            </div>
            <div className="hidden md:flex space-x-8 text-sm font-semibold uppercase tracking-wider">
              <Link href="#servicii" className="hover:text-yellow-primary transition">
                Servicii
              </Link>
              <Link href="#despre" className="hover:text-yellow-primary transition">
                Despre Noi
              </Link>
              <Link href="#siguranta" className="hover:text-yellow-primary transition">
                Siguranță
              </Link>
            </div>
            <a
              href="tel:0722123456"
              className="bg-yellow-primary text-black px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2"
            >
              <Phone className="h-4 w-4 fill-current" />
              SUNĂ ACUM
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative py-16 lg:py-24 overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1200"
            alt="Platformă auto"
            fill
            className="object-cover opacity-20 grayscale"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
          <div className="inline-block bg-yellow-primary text-black px-3 py-1 rounded font-bold text-xs uppercase mb-6 tracking-widest">
            Disponibil 24/7 în Sebeș & Autostradă
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tighter leading-none">
            AI RĂMAS ÎN PANĂ? <br />
            <span className="text-yellow-primary italic text-shadow-lg">AJUNGEM ÎN 5 MINUTE!</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mb-10 leading-relaxed">
            Tractări auto profesionale în Sebeș și nodul rutier A1/A10. Transportăm orice, de la autoturisme la dube mari și utilaje. Siguranță garantată prin asigurare CMR.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="tel:0722123456"
              className="btn-pulse bg-yellow-primary text-black px-8 py-5 rounded-xl font-extrabold text-xl flex items-center justify-center gap-3 shadow-2xl shadow-yellow-400/20"
            >
              <Phone className="h-6 w-6 fill-current" />
              0722 123 456
            </a>
            <ShareLocationButton />
          </div>

          <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-8 opacity-70 grayscale">
            <div className="flex items-center gap-2">
              <span className="font-bold border-2 border-white px-2 py-0.5 text-xs">CMR</span>
              <span className="text-xs font-semibold">ASIGURARE INCLUSĂ</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold border-2 border-white px-2 py-0.5 text-xs">15 ANI</span>
              <span className="text-xs font-semibold">EXPERIENȚĂ</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold border-2 border-white px-2 py-0.5 text-xs">24/7</span>
              <span className="text-xs font-semibold">NON-STOP</span>
            </div>
          </div>
        </div>
      </header>

      {/* Quick Stats/Features */}
      <section id="servicii" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-zinc-800 rounded-2xl bg-zinc-900/50">
              <div className="text-yellow-primary mb-4 text-4xl font-black">01</div>
              <h3 className="text-xl font-bold mb-3">Orice Vehicul</h3>
              <p className="text-zinc-400">
                De la mașini mici și SUV-uri, până la dube XXL și utilaje agricole. Avem 4 platforme autorizate pregătite de plecare.
              </p>
            </div>
            <div className="p-8 border border-zinc-800 rounded-2xl bg-zinc-900/50">
              <div className="text-yellow-primary mb-4 text-4xl font-black">02</div>
              <h3 className="text-xl font-bold mb-3">Timp de Răspuns</h3>
              <p className="text-zinc-400">
                Fiind localizați lângă nodul rutier Sebeș, urcăm pe autostradă în maxim 5 minute pentru a ajunge la tine.
              </p>
            </div>
            <div className="p-8 border border-zinc-800 rounded-2xl bg-zinc-900/50">
              <div className="text-yellow-primary mb-4 text-4xl font-black">03</div>
              <h3 className="text-xl font-bold mb-3">Siguranță Totală</h3>
              <p className="text-zinc-400">
                Mașina ta este în siguranță. Toate transporturile noastre beneficiază de asigurare CMR completă.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="despre" className="py-20 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2">
              <div className="relative h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-yellow-primary grayscale hover:grayscale-0 transition duration-500">
                <Image
                  src="https://images.unsplash.com/photo-1563220473-b565017045c4?auto=format&fit=crop&q=80&w=800"
                  alt="Tractari Gicu"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-yellow-primary font-bold uppercase tracking-widest text-sm mb-4">Cine suntem</h2>
              <h3 className="text-4xl font-extrabold mb-6">
                Afacere de familie, <br />
                Experiență de peste 15 ani.
              </h3>
              <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
                Nu suntem niște „amatori” cu o mașină împrumutată. Suntem o firmă din Sebeș, dedicată comunității și șoferilor aflați în dificultate. Mașinile noastre galbene sunt simbolul promptitudinii pe drumurile din județul Alba.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="h-6 w-6 text-yellow-primary shrink-0" strokeWidth={3} />
                  <span className="font-medium text-zinc-200">4 Platforme autorizate și verificate tehnic.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-6 w-6 text-yellow-primary shrink-0" strokeWidth={3} />
                  <span className="font-medium text-zinc-200">Personal cu experiență în manevre dificile.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-6 w-6 text-yellow-primary shrink-0" strokeWidth={3} />
                  <span className="font-medium text-zinc-200">Disponibili de Crăciun, Paște sau la 3 dimineața.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Insurance Section */}
      <section id="siguranta" className="py-12 bg-yellow-primary text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <div>
              <h2 className="text-3xl font-black mb-2 uppercase italic tracking-tighter leading-none">Asigurare CMR Inclusă</h2>
              <p className="font-bold text-black/70">Dacă se întâmplă ceva pe platformă, ești acoperit 100%.</p>
            </div>
            <div className="bg-black text-yellow-primary px-8 py-4 rounded-xl font-extrabold text-2xl">
              SIGURANȚĂ GARANTATĂ
            </div>
          </div>
        </div>
      </section>

      {/* GDPR Notification Area (Floating for accessibility) */}
      <div className="bg-zinc-800 text-xs text-zinc-500 py-4 px-4 text-center">
        <div className="max-w-7xl mx-auto">
          <p>GDPR: Prin apăsarea butonului „Trimite Locația”, sunteți de acord cu partajarea coordonatelor GPS exclusiv în scopul intervenției de tractare. Nu stocăm datele dumneavoastră pe serverele noastre.</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl font-extrabold tracking-tighter uppercase italic">
                Tractări <span className="text-yellow-primary">Gicu</span>
              </span>
            </div>
            <p className="text-zinc-500 max-w-sm mb-6 leading-relaxed">
              Partenerul tău de încredere pentru tractări auto în Sebeș, Alba Iulia și pe segmentele de autostradă A1 și A10.
            </p>
            <div className="flex gap-4">
              <a href="tel:0722123456" className="text-zinc-400 hover:text-yellow-primary transition">
                <span className="sr-only">Telefon</span>
                <Phone className="h-6 w-6 fill-current" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-sm tracking-widest">Contact Rapid</h4>
            <ul className="space-y-4 text-zinc-400">
              <li>Sebeș, Jud. Alba</li>
              <li>Lângă Nod Rutier A1/A10</li>
              <li className="text-white font-bold">0722 123 456</li>
              <li>24 ore / 7 zile</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-sm tracking-widest">Legal</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li>
                <Link href="#" className="hover:text-yellow-primary">
                  Politică Cookies
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-primary">
                  Protecția Datelor (GDPR)
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-primary">
                  Termeni și Condiții
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-zinc-900 text-center">
          <p className="text-zinc-600 text-xs">
            &copy; 2023 Tractări Gicu. Toate drepturile rezervate. <br />
            <span className="mt-2 block">Created by: Freelancer | Website: </span>
          </p>
        </div>
      </footer>

      {/* Mobile Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 p-4 flex gap-4 md:hidden">
        <a
          href="tel:0722123456"
          className="flex-1 bg-yellow-primary text-black flex items-center justify-center gap-2 py-4 rounded-2xl font-black shadow-lg"
        >
          <Phone className="h-6 w-6 fill-current" />
          SUNĂ ACUM
        </a>
        <a
          href="https://wa.me/40722123456"
          className="bg-green-600 text-white p-4 rounded-2xl shadow-lg flex items-center justify-center"
        >
          <MessageCircle className="h-6 w-6 fill-current" />
        </a>
      </div>
    </div>
  );
}