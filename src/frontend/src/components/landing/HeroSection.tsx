import { ArrowRight, Shield, Globe, FileCheck, ScanLine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface HeroSectionProps {
  onGetStarted: () => void;
  onNavigate?: (page: "landing" | "generator" | "dashboard" | "inspector") => void;
}

export function HeroSection({ onGetStarted, onNavigate }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
      {/* Background image overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x600.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 via-transparent to-blue-950/80" />

      <div className="relative container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <Badge className="bg-blue-500/20 text-blue-200 border-blue-500/30 px-4 py-1.5 text-sm font-medium">
              🌍 GDPR · UK DPA · India DPDP · CCPA · HIPAA + 6 More
            </Badge>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 text-balance leading-tight">
            Generate{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Legally Structured
            </span>{' '}
            Privacy Policies in Minutes
          </h1>

          <p className="text-lg md:text-xl text-blue-100/80 mb-8 max-w-2xl mx-auto text-balance">
            Auto-generate GDPR-compliant, UK Data Protection Act 2018, and India DPDP Act 2023 privacy policies
            tailored to your business type — no legal expertise required.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
            <Button
              size="lg"
              onClick={onGetStarted}
              className="bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-3 text-base shadow-lg shadow-blue-500/25"
            >
              Generate Your Policy Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border-white/20 text-white hover:bg-white/10 font-semibold px-8 py-3 text-base"
            >
              View Pricing — ₹1,499/yr
            </Button>
            <Button
              size="lg"
              variant="ghost"
              onClick={() => onNavigate?.("inspector")}
              className="border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/10 font-semibold px-6 py-3 text-base gap-2"
            >
              <ScanLine className="h-4 w-4" />
              AI Privacy Inspector
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-blue-200/70">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-blue-400" />
              <span>GDPR Article 6 Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-blue-400" />
              <span>10+ Frameworks Covered</span>
            </div>
            <div className="flex items-center gap-2">
              <FileCheck className="h-4 w-4 text-blue-400" />
              <span>10 Business Types</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
