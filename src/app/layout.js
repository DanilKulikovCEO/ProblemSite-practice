/**
 * @fileoverview Layout racine de l'application EventHub
 * Définit la structure globale : polices, providers, header/footer.
 *
 * @module app/layout
 * @requires next/font/google - Polices Google optimisées
 * @requires contexts/* - Providers de contexte React
 * @requires components/Header - En-tête de navigation
 * @requires components/Footer - Pied de page
 */

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { EventsProvider } from "../contexts/EventsContext";
import { CategoriesProvider } from "@/contexts/CategoriesContext";
import { UsersProvider } from "@/contexts/UsersContext";
import { InscriptionsProvider } from "@/contexts/InscriptionsContext";
import { LoginProvider } from "@/contexts/LoginContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Toaster } from "sonner";
import Providers from "./providers";
import FeedbackPrompt from "@/components/FeedbackPrompt";

/**
 * Configuration de la police Geist Sans
 * Variable CSS : --font-geist-sans
 * @constant {Object}
 */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/**
 * Configuration de la police Geist Mono (monospace)
 * Variable CSS : --font-geist-mono
 * @constant {Object}
 */
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Métadonnées SEO de l'application
 * Utilisées par Next.js pour générer les balises <head>
 * @constant {Object}
 */
export const metadata = {
  title: "EventHub — находите события и участвуйте в них",
  description: "Платформа управления событиями для коллектива EventHub",
};

/**
 * Layout racine de l'application Next.js
 *
 * Structure de la hiérarchie des providers (ordre important) :
 * 1. LoginProvider - Authentification (base, pas de dépendances)
 * 2. UsersProvider - Liste des utilisateurs
 * 3. CategoriesProvider - Catégories d'événements
 * 4. EventsProvider - Liste des événements
 * 5. InscriptionsProvider - Inscriptions (dépend de users et events)
 *
 * @function RootLayout
 * @param {Object} props - Props du composant
 * @param {React.ReactNode} props.children - Pages enfants à rendre
 * @returns {JSX.Element} Structure HTML complète de l'application
 */
export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      {/* Application des variables de polices + antialiasing */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* Toaster global pour les notifications */}
        <Toaster position="top-right" richColors closeButton />
        {/*
          Hiérarchie des providers de contexte
          L'ordre est important : les providers extérieurs n'ont pas accès
          aux données des providers intérieurs
        */}
        <Providers>
          {/* Container flex pour sticky footer */}
          <div className="min-h-screen flex flex-col">
            {/* Header fixe en haut */}
            <Header />
            {/*
                Zone de contenu principal
                flex-1 : prend tout l'espace disponible
                pt-16 : padding-top pour compenser le header fixe
            */}
            <main className="flex-1 pt-16">
              {children}
            </main>
            {/* Footer collé en bas grâce au flex */}
            <Footer />
            <FeedbackPrompt />
          </div>
        </Providers>
      </body>
    </html>
  );
}
