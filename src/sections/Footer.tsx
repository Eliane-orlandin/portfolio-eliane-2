import type { TranslationType } from '../data/translations';

interface FooterProps {
  t: TranslationType;
}

export default function Footer({ t }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border-card bg-bg-card/30">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-center text-center">
        <p className="text-xs sm:text-sm text-text-body m-0">
          {t.footer.text
            .replace('Todos os direitos reservados.', `© ${currentYear}`)
            .replace('All rights reserved.', `© ${currentYear}`)}
        </p>
      </div>
    </footer>
  );
}
