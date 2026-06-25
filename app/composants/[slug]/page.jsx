"use client";

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { componentsData } from '@/data/composantsData';
import Image from 'next/image';

export default function ComponentDetail() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug  || "";
  
  const component = componentsData[slug];

  // États pour le code et la copie
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!component) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0f17] text-white">
        <p className="text-red-400">Composant introuvable.</p>
      </div>
    );
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(component.kotlinCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-[#0b0f17] text-gray-100 p-4 md:p-8 flex justify-center items-start">
      <div className="w-full max-w-2xl bg-[#121824] rounded-2xl border border-purple-500/20 shadow-2xl p-6 md:p-8 mt-4">
        
        {/* Bouton Retour */}
        <button 
          onClick={() => router.push('/')}
          className="mb-6 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-sm rounded-lg transition-all flex items-center gap-2 border border-gray-700"
        >
          ‹ Back
        </button>

        {/* Titre et Description */}
        <h1 className="text-2xl font-bold mb-1">{component.name}</h1>
        <p className="text-sm text-gray-400 mb-6">{component.description}</p>

        {/* CADRE CAPTURE D'ÉCRAN (Plus grand par défaut, sans zoom) */}
        <div className="relative w-full h-80 bg-gray-800/40 rounded-xl border border-gray-700 overflow-hidden mb-6 flex justify-center items-center p-4">
          <Image 
            src={component.imageUrl} 
            alt={component.name}
            fill
            className="object-contain p-4"
            priority
          />
        </div>

        {/* BOUTONS D'ACTION */}
        <div className="flex flex-col gap-3 mb-8">
          {/* Bouton Get Code Source */}
          <button
            onClick={() => setShowCode(!showCode)}
            className="w-full py-3 bg-[#7c4dff] hover:bg-[#6c3aed] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            <span>{"< >"}</span> {showCode ? "Masquer le code" : "Get Code Source"}
          </button>

          {/* Bouton GitHub */}
          <a
            href={component.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 bg-[#1c212b] hover:bg-[#252b37] border border-gray-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
          >
            {/* Icône GitHub */}
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
             Download composant
          </a>
        </div>

        {/* AFFICHAGE DU CODE SOURCE */}
        {showCode && (
          <div className="border-t border-gray-800 pt-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs uppercase font-bold text-gray-400 tracking-wider">Exemple d'utilisation</span>
              <button
                onClick={handleCopy}
                className="px-3 py-1.5 bg-[#1f293d] hover:bg-[#2b3954] border border-gray-700 text-xs font-semibold rounded-lg text-purple-400 transition-colors"
              >
                {copied ? "✓ Copié !" : "Copier le code"}
              </button>
            </div>
            
            <div className="bg-[#090d16] p-4 rounded-xl font-mono text-xs text-purple-300 overflow-x-auto border border-gray-900 shadow-inner">
              <pre className="whitespace-pre"><code>{component.kotlinCode}</code></pre>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}