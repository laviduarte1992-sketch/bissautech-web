import React from 'react';
import CatalogoServicos from './components/CatalogoServicos';
import AcademiaIA from './components/AcademiaIA';

const WHATSAPP_NUMBER = '447404550419';
const EMAIL_CONTACTO = 'laviduarte1992@gmail.com';

const PARCEIROS = [
  { nome: 'Granja Sintani', regiao: 'Bissau, Guiné-Bissau', detalhe: 'Comércio & Agro-negócio' },
  { nome: 'ROTA GB', regiao: 'Bissau, Guiné-Bissau', detalhe: 'Mobilidade & Reservas' },
  { nome: 'Osny Finance Group', regiao: 'Leeds, Reino Unido', detalhe: 'Simulação & Finanças' },
  { nome: 'Serviço Bom Dia', regiao: 'Bissau, Guiné-Bissau', detalhe: 'Comércio Geral' },
];

export default function App() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá, gostaria de solicitar um orçamento à SOLUÇÃO GLOBAL TECH GB.'
  )}`;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-white/10 bg-slate-900/80 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-emerald-400">
              Reino Unido • Portugal • Guiné-Bissau
            </p>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight">
              SOLUÇÃO GLOBAL TECH GB
            </h1>
          </div>

          <nav className="flex items-center gap-4 text-sm">
            <a href="#catalogo" className="hover:text-emerald-400 transition">
              Serviços
            </a>
            <a href="#academia-ia" className="hover:text-emerald-400 transition">
              Academia IA
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400 transition"
            >
              WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-4 py-14 text-center space-y-4">
          <span className="inline-block text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            Criado no Reino Unido • Crioulo (nativo) &amp; Português (fluente)
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Soluções Digitais, TI e Inteligência Artificial
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Desenvolvimento web, manutenção informática, plataformas à medida e formação prática
            em IA para empresas e instituições.
          </p>
        </section>

        <section id="catalogo" className="border-t border-white/10">
          <CatalogoServicos />
        </section>

        <section className="border-t border-white/10">
          <AcademiaIA />
        </section>

        <section className="border-t border-white/10 max-w-6xl mx-auto px-4 py-12">
          <h3 className="text-xl font-bold mb-6">Projetos &amp; Parceiros</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PARCEIROS.map((parceiro) => (
              <div
                key={parceiro.nome}
                className="p-4 rounded-xl border border-white/10 bg-white/5"
              >
                <div className="font-semibold">{parceiro.nome}</div>
                <div className="text-xs text-emerald-400 mt-1">{parceiro.detalhe}</div>
                <div className="text-xs text-slate-400 mt-2">{parceiro.regiao}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-900/60">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div>
            Powered by <strong className="text-slate-200">ENGENHEIRO LAVI DUARTE INDEQUE</strong>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href={`mailto:${EMAIL_CONTACTO}`} className="hover:text-emerald-400">
              {EMAIL_CONTACTO}
            </a>
            <span>•</span>
            <span>SOLUÇÃO GLOBAL TECH GB</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
