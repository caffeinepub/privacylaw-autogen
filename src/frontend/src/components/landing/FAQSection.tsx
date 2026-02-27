import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    q: 'What is GDPR and do I need a GDPR-compliant privacy policy?',
    a: 'The General Data Protection Regulation (GDPR) is the EU\'s comprehensive data protection law that applies to any organization that processes personal data of EU residents, regardless of where the organization is based. If you have any EU visitors or customers, you need a GDPR-compliant privacy policy. Our tool generates policies that include all required GDPR elements: Article 6 lawful basis, data subject rights (access, rectification, erasure, portability, restriction, objection), DPO section, international transfer clauses, and supervisory authority references.',
  },
  {
    q: 'Does this cover India\'s DPDP Act 2023?',
    a: 'Yes! We fully support the Digital Personal Data Protection Act 2023 (DPDP Act), India\'s landmark data protection legislation. Our India DPDP template includes all required provisions: Data Fiduciary obligations, consent manager references, Data Principal rights (access, correction, erasure, grievance redressal, nomination), Data Protection Board of India references, cross-border transfer restrictions, and children\'s data protection under Section 9. The template is updated to reflect the latest rules and guidance from MeitY.',
  },
  {
    q: 'Is UK DPA 2018 different from GDPR? Do I need a separate policy?',
    a: 'The UK Data Protection Act 2018 works alongside the UK GDPR (the EU GDPR as retained in UK law post-Brexit). While very similar to the EU GDPR, there are key differences: the UK uses International Data Transfer Agreements (IDTAs) instead of EU Standard Contractual Clauses, the ICO (Information Commissioner\'s Office) is the supervisory authority instead of EU DPAs, the age of digital consent is 13 (not 16), and the UK has its own adequacy decisions. Our UK DPA 2018 template handles all these differences automatically.',
  },
  {
    q: 'How does the business type selection work?',
    a: 'When you select a business type (e.g., E-Commerce, Healthcare, SaaS), our JSON template engine automatically adds business-specific clauses to your policy. For example: E-Commerce adds order processing, payment data, and returns clauses; Healthcare adds patient health records, special category data, and medical records retention; SaaS adds sub-processor disclosures, API access logs, and usage telemetry; Mobile App adds device permissions, advertising IDs, and app store compliance. Each business type is carefully crafted to address the specific data processing activities of that sector.',
  },
  {
    q: 'Can I export the policy and use it on my website?',
    a: 'Absolutely! You can export your generated policy in four formats: (1) Copy to Clipboard — paste directly into your website CMS; (2) Download .txt — plain text for any use; (3) Download .doc — opens in Microsoft Word for further editing; (4) PDF — use the browser\'s print-to-PDF function for a professionally formatted PDF. All exports reflect the current state of your document at the time of export.',
  },
  {
    q: 'Is the generated policy legally binding and sufficient for compliance?',
    a: 'Our tool generates legally structured privacy policy templates based on the requirements of GDPR, UK DPA 2018, and India DPDP Act 2023. The templates are designed to cover all required legal elements. However, this is a template tool and does not constitute legal advice. We strongly recommend having your final policy reviewed by a qualified data protection lawyer or legal professional before publishing, especially for healthcare, financial services, or other regulated industries.',
  },
  {
    q: 'How are law updates handled?',
    a: 'Our system uses a JSON-driven template engine. When data protection laws are updated (e.g., new GDPR guidance, DPDP rules notified by MeitY), we update the corresponding JSON template files. All users automatically generate policies based on the latest templates. Each template includes a version badge (e.g., "GDPR v1.2 · Updated 2026") so you always know which version you\'re using.',
  },
  {
    q: 'Does my data get stored anywhere?',
    a: 'No. PrivacyLaw AutoGen is a fully client-side application. All document generation, merging, and processing happens entirely in your browser. Your business name, email, website URL, and other inputs are never sent to any server. The tool works completely offline once loaded. This is by design — we believe a privacy tool should itself be privacy-first.',
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Everything you need to know about privacy law compliance and our generator tool.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.q.slice(0, 40)}
                value={`faq-${i}`}
                className="border border-border/60 rounded-lg px-5 bg-card"
              >
                <AccordionTrigger className="text-sm font-semibold text-left hover:no-underline py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
