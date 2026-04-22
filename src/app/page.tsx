'use client'

/**
 * MedConnect — Landing Page (Next.js App Router)
 */

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { siteConfig } from '@/config/site.config'
import { palette } from '@/styles/theme'

const stats = [
    { value: '10 000', unit: 'hab', label: 'pour 1 médecin en Guinée', color: palette.red[500] },
    { value: '40%', unit: '', label: 'de réduction du temps d\'accès aux soins', color: palette.indigo[500] },
    { value: '5M', unit: '+', label: 'd\'utilisateurs de smartphones ciblés', color: palette.green[600] },
    { value: '4,5Md$', unit: '', label: 'marché africain de la e-santé d\'ici 2030', color: palette.indigo[400] },
]

const features = [
    {
        id: 'dossier',
        eyebrow: '01 — Carnet de santé',
        title: 'Votre dossier médical, sécurisé et accessible.',
        description: 'Ordonnances, résultats d\'analyses, antécédents médicaux, vaccins, allergies — centralisés en un seul endroit.',
        items: ['Historique des consultations', 'Rappels de traitement', 'Résultats d\'analyses', 'Gestion des ordonnances'],
        accent: palette.indigo[500],
        bg: palette.indigo[50],
    },
    {
        id: 'geo',
        eyebrow: '02 — Géolocalisation',
        title: 'Trouvez un médecin ou une pharmacie près de vous.',
        description: 'Hôpitaux, cliniques, pharmacies de garde — localisez les professionnels de santé disponibles autour de vous.',
        items: ['Carte interactive en temps réel', 'Pharmacies de garde', 'Filtrage par spécialité', 'Itinéraire direct'],
        accent: palette.green[600],
        bg: palette.green[50],
    },
    {
        id: 'pharmacie',
        eyebrow: '03 — Pharmacie en ligne',
        title: 'Trouvez votre médicament, vérifiez le stock en temps réel.',
        description: 'Recherchez un médicament par nom, consultez sa disponibilité dans les pharmacies proches.',
        items: ['Recherche par nom de médicament', 'Stock en temps réel', 'Réservation à distance', 'Comparaison des prix'],
        accent: palette.indigo[400],
        bg: '#F0F4FF',
    },
    {
        id: 'sos',
        eyebrow: '04 — Assistance d\'urgence',
        title: 'Une aide immédiate quand chaque seconde compte.',
        description: 'Bouton SOS d\'urgence, assistance IA pour les premiers soins, contact rapide des secours.',
        items: ['Bouton SOS géolocalisé', 'Assistant IA de diagnostic', 'Contact automatique des secours', 'Numéros d\'urgence locaux'],
        accent: palette.red[500],
        bg: palette.red[50],
    },
]

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <main>
                {/* Hero Section */}
                <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-white py-20 lg:py-32">
                    <div className="absolute inset-0 bg-grid-black/[0.02] bg-[size:32px_32px]" />
                    
                    <div className="container mx-auto px-6">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-6">
                                    <span className="w-2 h-2 bg-indigo-500 rounded-full" />
                                    Disponible en Guinée · Conakry, Labé, Kankan
                                </div>

                                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                                    Votre médecin,<br />
                                    votre pharmacie,<br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-500">dans votre poche.</span>
                                </h1>

                                <p className="text-xl text-gray-600 mb-8 max-w-lg">
                                    {siteConfig.app.description}
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                                    <a href="/register" className="inline-flex items-center justify-center px-8 py-4 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                                        Commencer gratuitement
                                        <svg viewBox="0 0 20 20" fill="none" className="ml-2 w-5 h-5">
                                            <path d="M4 10h12M12 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </a>
                                    <a href="/login" className="inline-flex items-center justify-center px-8 py-4 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors">
                                        Se connecter
                                    </a>
                                </div>

                                <p className="text-sm text-gray-500">Gratuit pour les patients · Aucune carte requise</p>
                            </div>

                            <div className="relative">
                                <div className="relative bg-white rounded-2xl shadow-2xl p-8 max-w-sm mx-auto">
                                    <div className="flex items-center justify-between mb-6">
                                        <span className="text-lg font-semibold text-gray-900">Mon Tableau de Bord</span>
                                        <div className="w-10 h-10 bg-indigo-100 rounded-full" />
                                    </div>
                                    
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                                            <svg viewBox="0 0 16 16" fill="none" className="w-5 h-5 text-red-600">
                                                <path d="M8 1L1 14h14L8 1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                                                <path d="M8 6v4M8 11v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                            </svg>
                                            <span className="text-sm font-medium text-red-900">Alerte Urgence Santé</span>
                                        </div>
                                        
                                        <div className="grid grid-cols-2 gap-3">
                                            {['Carnet de santé', 'Pharmacie proche', 'Diagnostic IA', 'SOS Urgence'].map((item, i) => (
                                                <div key={item} className="p-3 bg-gray-50 rounded-lg">
                                                    <div className={`w-8 h-8 rounded-lg mb-2 flex items-center justify-center ${i === 3 ? 'bg-red-100' : 'bg-indigo-100'}`}>
                                                        {i === 3 ? (
                                                            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-red-600">
                                                                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
                                                                <circle cx="8" cy="8" r="2" fill="currentColor" />
                                                            </svg>
                                                        ) : (
                                                            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-indigo-600">
                                                                <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <span className="text-xs font-medium text-gray-700">{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-6">
                        <div className="grid md:grid-cols-4 gap-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-3xl lg:text-4xl font-bold mb-2" style={{ color: stat.color }}>
                                        {stat.value}{stat.unit}
                                    </div>
                                    <div className="text-gray-600 text-sm">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-20">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">
                                Tout ce dont vous avez besoin pour votre santé
                            </h2>
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                MedConnect centralise vos soins, localise les professionnels de santé et vous assiste en urgence.
                            </p>
                        </div>

                        <div className="space-y-20">
                            {features.map((feature, index) => (
                                <div key={feature.id} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                                    <div>
                                        <div className="text-indigo-600 font-medium mb-2">{feature.eyebrow}</div>
                                        <h3 className="text-3xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                                        <p className="text-lg text-gray-600 mb-6">{feature.description}</p>
                                        <ul className="space-y-2">
                                            {feature.items.map((item, i) => (
                                                <li key={i} className="flex items-center gap-2">
                                                    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 text-green-500">
                                                        <path d="M16.25 5.25L8.125 13.375L4.375 9.625" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                    <span className="text-gray-700">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="flex justify-center">
                                        <div className="w-full max-w-md p-8 rounded-2xl" style={{ backgroundColor: feature.bg }}>
                                            <div className="w-20 h-20 mb-4 rounded-lg flex items-center justify-center" style={{ backgroundColor: feature.accent, opacity: 0.1 }}>
                                                <div className="w-12 h-12 rounded-lg" style={{ backgroundColor: feature.accent }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-indigo-600">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-4xl font-bold text-white mb-4">
                            Prêt à prendre votre santé en main ?
                        </h2>
                        <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
                            Rejoignez des milliers de Guinéens qui utilisent déjà MedConnect pour accéder aux soins plus rapidement.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="/register" className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-600 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                                Commencer gratuitement
                                <svg viewBox="0 0 20 20" fill="none" className="ml-2 w-5 h-5">
                                    <path d="M4 10h12M12 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </a>
                            <a href="/login" className="inline-flex items-center justify-center px-8 py-4 bg-indigo-700 text-white font-medium rounded-lg hover:bg-indigo-800 transition-colors">
                                Se connecter
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
