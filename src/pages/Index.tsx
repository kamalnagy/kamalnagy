import React, { Suspense, lazy } from 'react';
import { Helmet } from 'react-helmet-async';
import { Hero } from '@/components/Hero';
import { BrandsMarquee } from '@/components/BrandsMarquee';
import { About } from '@/components/About';

const Portfolio = lazy(() => import('@/components/Portfolio').then(m => ({ default: m.Portfolio })));
const Contact = lazy(() => import('@/components/Contact').then(m => ({ default: m.Contact })));

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Kamal Nagy — SEO Content Writer & Digital Brand Strategist</title>
        <meta name="description" content="Kamal Nagy writes bilingual Arabic/English SEO content built to rank and convert, with 3+ years in SEO content and 7+ years in legal and academic research." />
        <link rel="canonical" href="https://kamalnagy.lovable.app/" />
        <meta property="og:title" content="Kamal Nagy — SEO Content Writer & Digital Brand Strategist" />
        <meta property="og:description" content="Kamal Nagy writes bilingual Arabic/English SEO content built to rank and convert, with 3+ years in SEO content and 7+ years in legal and academic research." />
        <meta property="og:url" content="https://kamalnagy.lovable.app/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://kamalnagy.lovable.app/lovable-uploads/f9c8de36-3057-4354-9f75-c0468fc3f85e.png" />
        <meta name="twitter:title" content="Kamal Nagy — SEO Content Writer & Digital Brand Strategist" />
        <meta name="twitter:description" content="Kamal Nagy writes bilingual Arabic/English SEO content built to rank and convert, with 3+ years in SEO content and 7+ years in legal and academic research." />
        <meta name="twitter:image" content="https://kamalnagy.lovable.app/lovable-uploads/f9c8de36-3057-4354-9f75-c0468fc3f85e.png" />
      </Helmet>
      <Hero />
      <BrandsMarquee />
      <About />

      <section id="what-i-offer" className="py-12 md:py-16 px-4 md:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="max-w-4xl mx-auto rounded-xl md:rounded-2xl border border-border bg-muted/20 p-4 md:p-8">
            <h2 className="text-lg md:text-xl font-semibold text-foreground mb-4 md:mb-6">What I Offer</h2>
            <ul className="grid sm:grid-cols-2 gap-3 md:gap-4 text-muted-foreground">
              <li className="flex items-start gap-2 md:gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-gradient-start to-gradient-middle" /><span className="text-sm md:text-base">SEO & Web Content Writing</span></li>
              <li className="flex items-start gap-2 md:gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-gradient-start to-gradient-middle" /><span className="text-sm md:text-base">Content Strategy & Website Structure</span></li>
              <li className="flex items-start gap-2 md:gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-gradient-start to-gradient-middle" /><span className="text-sm md:text-base">E-commerce & Conversion Copy</span></li>
              <li className="flex items-start gap-2 md:gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-gradient-start to-gradient-middle" /><span className="text-sm md:text-base">Scriptwriting & Brand Messaging</span></li>
              <li className="flex items-start gap-2 md:gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-gradient-start to-gradient-middle" /><span className="text-sm md:text-base">Research-Driven Bilingual Content</span></li>
              <li className="flex items-start gap-2 md:gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-gradient-start to-gradient-middle" /><span className="text-sm md:text-base">Social Media & Campaign Copywriting</span></li>
            </ul>
          </div>
        </div>
      </section>
      <Suspense fallback={<div className="min-h-[40vh] bg-background" />}>
        <Portfolio />
        <Contact />
      </Suspense>
    </div>
  );
};

export default Index;
