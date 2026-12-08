
import React, { useState } from 'react';
import { Search, LayoutTemplate, MessageSquareQuote, BarChart3, Sparkles, PenTool, Clapperboard, MousePointerClick, Award } from 'lucide-react';
import { RecommendationsModal } from '@/components/RecommendationsModal';

export const About = () => {
  const [recommendationsOpen, setRecommendationsOpen] = useState(false);

  const stats = [
    { value: '3+', label: 'Years in SEO & Content Creation ' },
    { value: '7+', label: 'Years Legal & Economic Research' },
    { value: '40+', label: 'Brands & Businesses Served' },
  ];

  const pillars = [
    {
      icon: Search,
      title: 'SEO & Content Optimization',
      description: 'Keyword research and on-page optimization for Arabic and English pages.',
    },
    {
      icon: LayoutTemplate,
      title: 'Content Strategy & Structure',
      description: 'Site maps, page structure and content plans built around search intent.',
    },
    {
      icon: PenTool,
      title: 'Copywriting',
      description: 'Clear, persuasive copy for websites, e-commerce and ads.',
    },
    {
      icon: MousePointerClick,
      title: 'UX Content',
      description: 'Microcopy and page flow that guide visitors to act.',
    },
    {
      icon: Clapperboard,
      title: 'Scriptwriting',
      description: 'Scripts and concepts for brand video ads.',
    },
    {
      icon: MessageSquareQuote,
      title: 'Brand & Campaign Messaging',
      description: 'Consistent voice and messaging across campaigns.',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Tracking results with Search Console and organic data.',
    },
    {
      icon: Sparkles,
      title: 'Research-Driven Accuracy',
      description: 'Sourced, fact-checked content backed by legal and academic research.',
    },
  ];

  return (
    <section id="about" className="py-24 px-6 bg-muted/20">
      <div className="container mx-auto">
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About{' '}
            <span className="bg-gradient-to-r from-gradient-start via-gradient-middle to-gradient-end bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            I believe the right words do more than inform .. they move people.
            I work at the intersection of SEO, storytelling, and research, creating Arabic and English content that is built to be found, understood, and acted on. With 3+ years in SEO and web content, backed by 7+ years of legal and economic research, I bring structure, strategy, and depth to everything from websites and e-commerce content to campaigns, scripts, and brand messaging.
          </p>
          <blockquote className="mt-5 mx-auto max-w-2xl border-l-2 border-primary/50 pl-4 text-left text-sm italic text-muted-foreground/90">
            “The right words, at the right time, can open doors, change minds, and build empires.”
          </blockquote>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <a
              href="#contact"
              className="bg-gradient-to-r from-gradient-start to-gradient-middle text-background px-6 py-3 rounded-full font-semibold hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
            >
              <span>Get In Touch</span>
            </a>
            <button
              onClick={() => setRecommendationsOpen(true)}
              className="border-2 border-secondary text-secondary px-6 py-3 rounded-full font-semibold hover:bg-secondary hover:text-secondary-foreground transform transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Award className="w-5 h-5" />
              <span>View Recommendations</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto mb-14">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card/50 backdrop-blur-lg p-6 text-center transition-all duration-300 hover:border-accent hover:shadow-xl"
            >
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gold-frame via-gold-frame-light to-gold-frame bg-clip-text text-transparent">
                {stat.value}
              </div>
              <p className="text-xs md:text-sm text-muted-foreground mt-2 leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {pillars.map((item, index) => (
            <div
              key={item.title}
              className="group flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4 bg-card/50 backdrop-blur-lg rounded-xl px-5 py-4 border border-border transition-all duration-300 hover:bg-card/70 hover:-translate-y-1 hover:shadow-2xl hover:border-accent"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-gradient-start to-gradient-middle flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <item.icon className="w-5 h-5 text-background" />
              </div>
              <div className="min-w-0 w-full">
                <h3 className="text-sm font-semibold text-foreground leading-tight">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <RecommendationsModal
        open={recommendationsOpen}
        onOpenChange={setRecommendationsOpen}
      />
    </section>
  );
};
