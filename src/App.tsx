/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  BookOpen, 
  Send, 
  Layers, 
  CreditCard, 
  Users, 
  Mail, 
  ChevronRight, 
  ExternalLink,
  Globe,
  Award,
  FileText
} from 'lucide-react';

type Page = 'home' | 'submissions' | 'issues' | 'payment' | 'editorial' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu on page change
  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navItems = [
    { id: 'home', label: 'Accueil', icon: Globe },
    { id: 'submissions', label: 'Soumissions', icon: Send },
    { id: 'issues', label: 'Les Numéros', icon: Layers },
    { id: 'payment', label: 'Paiement', icon: CreditCard },
    { id: 'editorial', label: 'Comité Éditorial', icon: Users },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'submissions':
        return <Submissions />;
      case 'issues':
        return <Issues />;
      case 'payment':
        return <Payment />;
      case 'editorial':
        return <Editorial />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#fcfbf7]/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div 
              className="flex items-center cursor-pointer group" 
              onClick={() => setCurrentPage('home')}
            >
              <div className="bg-stone-900 text-white p-2 rounded-sm mr-3 group-hover:bg-stone-700 transition-colors">
                <BookOpen size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold leading-tight tracking-tight text-stone-900">
                  IJLMH
                </h1>
                <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-stone-500 hidden sm:block">
                  International Journal of Law Management & Humanities
                </p>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id as Page)}
                  className={`text-sm font-medium transition-colors hover:text-stone-900 ${
                    currentPage === item.id ? 'text-stone-900 border-b-2 border-stone-900 pb-1' : 'text-stone-500'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-stone-500 hover:text-stone-900 focus:outline-none"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#fcfbf7] border-b border-stone-200 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id as Page)}
                    className={`flex items-center w-full px-3 py-4 text-base font-medium rounded-md ${
                      currentPage === item.id 
                        ? 'bg-stone-100 text-stone-900' 
                        : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                    }`}
                  >
                    <item.icon className="mr-4" size={20} />
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-stone-800 pb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center mb-6 text-white">
                <BookOpen size={24} className="mr-3" />
                <span className="text-xl font-serif font-bold italic">IJLMH</span>
              </div>
              <p className="text-sm leading-relaxed max-w-xs">
                Une plateforme pour l'avancement de la recherche interdisciplinaire en Droit, Management et Sciences Humaines.
              </p>
            </div>
            <div>
              <h4 className="text-white font-serif text-lg mb-6">Navigation</h4>
              <ul className="space-y-3 text-sm">
                {navItems.slice(0, 3).map(item => (
                  <li key={item.id}>
                    <button onClick={() => setCurrentPage(item.id as Page)} className="hover:text-white transition-colors">
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-serif text-lg mb-6">Informations</h4>
              <ul className="space-y-3 text-sm">
                <li>ISSN: 2581-5369</li>
                <li>Email: info@ijlmh.org</li>
                <li>© 2026 International Journal of Law Management and Humanities</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-col md:flex-row justify-between items-center text-xs tracking-widest uppercase opacity-50">
            <p>Tous droits réservés.</p>
            <p className="mt-4 md:mt-0">Design & Recherche Interdisciplinaire</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Home({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-block px-4 py-1.5 mb-6 text-[10px] font-bold tracking-[0.3em] uppercase bg-stone-100 text-stone-600 rounded-full"
            >
              Revue Scientifique à Comité de Lecture
            </motion.span>
            <h1 className="text-5xl md:text-7xl font-serif font-light text-stone-900 mb-8 leading-[1.1]">
              Une plateforme pour l'avancement de la <span className="italic">recherche interdisciplinaire</span>
            </h1>
            <p className="text-xl text-stone-600 mb-12 font-serif italic max-w-2xl mx-auto">
              Droit, Management & Sciences Humaines
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => onNavigate('issues')}
                className="px-8 py-4 bg-stone-900 text-white rounded-sm font-medium hover:bg-stone-800 transition-all flex items-center justify-center group"
              >
                Consulter les Archives
                <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => onNavigate('submissions')}
                className="px-8 py-4 border border-stone-300 text-stone-900 rounded-sm font-medium hover:bg-stone-50 transition-all"
              >
                Soumettre un Manuscrit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 bg-white border-y border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif mb-8">Bienvenue</h2>
              <div className="space-y-6 text-stone-600 leading-relaxed text-lg">
                <p>
                  L'International Journal of Law Management and Humanities est une revue scientifique à comité de lecture qui publie des recherches originales en droit, management et sciences humaines.
                </p>
                <p>
                  Notre objectif est de fournir une plateforme pour les chercheurs et les universitaires pour diffuser leurs travaux à un public international, favorisant ainsi le dialogue entre les disciplines.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-stone-100 rounded-sm overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/library/800/600" 
                  alt="Library" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-stone-900 text-white p-8 rounded-sm hidden sm:block">
                <div className="flex items-center mb-2">
                  <Award size={20} className="mr-2 text-stone-400" />
                  <span className="text-xs uppercase tracking-widest font-bold">ISSN</span>
                </div>
                <p className="text-2xl font-serif">2581-5369</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-[#fcfbf7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif mb-6 italic">Appel à contributions</h2>
          <p className="text-xl text-stone-600 mb-10 max-w-2xl mx-auto">
            Rejoignez une communauté de chercheurs en pleine croissance. Soumettez votre manuscrit pour nos prochains numéros.
          </p>
          <div className="inline-flex items-center p-1 bg-white border border-stone-200 rounded-full shadow-sm">
            <div className="px-6 py-2 text-sm font-medium text-stone-500">
              Prochain numéro: <span className="text-stone-900 font-bold">Volume IX, 2026</span>
            </div>
            <button 
              onClick={() => onNavigate('submissions')}
              className="px-6 py-2 bg-stone-900 text-white rounded-full text-sm font-medium hover:bg-stone-800 transition-all"
            >
              En savoir plus
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Submissions() {
  return (
    <div className="py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Soumettre un article</h2>
          <div className="w-24 h-1 bg-stone-900 mx-auto mb-8"></div>
          <p className="text-xl text-stone-600 font-serif italic">
            Partagez vos recherches avec la communauté académique mondiale.
          </p>
        </header>

        <div className="bg-white border border-stone-200 p-8 md:p-12 rounded-sm shadow-sm mb-12">
          <div className="flex items-start mb-8">
            <div className="bg-stone-100 p-3 rounded-sm mr-6">
              <FileText size={24} className="text-stone-900" />
            </div>
            <div>
              <h3 className="text-2xl font-serif mb-4">Processus de soumission</h3>
              <p className="text-stone-600 leading-relaxed">
                Le processus de soumission se fait via notre formulaire sécurisé Google Forms. Cliquez sur le bouton ci-dessous pour accéder au formulaire, remplir les informations requises et téléverser votre manuscrit.
              </p>
            </div>
          </div>

          <div className="bg-stone-50 border-l-4 border-stone-900 p-6 mb-10">
            <p className="text-stone-900 font-medium">
              Date limite pour le prochain numéro : <span className="font-bold">30 Avril 2026</span>
            </p>
          </div>

          <a 
            href="https://forms.google.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full py-4 bg-stone-900 text-white rounded-sm font-medium hover:bg-stone-800 transition-all flex items-center justify-center group"
          >
            Accéder au Formulaire de Soumission
            <ExternalLink size={18} className="ml-2 opacity-70 group-hover:opacity-100" />
          </a>
          <p className="text-center text-xs text-stone-400 mt-4 italic">
            Note : Le formulaire s'ouvrira dans un nouvel onglet de votre navigateur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-stone-900 text-white p-8 rounded-sm">
            <h3 className="text-xl font-serif mb-4 flex items-center">
              <CreditCard size={20} className="mr-3 text-stone-400" />
              Frais de soumission
            </h3>
            <p className="text-stone-400 text-sm leading-relaxed mb-6">
              Les frais de publication s'élèvent à <span className="text-white font-bold">70 euros</span>. Ces frais ne sont dus qu'après l'acceptation de votre article pour publication.
            </p>
            <p className="text-xs text-stone-500 italic">
              Les instructions de paiement vous seront envoyées par email après l'évaluation par les pairs.
            </p>
          </div>
          <div className="bg-white border border-stone-200 p-8 rounded-sm">
            <h3 className="text-xl font-serif mb-4 text-stone-900">Directives</h3>
            <ul className="space-y-3 text-sm text-stone-600">
              <li className="flex items-center">
                <ChevronRight size={14} className="mr-2 text-stone-400" />
                Format MS Word (.doc, .docx)
              </li>
              <li className="flex items-center">
                <ChevronRight size={14} className="mr-2 text-stone-400" />
                Langue: Français ou Anglais
              </li>
              <li className="flex items-center">
                <ChevronRight size={14} className="mr-2 text-stone-400" />
                Résumé (Abstract) obligatoire
              </li>
              <li className="flex items-center">
                <ChevronRight size={14} className="mr-2 text-stone-400" />
                Mots-clés (Keywords) requis
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function Issues() {
  return (
    <div className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Archives de la Revue</h2>
          <div className="w-24 h-1 bg-stone-900 mx-auto mb-8"></div>
          <p className="text-xl text-stone-600 font-serif italic">
            Consultez les volumes publiés et explorez les travaux de recherche.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Current Volume */}
          <div className="group cursor-pointer">
            <div className="aspect-[3/4] bg-stone-900 rounded-sm mb-6 flex flex-col items-center justify-center p-12 text-center relative overflow-hidden transition-transform hover:-translate-y-2">
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]"></div>
              <div className="border border-stone-700 p-8 w-full h-full flex flex-col items-center justify-center">
                <span className="text-stone-500 text-xs uppercase tracking-[0.3em] mb-4">Volume IX</span>
                <h3 className="text-white text-3xl font-serif mb-2">Année 2026</h3>
                <div className="w-12 h-px bg-stone-700 my-6"></div>
                <p className="text-stone-400 text-xs italic">Numéro en cours</p>
              </div>
            </div>
            <h4 className="text-lg font-serif text-stone-900 group-hover:underline">Volume IX (2026)</h4>
            <p className="text-sm text-stone-500">Dernières publications</p>
          </div>

          {/* Past Volumes Placeholders */}
          {[8, 7, 6, 5, 4].map((vol) => (
            <div key={vol} className="group cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
              <div className="aspect-[3/4] bg-stone-100 rounded-sm mb-6 flex flex-col items-center justify-center p-12 text-center border border-stone-200 transition-transform hover:-translate-y-2">
                <span className="text-stone-400 text-xs uppercase tracking-[0.3em] mb-4">Volume {vol}</span>
                <h3 className="text-stone-800 text-3xl font-serif mb-2">Année {2026 - (9 - vol)}</h3>
                <div className="w-12 h-px bg-stone-300 my-6"></div>
                <BookOpen size={24} className="text-stone-300" />
              </div>
              <h4 className="text-lg font-serif text-stone-900">Volume {vol} ({2026 - (9 - vol)})</h4>
              <p className="text-sm text-stone-500">Archives complètes</p>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-stone-50 rounded-sm text-center border border-stone-200">
          <p className="text-stone-600 italic font-serif text-lg mb-8">
            "Tous les volumes de 2018 à 2026 sont maintenant disponibles. Explorez des centaines d'articles de recherche."
          </p>
          <button className="px-8 py-3 bg-stone-900 text-white rounded-sm text-sm font-medium hover:bg-stone-800 transition-all">
            Télécharger le catalogue complet
          </button>
        </div>
      </div>
    </div>
  );
}

function Payment() {
  return (
    <div className="py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-stone-200 rounded-sm shadow-xl overflow-hidden">
          <div className="bg-stone-900 p-12 text-center text-white">
            <CreditCard size={48} className="mx-auto mb-6 text-stone-400" />
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Paiement des Frais</h2>
            <p className="text-stone-400 font-serif italic">
              Règlement des frais de publication pour les articles acceptés.
            </p>
          </div>
          
          <div className="p-10 md:p-16">
            <div className="space-y-8 mb-12">
              <div className="flex items-start">
                <div className="bg-stone-100 p-2 rounded-full mr-4 mt-1">
                  <ChevronRight size={16} className="text-stone-900" />
                </div>
                <p className="text-stone-600 leading-relaxed">
                  Cette page est destinée au règlement des frais de publication de <span className="text-stone-900 font-bold">70€</span> pour les articles acceptés par l'International Journal of Law Management and Humanities.
                </p>
              </div>
              
              <div className="bg-stone-50 p-8 rounded-sm border border-stone-100">
                <h3 className="text-lg font-serif mb-4 text-stone-900">Procédure de Paiement</h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Pour finaliser la publication de votre article, veuillez cliquer sur le bouton ci-dessous. Vous serez redirigé vers notre portail de paiement sécurisé Stripe.
                </p>
              </div>
            </div>

            <button className="w-full py-5 bg-stone-900 text-white rounded-sm font-bold text-lg hover:bg-stone-800 transition-all shadow-lg flex items-center justify-center group">
              Procéder au Paiement de 70€
              <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <div className="mt-12 flex items-center justify-center space-x-6 opacity-30 grayscale">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-6" referrerPolicy="no-referrer" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" referrerPolicy="no-referrer" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-8" referrerPolicy="no-referrer" />
            </div>
            
            <p className="text-center text-xs text-stone-400 mt-8 italic">
              Note : Une nouvelle page sécurisée gérée par Stripe s'ouvrira pour le paiement. Votre transaction est entièrement sécurisée.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Editorial() {
  return (
    <div className="py-20 md:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Comité Éditorial</h2>
          <div className="w-24 h-1 bg-stone-900 mx-auto mb-8"></div>
          <p className="text-xl text-stone-600 font-serif italic">
            Notre comité est composé d'experts reconnus dans leurs domaines respectifs.
          </p>
        </header>

        <div className="mb-24">
          <h3 className="text-2xl font-serif mb-12 text-center uppercase tracking-widest text-stone-400">Rédacteur en chef</h3>
          <div className="max-w-md mx-auto bg-white border border-stone-200 p-10 text-center rounded-sm shadow-sm">
            <div className="w-24 h-24 bg-stone-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Users size={40} className="text-stone-300" />
            </div>
            <h4 className="text-xl font-serif font-bold text-stone-900 mb-2">Dr. [Nom du rédacteur en chef]</h4>
            <p className="text-stone-500 italic">[Université/Institution]</p>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-serif mb-12 text-center uppercase tracking-widest text-stone-400">Membres du comité</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white border border-stone-200 p-8 text-center rounded-sm hover:border-stone-400 transition-colors">
                <h4 className="text-lg font-serif font-bold text-stone-900 mb-2">
                  {i % 2 === 0 ? 'Dr.' : 'Pr.'} [Nom du membre]
                </h4>
                <p className="text-stone-500 text-sm italic">[Université/Institution]</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <div className="py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Contactez-nous</h2>
          <div className="w-24 h-1 bg-stone-900 mx-auto mb-8"></div>
          <p className="text-xl text-stone-600 font-serif italic">
            Nous sommes à votre écoute pour toute question ou suggestion.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-stone-900 text-white p-12 rounded-sm flex flex-col justify-center">
            <h3 className="text-2xl font-serif mb-8">Informations de contact</h3>
            <div className="space-y-8">
              <div className="flex items-start">
                <Mail className="mr-6 text-stone-400" size={24} />
                <div>
                  <p className="text-xs uppercase tracking-widest text-stone-500 mb-1">Email Général</p>
                  <p className="text-lg">info@ijlmh.org</p>
                </div>
              </div>
              <div className="flex items-start">
                <Send className="mr-6 text-stone-400" size={24} />
                <div>
                  <p className="text-xs uppercase tracking-widest text-stone-500 mb-1">Soumissions</p>
                  <p className="text-lg">submissions@ijlmh.org</p>
                </div>
              </div>
              <div className="flex items-start">
                <Globe className="mr-6 text-stone-400" size={24} />
                <div>
                  <p className="text-xs uppercase tracking-widest text-stone-500 mb-1">Site Web</p>
                  <p className="text-lg">www.ijlmh.org</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-stone-200 p-10 rounded-sm">
            <h3 className="text-2xl font-serif mb-8 text-stone-900">Envoyez-nous un message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-stone-500 mb-2">Nom Complet</label>
                <input type="text" className="w-full p-3 border border-stone-200 rounded-sm focus:outline-none focus:border-stone-900 transition-colors" placeholder="Votre nom..." />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-stone-500 mb-2">Email</label>
                <input type="email" className="w-full p-3 border border-stone-200 rounded-sm focus:outline-none focus:border-stone-900 transition-colors" placeholder="votre@email.com" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-stone-500 mb-2">Message</label>
                <textarea rows={4} className="w-full p-3 border border-stone-200 rounded-sm focus:outline-none focus:border-stone-900 transition-colors" placeholder="Comment pouvons-nous vous aider ?"></textarea>
              </div>
              <button className="w-full py-4 bg-stone-900 text-white rounded-sm font-medium hover:bg-stone-800 transition-all">
                Envoyer le Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
