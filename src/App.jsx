import React, { useState } from 'react';
import {
  ShieldCheck, Cpu, Database, Network, Globe, Award, ExternalLink,
  ChevronRight, Calculator, ShoppingBag, CheckCircle, Search, ArrowRight,
  Layers, Lock, Server, FileText, CreditCard, RefreshCw, Terminal, Star, Wrench,
  Mail, Phone, MapPin, MessageSquare
} from 'lucide-react';
import CatalogoServicos from './components/CatalogoServicos';
import AcademiaIA from './components/AcademiaIA';

const WHATSAPP_NUMBER = '447404550419';

const PARCEIROS = [
  { nome: 'Granja Sintani', regiao: 'Bissau, Guiné-Bissau', detalhe: 'Comércio & Agro-negócio' },
  { nome: 'ROTA GB', regiao: 'Bissau, Guiné-Bissau', detalhe: 'Mobilidade & Reservas' },
  { nome: 'Osny Finance Group', regiao: 'Leeds, Reino Unido', detalhe: 'Simulação & Finanças' },
  { nome: 'Serviço Bom Dia', regiao: 'Bissau, Guiné-Bissau', detalhe: 'Comércio Geral' }
];

export default function App() {
  const [secaoAtiva, setSecaoAtiva] = useState('catalogo');
  const [moeda, setMoeda] = useState('GBP');
  const [regiaoCliente, setRegiaoCliente] = useState('Reino Unido / Portugal / Guiné-Bissau');
  const [nomeCliente, setNomeCliente] = useState('');
  const [notasOrcamento, setNotasOrcamento] = useState('');
  const [pedidoEnviado, setPedidoEnviado] = useState(false);

  const abrirWhatsAppOrcamento = (e) => {
    e.preventDefault();
    const texto = [
      'Olá SOLUÇÃO GLOBAL TECH GB, gostaria de solicitar um orçamento (Sob orçamento).',
      nomeCliente ? `Nome: ${nomeCliente}` : null,
      `Região: ${regiaoCliente}`,
      notasOrcamento ? `Detalhes: ${notasOrcamento}` : null
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setPedidoEnviado(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Cabeçalho */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500 text-slate-950 font-black flex items-center justify-center">
              S
            </div>
            <div>
              <div className="font-bold tracking-tight text-white leading-tight">
                SOLUÇÃO GLOBAL TECH GB
              </div>
              <div className="text-[11px] uppercase tracking-wider text-emerald-400">
                Tecnologia &amp; IA • Sob Orçamento
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-2 text-sm">
            <button
              type="button"
              onClick={() => setSecaoAtiva('catalogo')}
              className={`px-3 py-1.5 rounded-lg transition ${
                secaoAtiva === 'catalogo'
                  ? 'bg-emerald-500 text-slate-950 font-semibold'
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              Catálogo
            </button>
            <button
              type="button"
              onClick={() => setSecaoAtiva('academia')}
              className={`px-3 py-1.5 rounded-lg transition ${
                secaoAtiva === 'academia'
                  ? 'bg-emerald-500 text-slate-950 font-semibold'
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              Academia de IA Grátis
            </button>
            <a
              href="#orcamento"
              className="px-3 py-1.5 rounded-lg border border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/10 transition flex items-center gap-1.5"
            >
              <MessageSquare className="w-4 h-4" />
              Pedir Orçamento
            </a>
            <select
              aria-label="Referência regional"
              value={moeda}
              onChange={(e) => setMoeda(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-white/15 text-xs"
            >
              <option value="GBP">UK / Referência</option>
              <option value="EUR">Portugal / UE</option>
              <option value="XOF">Guiné-Bissau (FCFA)</option>
            </select>
          </nav>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="flex-1">
        <section className="border-b border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 py-10 px-4">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                <Globe className="w-3.5 h-3.5" />
                Reino Unido • Portugal • Guiné-Bissau
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white">
                Soluções Digitais, Infraestrutura e IA Sob Orçamento
              </h1>
              <p className="text-sm md:text-base text-slate-300">
                Sem tabelas rígidas: cada projeto é avaliado à medida da sua operação, com
                atendimento direto via WhatsApp e formação gratuita em português.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-xs text-slate-300">
              <span className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Suporte Técnico
              </span>
              <span className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                <Cpu className="w-4 h-4 text-emerald-400" /> IA &amp; Automação
              </span>
              <span className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                <Database className="w-4 h-4 text-emerald-400" /> Sistemas Web
              </span>
            </div>
          </div>
        </section>

        {/* Catálogo modular (sem preços fixos) */}
        <section className="py-10 px-4 max-w-6xl mx-auto">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Catálogo de Serviços — SOLUÇÃO GLOBAL TECH GB
              </h2>
              <p className="text-sm text-slate-400">
                Todos os serviços são apresentados sob orçamento ou contacto direto via WhatsApp.
              </p>
            </div>
            <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-emerald-300">
              Sob orçamento
            </span>
          </div>

          <CatalogoServicos moedaPreferida={moeda} />
        </section>

        {/* Academia de IA Grátis */}
        <div className="border-t border-white/10 bg-slate-900/40">
          <AcademiaIA />
        </div>

        {/* Pedido direto via WhatsApp */}
        <section id="orcamento" className="py-12 px-4 max-w-6xl mx-auto border-t border-white/10">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
            <div className="flex items-center gap-2 text-emerald-400 text-xs uppercase tracking-wider mb-2">
              <Calculator className="w-4 h-4" />
              Consulta &amp; Orçamento
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Solicitar Proposta Personalizada
            </h2>
            <p className="text-sm text-slate-300 mb-6">
              Envie os detalhes do seu projeto diretamente para o WhatsApp da equipa.
            </p>

            <form onSubmit={abrirWhatsAppOrcamento} className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                value={nomeCliente}
                onChange={(e) => setNomeCliente(e.target.value)}
                placeholder="Seu nome ou empresa"
                className="px-3.5 py-2.5 rounded-lg bg-slate-950 border border-white/15 text-sm"
              />
              <select
                value={regiaoCliente}
                onChange={(e) => setRegiaoCliente(e.target.value)}
                className="px-3.5 py-2.5 rounded-lg bg-slate-950 border border-white/15 text-sm"
              >
                <option value="Reino Unido">Reino Unido</option>
                <option value="Portugal">Portugal</option>
                <option value="Guiné-Bissau">Guiné-Bissau</option>
                <option value="Reino Unido / Portugal / Guiné-Bissau">Outra / Internacional</option>
              </select>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition"
              >
                Enviar no WhatsApp <ArrowRight className="w-4 h-4" />
              </button>
              <textarea
                rows={3}
                value={notasOrcamento}
                onChange={(e) => setNotasOrcamento(e.target.value)}
                placeholder="Descreva o serviço pretendido (ex.: website, manutenção, rede, IA, formação)..."
                className="md:col-span-3 px-3.5 py-2.5 rounded-lg bg-slate-950 border border-white/15 text-sm"
              />
            </form>

            {pedidoEnviado && (
              <div className="mt-4 flex items-center gap-2 text-sm text-emerald-300">
                <CheckCircle className="w-4 h-4" />
                Pedido preparado para WhatsApp. Se não abriu automaticamente, use +44 7404 550419.
              </div>
            )}
          </div>
        </section>

        {/* Parceiros (antes do rodapé institucional) */}
        <section className="py-10 px-4 max-w-6xl mx-auto border-t border-white/10">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl font-bold text-white">Parceiros &amp; Projetos</h2>
              <p className="text-xs text-slate-400">
                Colaborações ativas entre Reino Unido, Portugal e Guiné-Bissau.
              </p>
            </div>
            <Award className="w-5 h-5 text-emerald-400" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PARCEIROS.map((parceiro) => (
              <div
                key={parceiro.nome}
                className="p-4 rounded-xl border border-white/10 bg-white/5"
              >
                <div className="font-semibold text-white">{parceiro.nome}</div>
                <div className="text-xs text-emerald-400 mt-0.5">{parceiro.regiao}</div>
                <div className="text-xs text-slate-400 mt-2">{parceiro.detalhe}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Rodapé institucional */}
      <footer className="border-t border-white/10 bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 py-8 grid sm:grid-cols-3 gap-6 text-sm text-slate-300">
          <div>
            <div className="font-bold text-white mb-1">SOLUÇÃO GLOBAL TECH GB</div>
            <p className="text-xs text-slate-400">
              Serviços de TI, desenvolvimento web, infraestrutura e Academia de IA em português.
            </p>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-emerald-400" /> +44 7404 550419
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-emerald-400" /> laviduarte1992@gmail.com
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Leeds, Reino Unido
            </div>
          </div>
          <div className="text-xs text-slate-400 flex items-center sm:justify-end gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
            <span>Atendimento remoto e presencial</span>
          </div>
        </div>

        {/* Assinatura final estritamente no fim absoluto */}
        <div className="border-t border-white/10 py-3 px-4 text-center text-xs text-slate-400">
          Powered by Engenheiro Lavi Duarte Indeque
        </div>
      </footer>
    </div>
  );
}
