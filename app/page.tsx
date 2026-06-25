"use client"; // Obligatoire pour utiliser le state et gérer la recherche
import { componentsData } from '@/data/composantsData';
import Link from 'next/link';
import { useState } from 'react';
export default function Home() {
  // 1. État pour stocker la saisie de l'utilisateur
  const [searchQuery, setSearchQuery] = useState("");
  // 2. Filtrer les composants selon le nom ou la description
  const filteredComponents = Object.values(componentsData).filter((component) => {
    const searchTerm = searchQuery.toLowerCase();
    return (
      component.name.toLowerCase().includes(searchTerm) ||
      component.description.toLowerCase().includes(searchTerm)
    );
  });
  return (
    <main className="min-h-screen p-8 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <h1 className="text-4xl font-bold text-center mb-4 text-purple-600">
        Ma Bibliothèque de Composants Kotlin Multiplatform
      </h1>
      <p className="text-center text-gray-500 dark:text-gray-400 mb-6">
        Explorez et copiez facilement mes composants UI Jetpack Compose.
      </p>
      <div className="max-w-4xl mx-auto">
        {/* 3. Zone de Recherche */}
        <div className="mb-10">
          <div className="relative max-w-md mx-auto">
            <input
              type="text"
              placeholder="Rechercher un composant (ex: Button, Badge...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-5 py-3 pl-12 rounded-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm"
            />
            {/* Petite icône de loupe en SVG */}
            <span className="absolute left-4 top-3.5 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.603 10.601z" />
              </svg>
            </span>
          </div>
        </div>

        <h2 className="text-2xl font-semibold mb-6">Composants UI</h2>
        
        {/* 4. Affichage de la liste filtrée */}
        {filteredComponents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredComponents.map((component) => (
              <Link 
                key={component.id} 
                href={`/composants/${component.id}`}
                className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700 block group"
              >
                <h3 className="text-xl font-bold group-hover:text-purple-500 transition-colors">
                  {component.name} →
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                  {component.description}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          /* Message si aucun composant ne correspond à la recherche */
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
            <p className="text-gray-500 dark:text-gray-400">
              Aucun composant ne correspond à "<span className="font-semibold">{searchQuery}</span>".
            </p>
          </div>
        )}

      </div>
    </main>
  );
}