import { Globe, Building2, Eye, Download, CheckSquare, BarChart3, Zap, Lock, ScanLine } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: Globe,
    title: 'Country Auto Mode',
    description: 'Automatically loads GDPR (EU), UK DPA 2018, India DPDP Act 2023, CCPA, HIPAA, LGPD and more based on your selection. Each jurisdiction includes legally accurate, up-to-date provisions.',
    badge: 'Core Feature',
  },
  {
    icon: Building2,
    title: '10 Business Types',
    description: 'E-Commerce, Healthcare Clinic, School, SaaS Product, Blog, Digital Agency, Mobile App, Marketplace, Fintech, and Legal Services — each adds specific data collection clauses and processor disclosures.',
    badge: 'Smart Clauses',
  },
  {
    icon: Eye,
    title: 'Live Preview',
    description: 'See your privacy policy update in real time as you fill in your business details. Two-column layout with independent scrolling for a seamless editing experience.',
    badge: 'Real-Time',
  },
  {
    icon: Download,
    title: 'Multiple Export Formats',
    description: 'Export your policy as PDF (client-side generated), Word .doc, plain text .txt, or copy directly to clipboard. All exports reflect the current document state.',
    badge: '4 Formats',
  },
  {
    icon: CheckSquare,
    title: 'Compliance Checklist',
    description: 'Dynamic compliance checklist evaluates your document configuration in real time, showing green checkmarks for satisfied requirements and warnings for missing items.',
    badge: 'Compliance',
  },
  {
    icon: BarChart3,
    title: 'Risk Score Indicator',
    description: 'Client-side risk score (Low/Medium/High) calculated from missing fields, high-risk configurations, and compliance checklist results. Helps you identify gaps instantly.',
    badge: 'Risk Analysis',
  },
  {
    icon: Zap,
    title: 'JSON Template Engine',
    description: 'Powered by a structured JSON clause engine. Country + business type clauses are merged dynamically with your inputs. Update law versions by simply updating JSON files.',
    badge: 'Extensible',
  },
  {
    icon: Lock,
    title: 'Dark Mode & Privacy',
    description: 'Full dark mode support with system preference detection. Your data never leaves your browser — all processing happens client-side with zero server calls.',
    badge: 'Privacy-First',
  },
  {
    icon: ScanLine,
    title: 'AI Website Inspector',
    description: 'Paste any website URL and our AI inspector fetches the live page to scan for privacy law violations — missing policies, undetected trackers, GDPR/CCPA non-compliance, and more.',
    badge: 'AI Powered',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need for{' '}
            <span className="text-primary">Privacy Compliance</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A complete no-code privacy policy generator with country-specific legal clauses,
            business type customization, and professional export options.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="card-hover border-border/60 bg-card">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-4.5 w-4.5 text-primary" />
                    </div>
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full mt-0.5">
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm mb-2">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
