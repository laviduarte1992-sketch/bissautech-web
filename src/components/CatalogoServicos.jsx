export const servicosCatalogo = [
  {
    id: 'manutencao-ti',
    categoria: 'Suporte Técnico',
    titulo: 'Manutenção de Computadores & Suporte',
    resumo:
      'Reparação de PCs/Portáteis, remoção de vírus, otimização de sistema e assistência técnica local ou remota.', 
    formato: 'Remoto / Presencial (UK, PT & GW)',
    prazo: 'Diagnóstico rápido',
    itens: [
      'Diagnóstico & Otimização',
      'Remoção de Malware',
      'Instalação de Software',
      'Suporte Técnico Rápido',
    ],
  },
  {
    id: 'ia-gemini',
    categoria: 'Inteligência Artificial',
    titulo: 'Soluções de IA Generativa & Gemini',
    resumo:
      'Integração de modelos Gemini, automação inteligente e pipelines SDLC acelerados por IA.',
    formato: 'Remoto (Global)',
    prazo: 'Conforme escopo',
    itens: [
      'Modelos Gemini Personalizados',
      'Engenharia de Prompts',
      'Conformidade com IA Responsável',
      'APIs de IA Cloud',
    ],
  },
  {
    id: 'ciberseguranca-cloud',
    categoria: 'Cloud & Segurança',
    titulo: 'Cibersegurança Cloud & Trust',
    resumo:
      'Arquitetura de nuvem segura, encriptação de dados, gestão de identidades (IAM) e conformidade.',
    formato: 'Remoto / Híbrido',
    prazo: 'Auditoria + plano',
    itens: [
      'Google Cloud Security',
      'Políticas IAM & Zero Trust',
      'Auditoria de Soberania de Dados',
      'Proteção de Infraestruturas',
    ],
  },
  {
    id: 'redes-suporte',
    categoria: 'Infraestruturas',
    titulo: 'Engenharia de Redes & Suporte TI',
    resumo:
      'Implementação de redes corporativas, servidores Linux/Windows, diagnóstico remoto e suporte de TI.',
    formato: 'Híbrido / Presencial (sob deslocação)',
    prazo: 'Sob proposta',
    itens: [
      'Configuração de Redes & Routers',
      'Administração Linux/Windows',
      'Monitorização em Tempo Real',
      'Suporte Técnico L2/L3',
    ],
  },
  {
    id: 'web-bases-dados',
    categoria: 'Desenvolvimento',
    titulo: 'Desenvolvimento Web & Bases de Dados',
    resumo:
      'Aplicações Web modernas em React/Vite com bases de dados MySQL/Supabase otimizadas.',
    formato: 'Remoto (UK, PT & GW)',
    prazo: 'Por fases / marcos',
    itens: [
      'Sistemas Web Responsivos',
      'Modelação MySQL/PostgreSQL',
      'Integração Supabase Cloud',
      'APIs RESTful de Elevada Performance',
    ],
  },
];
import React from 'react';
import { servicosCatalogo } from '../data/servicosCatalogo';

const WHATSAPP_NUMBER = '447404550419';

export default function CatalogoServicos({
  moedaPreferida = 'GBP',
  itensSelecionados = [],
  onToggleServico,
}) {
  const criarLinkWhatsApp = (servico) => {
    const texto = `Olá Engenheiro Lavi, gostaria de pedir um orçamento para "${servico.titulo}" (preferência de faturação: ${moedaPreferida}). Localização: [Reino Unido / Portugal / Guiné-Bissau].`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
  };

  return (
    <section id="servicos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl md:text-4xl font-bold text-white">
            Catálogo de Serviços — SOLUÇÃO GLOBAL TECH GB
          </h2>
          <p className="text-slate-400 text-sm">
            Valores adaptados ao país e à complexidade do projeto. Selecione serviços para pedir consulta ou fale direto no WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicosCatalogo.map((servico) => {
            const selecionado = itensSelecionados.includes(servico.id);

            return (
              <div
                key={servico.id}
                className="bg-slate-950 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-6 flex flex-col justify-between space-y-5 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <span className="bg-emerald-950/80 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-800/40">
                      {servico.categoria}
                    </span>
                    <div className="text-right">
                      <div className="text-sm font-bold text-white">Sob orçamento</div>
                      <div className="text-[11px] text-slate-400">
                        Faturação: {moedaPreferida} • UK, PT &amp; GW
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">{servico.titulo}</h3>
                    <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                      {servico.resumo}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 text-[11px] text-slate-300">
                    <span className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md">
                      {servico.formato}
                    </span>
                    <span className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md">
                      Prazo: {servico.prazo}
                    </span>
                  </div>

                  <ul className="space-y-1.5 text-xs text-slate-300 pt-1">
                    {servico.itens.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="text-emerald-400">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => onToggleServico?.(servico.id)}
                    className={`flex-1 py-2.5 px-4 rounded-lg text-xs font-bold transition-all ${
                      selecionado
                        ? 'bg-slate-800 text-emerald-400 border border-emerald-500/40'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                    }`}
                  >
                    {selecionado ? '✓ Na Lista de Orçamento' : 'Adicionar à Consulta'}
                  </button>

                  <a
                    href={criarLinkWhatsApp(servico)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/30 text-center transition-colors"
                  >
                    WhatsApp (+44 7404 550419)
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
