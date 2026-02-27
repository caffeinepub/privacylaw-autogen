import { Shield, Heart } from 'lucide-react';

type Page = 'landing' | 'generator' | 'dashboard' | 'inspector';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(window.location.hostname || 'privacylaw-autogen');

  return (
    <footer className="bg-muted/40 border-t border-border/60">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="h-3.5 w-3.5 text-primary" />
              </div>
              <span className="font-bold text-sm">PrivacyLaw AutoGen</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              No-code privacy policy generator for GDPR, UK DPA 2018, and India DPDP Act 2023.
              Built for freelancers, startups, and businesses.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Product</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('landing');
                    setTimeout(() => document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' }), 100);
                  }}
                  className="hover:text-foreground transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('landing');
                    setTimeout(() => document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' }), 100);
                  }}
                  className="hover:text-foreground transition-colors"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('generator')}
                  className="hover:text-foreground transition-colors"
                >
                  Generator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('landing');
                    setTimeout(() => document.querySelector('#faq')?.scrollIntoView({ behavior: 'smooth' }), 100);
                  }}
                  className="hover:text-foreground transition-colors"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Legal</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <button type="button" className="hover:text-foreground transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" className="hover:text-foreground transition-colors">
                  Terms of Service
                </button>
              </li>
              <li>
                <button type="button" className="hover:text-foreground transition-colors">
                  Cookie Policy
                </button>
              </li>
              <li>
                <button type="button" className="hover:text-foreground transition-colors">
                  Disclaimer
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Contact</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <a href="mailto:contact@privacylaw.example" className="hover:text-foreground transition-colors">
                  contact@privacylaw.example
                </a>
              </li>
              <li>
                <a href="mailto:support@privacylaw.example" className="hover:text-foreground transition-colors">
                  support@privacylaw.example
                </a>
              </li>
              <li>
                <a href="mailto:legal@privacylaw.example" className="hover:text-foreground transition-colors">
                  legal@privacylaw.example
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {year} PrivacyLaw AutoGen. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-center sm:text-right">
            ⚠ Template tool only — not legal advice
          </p>
        </div>
      </div>
    </footer>
  );
}
