import { DocumentInputs, MergedDocument, ClauseSection, CountryData } from '../types/documentTypes';
import { gdprData } from '../data/countries/gdpr';
import { ukDpa2018Data } from '../data/countries/uk-dpa-2018';
import { indiaDpdp2023Data } from '../data/countries/india-dpdp-2023';
import { ccpaCpraData } from '../data/countries/ccpa-cpra';
import { pipedaData } from '../data/countries/pipeda';
import { australiaPrivacyActData } from '../data/countries/australia-privacy-act';
import { brazilLgpdData } from '../data/countries/brazil-lgpd';
import { singaporePdpaData } from '../data/countries/singapore-pdpa';
import { japanAppiData } from '../data/countries/japan-appi';
import { hipaaData } from '../data/countries/hipaa';
import { translateSectionTitle, SupportedLanguage } from './translations';

const FRAMEWORK_REGISTRY: Record<string, CountryData> = {
  'gdpr': gdprData,
  'uk-dpa-2018': ukDpa2018Data,
  'india-dpdp-2023': indiaDpdp2023Data,
  'ccpa-cpra': ccpaCpraData,
  'pipeda': pipedaData,
  'australia-privacy-act': australiaPrivacyActData,
  'brazil-lgpd': brazilLgpdData,
  'singapore-pdpa': singaporePdpaData,
  'japan-appi': japanAppiData,
  'hipaa': hipaaData,
};

function substitutePlaceholders(text: string, inputs: DocumentInputs): string {
  return text
    .replace(/\{\{businessName\}\}/g, inputs.businessName || '[Business Name]')
    .replace(/\{\{websiteUrl\}\}/g, inputs.websiteUrl || '[Website URL]')
    .replace(/\{\{contactEmail\}\}/g, inputs.contactEmail || '[Contact Email]')
    .replace(/\{\{dataRetention\}\}/g, inputs.dataRetention || '2 years')
    .replace(/\{\{analyticsProvider\}\}/g, inputs.analyticsProvider || 'analytics services')
    .replace(/\{\{paymentProcessor\}\}/g, inputs.paymentProcessor || 'payment processors');
}

function processSection(section: ClauseSection, inputs: DocumentInputs, language: SupportedLanguage): ClauseSection {
  const translatedTitle = translateSectionTitle(language, section.title);
  return {
    ...section,
    title: translatedTitle,
    content: substitutePlaceholders(section.content, inputs),
    subsections: section.subsections?.map(sub => processSection(sub, inputs, language)),
  };
}

export function mergeDocument(inputs: DocumentInputs): MergedDocument {
  const frameworks = inputs.selectedFrameworks?.length > 0
    ? inputs.selectedFrameworks
    : ['gdpr'];

  const language = (inputs.outputLanguage || 'en') as SupportedLanguage;

  if (frameworks.length === 1) {
    const frameworkId = frameworks[0];
    const countryData = FRAMEWORK_REGISTRY[frameworkId] || gdprData;
    const sections = countryData.sections.map(s => processSection(s, inputs, language));

    const titleMap: Record<SupportedLanguage, string> = {
      en: 'Privacy Policy',
      hi: 'गोपनीयता नीति',
      de: 'Datenschutzerklärung',
      fr: 'Politique de confidentialité',
    };

    return {
      title: titleMap[language] || 'Privacy Policy',
      effectiveDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      sections,
      frameworkName: countryData.frameworkName,
      frameworkVersion: countryData.version,
      lastReviewed: countryData.lastReviewed,
    };
  }

  // Multi-framework merge
  const allSections: ClauseSection[] = [];
  let primaryFramework = '';
  let primaryVersion = '';
  let primaryReviewed = '';

  frameworks.forEach((frameworkId, idx) => {
    const countryData = FRAMEWORK_REGISTRY[frameworkId] || gdprData;
    if (idx === 0) {
      primaryFramework = countryData.frameworkName;
      primaryVersion = countryData.version;
      primaryReviewed = countryData.lastReviewed;
    }

    allSections.push({
      id: `framework-header-${frameworkId}`,
      title: `— ${countryData.frameworkName} Compliance —`,
      content: `The following sections apply to ${countryData.name} under ${countryData.frameworkName}.`,
    });

    countryData.sections.forEach(s => {
      allSections.push(processSection(s, inputs, language));
    });
  });

  return {
    title: 'Privacy Policy',
    effectiveDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    sections: allSections,
    frameworkName: frameworks.map(f => FRAMEWORK_REGISTRY[f]?.frameworkName || f).join(' + '),
    frameworkVersion: primaryVersion,
    lastReviewed: primaryReviewed,
  };
}

export function getFrameworkVersions(frameworkIds: string[]): Record<string, string> {
  const versions: Record<string, string> = {};
  frameworkIds.forEach(id => {
    const data = FRAMEWORK_REGISTRY[id];
    if (data) versions[id] = data.version;
  });
  return versions;
}
