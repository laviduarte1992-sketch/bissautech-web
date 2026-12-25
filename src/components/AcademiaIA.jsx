import React, { useState } from 'react';
import { cursosIA } from '../data/cursosIA';

export default function AcademiaIA() {
  const [cursoAtivo, setCursoAtivo] = useState(cursosIA[0]?.id || null);
  const [nomeAluno, setNomeAluno] = useState('');
  const [concluido, setConcluido] = useState(false);

  const atual = cursosIA.find((c) => c.id === cursoAtivo) || cursosIA[0];

  return (
    <section id="academia-ia" className="py-12 px-4 max-w-6xl mx-auto">
      <div className="mb-6">
        <span className="text-xs uppercase tracking-wider text-emerald-400">
          100% em Português • Baixo Consumo de Dados
        </span>
        <h2 className="text-2xl md:text-3xl font-bold mt-1">
          Academia de IA Grátis
        </h2>
        <p className="text-sm opacity-80 mt-1">
          Aprenda no telemóvel e gere o seu certificado de conclusão.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {cursosIA.map((curso) => (
          <button
            key={curso.id}
            type="button"
            onClick={() => {
              setCursoAtivo(curso.id);
              setConcluido(false);
            }}
            className={`text-left p-5 rounded-xl border transition ${
              curso.id === atual?.id
                ? 'border-emerald-400 bg-emerald-500/10'
                : 'border-white/15 bg-white/5'
            }`}
          >
            <div className="text-xs opacity-75">
              {curso.nivel} • {curso.duracao}
            </div>
            <h3 className="text-lg font-semibold mt-1">{curso.titulo}</h3>
            <p className="text-sm opacity-80 mt-1">{curso.resumo}</p>
          </button>
        ))}
      </div>

      {atual && (
        <div className="p-5 rounded-xl border border-white/15 bg-white/5 space-y-4">
          <div className="font-semibold">Módulo selecionado: {atual.titulo}</div>
          <ul className="list-disc pl-5 text-sm space-y-1 opacity-90">
            {atual.topicos.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <input
              type="text"
              value={nomeAluno}
              onChange={(e) => setNomeAluno(e.target.value)}
              placeholder="Seu nome completo para o certificado"
              className="flex-1 px-3 py-2 rounded-lg bg-black/30 border border-white/20 text-sm"
            />
            <button
              type="button"
              onClick={() => setConcluido(true)}
              className="px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 font-semibold text-sm"
            >
              Emitir Certificado
            </button>
          </div>

          {concluido && (
            <div className="p-4 rounded-lg border border-emerald-400/50 bg-emerald-950/40 text-sm">
              Certificado emitido para <strong>{nomeAluno || 'Formando'}</strong> —{' '}
              <em>{atual.titulo}</em> (SOLUÇÃO GLOBAL TECH GB).
            </div>
          )}
        </div>
      )}
    </section>
  );
}
