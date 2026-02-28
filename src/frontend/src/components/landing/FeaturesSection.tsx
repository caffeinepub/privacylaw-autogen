import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  BarChart3,
  Building2,
  CheckSquare,
  Download,
  Eye,
  Globe,
  Lock,
  ScanLine,
  Zap,
} from "lucide-react";

const FEATURES = [
  {
    icon: Globe,
    title: "Country Auto Mode",
    description:
      "Automatically loads GDPR, UK DPA 2018, India DPDP 2023, CCPA, HIPAA, LGPD and more based on your selection — each with legally accurate provisions.",
    badge: "Core Feature",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950/50",
  },
  {
    icon: Building2,
    title: "10 Business Types",
    description:
      "E-Commerce, Healthcare, School, SaaS, Blog, Agency, Mobile App, Marketplace, Fintech, Legal Services — each adds sector-specific clauses and processor disclosures.",
    badge: "Smart Clauses",
    color: "text-indigo-600 dark:text-indigo-400",
    bg: "bg-indigo-50 dark:bg-indigo-950/50",
  },
  {
    icon: Eye,
    title: "Live Two-Column Preview",
    description:
      "See your policy update in real time as you type. Independent scrolling panel gives a seamless, professional editing experience.",
    badge: "Real-Time",
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-950/50",
  },
  {
    icon: Download,
    title: "4 Export Formats",
    description:
      "PDF (client-side via jsPDF), Word .doc, plain .txt, or copy to clipboard. Your logo on every export with white-label branding.",
    badge: "Export",
    color: "text-cyan-600 dark:text-cyan-400",
    bg: "bg-cyan-50 dark:bg-cyan-950/50",
  },
  {
    icon: CheckSquare,
    title: "Compliance Checklist",
    description:
      "Dynamic checklist evaluates your configuration in real time — green checkmarks for satisfied requirements, warnings for gaps.",
    badge: "Compliance",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-950/50",
  },
  {
    icon: BarChart3,
    title: "Risk Score Indicator",
    description:
      "Client-side risk score (Low / Medium / High) calculated from missing fields, high-risk configurations, and compliance results.",
    badge: "Risk Analysis",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/50",
  },
  {
    icon: Zap,
    title: "JSON Template Engine",
    description:
      "Country + business type clauses merged dynamically. Update law versions by editing a JSON file — all users get the latest instantly.",
    badge: "Extensible",
    color: "text-rose-600 dark:text-rose-400",
    bg: "bg-rose-50 dark:bg-rose-950/50",
  },
  {
    icon: Lock,
    title: "Privacy-First Architecture",
    description:
      "Full dark mode. Zero server calls. Your data never leaves your browser — all processing is 100% client-side.",
    badge: "Privacy-First",
    color: "text-slate-600 dark:text-slate-400",
    bg: "bg-slate-100 dark:bg-slate-800/50",
  },
  {
    icon: ScanLine,
    title: "AI Website Inspector",
    description:
      "Scan any website URL for GDPR/CCPA/DPDP violations — detects missing policies, undetected trackers, consent failures, and more.",
    badge: "AI Powered",
    color: "text-primary",
    bg: "bg-primary/8 dark:bg-primary/15",
  },
];

const COMPLIANCE_FRAMEWORKS = [
  {
    region: "🇪🇺 Europe",
    frameworks: ["GDPR", "ePrivacy", "Digital Services Act"],
    color: "border-blue-200 dark:border-blue-800",
    pill: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
  },
  {
    region: "🇬🇧 United Kingdom",
    frameworks: ["UK GDPR", "Data Protection Act 2018", "PECR"],
    color: "border-indigo-200 dark:border-indigo-800",
    pill: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300",
  },
  {
    region: "🇮🇳 India",
    frameworks: ["DPDP Act 2023", "IT Act 2000", "CERT-IN"],
    color: "border-orange-200 dark:border-orange-800",
    pill: "bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300",
  },
  {
    region: "🇺🇸 United States",
    frameworks: ["CCPA / CPRA", "HIPAA", "COPPA", "CAN-SPAM"],
    color: "border-red-200 dark:border-red-800",
    pill: "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300",
  },
  {
    region: "🇧🇷 Brazil & 🇨🇦 Canada",
    frameworks: ["LGPD", "PIPEDA", "CASL"],
    color: "border-green-200 dark:border-green-800",
    pill: "bg-green-50 text-green-700 dark:bg-green-950/60 dark:text-green-300",
  },
  {
    region: "🌏 Asia-Pacific",
    frameworks: ["PDPA (Singapore)", "APPI (Japan)", "Privacy Act (AU)"],
    color: "border-violet-200 dark:border-violet-800",
    pill: "bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300",
  },
];

export function FeaturesSection() {
  return (
    <>
      {/* Features grid */}
      <section id="features" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-4 text-xs px-3 py-1">
              Full Feature Set
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
              Everything You Need for{" "}
              <span className="text-primary">Privacy Compliance</span>
            </h2>
            <p className="text-muted-foreground text-base max-w-2xl mx-auto">
              A complete no-code compliance suite — country-specific legal
              clauses, real-time preview, AI inspection, and professional export
              in one tool.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className="card-hover border-border/50 bg-card group"
                >
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${feature.bg} transition-transform duration-200 group-hover:scale-110`}
                      >
                        <Icon className={`h-4 w-4 ${feature.color}`} />
                      </div>
                      <span
                        className={`mt-0.5 text-[10px] font-bold uppercase tracking-wider ${feature.color} opacity-80`}
                      >
                        {feature.badge}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm mb-1.5">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compliance frameworks section */}
      <section className="py-16 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4 text-xs px-3 py-1">
              Global Coverage
            </Badge>
            <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight">
              12 Compliance Frameworks.{" "}
              <span className="text-primary">One Platform.</span>
            </h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              Select your country and the tool automatically loads the exact
              legal clauses that apply — no guesswork, no manual research.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {COMPLIANCE_FRAMEWORKS.map((group) => (
              <div
                key={group.region}
                className={`rounded-xl border-2 ${group.color} bg-card p-4`}
              >
                <div className="font-semibold text-sm mb-3">{group.region}</div>
                <div className="flex flex-wrap gap-1.5">
                  {group.frameworks.map((fw) => (
                    <span
                      key={fw}
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${group.pill}`}
                    >
                      {fw}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-8">
            South Africa POPIA, China PIPL, and additional frameworks available
            with Pro & Ultra plans
          </p>
        </div>
      </section>
    </>
  );
}
