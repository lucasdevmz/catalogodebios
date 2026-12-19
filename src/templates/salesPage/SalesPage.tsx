import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Zap,
  XCircle
} from 'lucide-react';
import { type BenefitItem, salesPageData } from './data';
import './SalesPage.css';

const renderBenefitIcon = (icon: BenefitItem['icon']) => {
  const props = { size: 22, className: 'sp-benefit-icon' };
  switch (icon) {
    case 'zap':
      return <Zap {...props} />;
    case 'smartphone':
      return <Smartphone {...props} />;
    case 'trendingUp':
      return <TrendingUp {...props} />;
    case 'shieldCheck':
      return <ShieldCheck {...props} />;
  }
};

export const SalesPage: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const whatsappUrl = `https://wa.me/${salesPageData.whatsappNumber}?text=${encodeURIComponent(
    salesPageData.whatsappDefaultMessage
  )}`;

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="sp-wrapper">
      {/* Header / Topbar */}
      <header className="sp-header">
        <div className="sp-container sp-header-inner">
          <span className="sp-logo">{salesPageData.brandName}</span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sp-header-cta"
          >
            <MessageCircle size={16} />
            <span>Falar agora</span>
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="sp-hero">
          <div className="sp-hero-glow" aria-hidden="true" />
          <div className="sp-container sp-hero-content">
            <div className="sp-badge">
              <Sparkles size={14} />
              <span>{salesPageData.hero.badge}</span>
            </div>

            <h1 className="sp-hero-title">
              {salesPageData.hero.title}{' '}
              <span className="sp-highlight">
                {salesPageData.hero.highlight}
              </span>
            </h1>

            <p className="sp-hero-subtitle">{salesPageData.hero.subtitle}</p>

            <div className="sp-hero-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sp-btn-primary"
              >
                <span>{salesPageData.hero.ctaText}</span>
                <ArrowRight size={18} />
              </a>
              <a href="#oferta" className="sp-btn-secondary">
                {salesPageData.hero.secondaryCtaText}
              </a>
            </div>

            <p className="sp-social-proof">{salesPageData.hero.socialProof}</p>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="sp-section">
          <div className="sp-container">
            <div className="sp-section-header">
              <h2 className="sp-section-title">
                Por que uma página profissional faz diferença?
              </h2>
              <p className="sp-section-subtitle">
                Cada detalhe foi pensado para transmitir confiança e facilitar a
                decisão do seu cliente.
              </p>
            </div>

            <div className="sp-benefits-grid">
              {salesPageData.benefits.map((item) => (
                <article key={item.id} className="sp-benefit-card">
                  <div className="sp-benefit-icon-box">
                    {renderBenefitIcon(item.icon)}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="sp-section sp-section-alt">
          <div className="sp-container">
            <div className="sp-section-header">
              <h2 className="sp-section-title">Como funciona o processo</h2>
              <p className="sp-section-subtitle">
                Simples, rápido e sem burocracia para você começar a vender o
                quanto antes.
              </p>
            </div>

            <div className="sp-steps-grid">
              {salesPageData.steps.map((step) => (
                <div key={step.number} className="sp-step-card">
                  <span className="sp-step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Screens / Mobile Preview Section */}
        <section className="sp-section">
          <div className="sp-container">
            <div className="sp-section-header">
              <h2 className="sp-section-title">{salesPageData.screens.title}</h2>
              <p className="sp-section-subtitle">
                {salesPageData.screens.subtitle}
              </p>
            </div>

            <div className="sp-screens-grid">
              {salesPageData.screens.items.map((screen) => (
                <figure key={screen.id} className="sp-screen-card">
                  <div className="sp-phone-frame">
                    <div className="sp-phone-notch" aria-hidden="true" />
                    <img
                      src={screen.imageUrl}
                      alt={screen.alt}
                      className="sp-phone-img"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="sp-screen-caption">
                    <h3>{screen.title}</h3>
                    <p>{screen.subtitle}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

       {/* Offer / Pricing Section + What It Is / Is Not */}
        <section id="oferta" className="sp-section">
          <div className="sp-container">
            <div className="sp-offer-layout">
              {/* Coluna Esquerda: O que é / O que não é */}
              <div className="sp-clarity-column">
                <div className="sp-clarity-card sp-clarity-is">
                  <h3 className="sp-clarity-title">
                    <CheckCircle2 size={20} className="sp-check-icon" />
                    <span>{salesPageData.clarity.isTitle}</span>
                  </h3>
                  <ul className="sp-clarity-list">
                    {salesPageData.clarity.isItems.map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} className="sp-check-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sp-clarity-card sp-clarity-not">
                  <h3 className="sp-clarity-title">
                    <XCircle size={20} className="sp-not-icon" />
                    <span>{salesPageData.clarity.isNotTitle}</span>
                  </h3>
                  <ul className="sp-clarity-list">
                    {salesPageData.clarity.isNotItems.map((item, idx) => (
                      <li key={idx}>
                        <XCircle size={16} className="sp-not-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Coluna Direita: Oferta Especial */}
              <div className="sp-offer-card">
                <span className="sp-offer-badge">
                  {salesPageData.offer.badge}
                </span>
                <h2 className="sp-offer-title">{salesPageData.offer.title}</h2>

                <div className="sp-price-box">
                  <span className="sp-price-old">
                    De {salesPageData.offer.originalPrice}
                  </span>
                  <div className="sp-price-current">
                    {salesPageData.offer.currentPrice}
                  </div>
                  <span className="sp-price-note">
                    {salesPageData.offer.paymentNote}
                  </span>
                </div>

                <ul className="sp-features-list">
                  {salesPageData.offer.features.map((feature, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={18} className="sp-check-icon" />
                      <span>{feature.text}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sp-btn-primary sp-btn-full"
                >
                  <MessageCircle size={18} />
                  <span>{salesPageData.offer.ctaText}</span>
                </a>

                <p className="sp-guarantee">{salesPageData.offer.guarantee}</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="sp-section sp-section-alt">
          <div className="sp-container sp-faq-container">
            <div className="sp-section-header">
              <h2 className="sp-section-title">Perguntas frequentes</h2>
            </div>

            <div className="sp-faq-list">
              {salesPageData.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className={`sp-faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="sp-faq-question"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown size={18} className="sp-faq-chevron" />
                    </button>
                    {isOpen && (
                      <div className="sp-faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="sp-footer">
        <div className="sp-container">
          <p>{salesPageData.footerNote}</p>
        </div>
      </footer>
    </div>
  );
};

export default SalesPage;
