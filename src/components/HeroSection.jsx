import React from 'react';
import { Dumbbell, CheckCircle2 } from 'lucide-react';

export default function HeroSection({
                                        title = "Dołącz do nas",
                                        subtitle = "Zacznij swoją drogę do lepszej formy już dziś",
                                        benefits = []
                                    }) {

    const defaultBenefits = [
        'Darmowe konto bez ukrytych opłat',
        'Dostęp do wszystkich funkcji podstawowych',
        'Wsparcie społeczności trenerów i sportowców',
        'Profesjonalne narzędzia do śledzenia postępów'
    ];

    const benefitsList = benefits.length > 0 ? benefits : defaultBenefits;

    return (
            <div className="hero-section">
                <div className="hero-background">
                    <div className="hero-blob hero-blob-1"></div>
                    <div className="hero-blob hero-blob-2"></div>
                </div>

                <div className="hero-content">
                    <div className="hero-header">
                        <div className="hero-logo">
                            <Dumbbell className="hero-dumbbell" strokeWidth={2.5} />
                        </div>
                        <h1 className="hero-title">{title}</h1>
                        <p className="hero-subtitle">{subtitle}</p>
                    </div>

                    <div className="benefits-list">
                        {benefitsList.map((benefit, index) => (
                                <div key={index} className="benefit-item">
                                    <CheckCircle2 className="benefit-icon" />
                                    <p className="benefit-text">{benefit}</p>
                                </div>
                        ))}
                    </div>
                </div>
            </div>
    );
}