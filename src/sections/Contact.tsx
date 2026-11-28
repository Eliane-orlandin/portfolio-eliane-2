import React, { useState } from 'react';
import { Mail, MapPin, Copy, Check, Send } from 'lucide-react';
import type { TranslationType } from '../data/translations';

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface ContactProps {
  t: TranslationType;
}

const EMAIL = 'liorlandin33@gmail.com';

export default function Contact({ t }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="py-24 bg-bg-card/50 border-t border-border-card">
      <div className="max-w-3xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-heading m-0 mb-4 text-text-title">
            {t.contact.title}
          </h2>
          <p className="text-base sm:text-lg text-text-body max-w-xl mx-auto m-0">
            {t.contact.subtitle}
          </p>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto mt-5" />
        </div>

        {/* Centered Contact Card */}
        <div className="p-6 sm:p-10 rounded-3xl bg-bg-card border border-border-card shadow-sm flex flex-col gap-8">
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold tracking-tight font-heading m-0 mb-2 text-text-title">
              {t.contact.infoTitle}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-text-body m-0">
              {t.contact.infoText}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {/* Email box with Copy action */}
            <div className="p-4 rounded-2xl bg-bg-base border border-border-card flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-text-body uppercase tracking-wider m-0">
                    {t.contact.emailLabel}
                  </p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-sm font-semibold text-text-title hover:text-primary transition-colors block truncate"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className={`p-2 rounded-lg border transition-all cursor-pointer flex-shrink-0 ${
                  copied
                    ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-500'
                    : 'bg-bg-card border-border-card text-text-body hover:text-primary hover:border-primary/40'
                }`}
                title={copied ? t.contact.copiedEmail : t.contact.copyEmail}
                aria-label={copied ? t.contact.copiedEmail : t.contact.copyEmail}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Location box */}
            <div className="p-4 rounded-2xl bg-bg-base border border-border-card flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-text-body uppercase tracking-wider m-0">
                  {t.contact.locationLabel}
                </p>
                <p className="text-sm font-semibold text-text-title m-0">
                  {t.contact.locationValue}
                </p>
              </div>
            </div>
          </div>

          {/* Primary & Social Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary-hover shadow-md shadow-primary/20 transition-all cursor-pointer flex-1"
            >
              <Send className="w-4 h-4" />
              <span>{t.contact.sendEmail}</span>
            </a>
            <a
              href="https://www.linkedin.com/in/elianeorlandindocarmo/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-bg-base border border-border-card text-sm font-bold text-text-title hover:text-primary hover:border-primary/50 hover:shadow-sm transition-all cursor-pointer flex-1"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/Eliane-orlandin"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-bg-base border border-border-card text-sm font-bold text-text-title hover:text-primary hover:border-primary/50 hover:shadow-sm transition-all cursor-pointer flex-1"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
