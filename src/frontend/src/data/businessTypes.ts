import type { BusinessTypeData } from "../types/documentTypes";

const businessTypes: BusinessTypeData[] = [
  {
    id: "ecommerce",
    name: "E-Commerce",
    icon: "🛒",
    description: "Online retail stores and marketplaces",
    additionalSections: [
      {
        id: "ecommerce-data",
        title: "E-Commerce Specific Data Processing",
        content:
          "As an e-commerce business, we collect and process additional personal data necessary for the operation of our online store, including order details, purchase history, billing and shipping addresses, payment method information, and transaction records.",
        subsections: [
          {
            id: "ecommerce-orders",
            title: "Order and Transaction Data",
            content:
              "We collect order details, purchase history, billing and shipping addresses, payment method information (processed securely by our payment processor), and transaction records. This data is necessary for fulfilling your orders and maintaining accurate financial records.",
          },
          {
            id: "ecommerce-account",
            title: "Customer Account Data",
            content:
              "If you create an account, we store your account credentials, saved addresses, wish lists, and order history to provide a personalized shopping experience.",
          },
          {
            id: "ecommerce-marketing",
            title: "Marketing and Preferences",
            content:
              "With your consent, we may send promotional emails, newsletters, and personalized product recommendations based on your browsing and purchase history. You can unsubscribe at any time.",
          },
          {
            id: "ecommerce-returns",
            title: "Returns and Refunds",
            content:
              "We retain transaction data for the period required to process returns, refunds, and warranty claims, and to comply with consumer protection laws.",
          },
        ],
      },
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare Clinic",
    icon: "🏥",
    description: "Medical clinics, hospitals, and health service providers",
    additionalSections: [
      {
        id: "healthcare-data",
        title: "Healthcare-Specific Data Processing",
        content:
          "As a healthcare provider, we process special category personal data (health data) in accordance with applicable data protection laws and healthcare regulations.",
        subsections: [
          {
            id: "healthcare-records",
            title: "Patient Health Records",
            content:
              "We collect and process patient health information including medical history, diagnoses, treatment records, prescriptions, test results, and clinical notes. This data is processed under the lawful basis of healthcare provision and, where required, explicit consent.",
          },
          {
            id: "healthcare-appointments",
            title: "Appointment and Scheduling Data",
            content:
              "We collect appointment details, scheduling preferences, and attendance records to manage your healthcare appointments and send reminders.",
          },
          {
            id: "healthcare-processors",
            title: "Healthcare Service Providers",
            content:
              "We may share your health data with other healthcare providers involved in your care, health insurance providers (with your consent), and regulatory bodies as required by law.",
          },
          {
            id: "healthcare-retention",
            title: "Medical Records Retention",
            content:
              "Medical records are retained for the minimum period required by applicable healthcare regulations and professional standards, which may exceed our standard data retention period.",
          },
        ],
      },
    ],
    childrenDataClause: {
      id: "healthcare-children",
      title: "Processing of Minor Patients' Data",
      content:
        "For patients under the age of majority, we obtain consent from a parent or legal guardian before processing health data. We maintain records of parental/guardian consent and ensure that minors' health data is processed with additional safeguards.",
    },
  },
  {
    id: "educational",
    name: "School / Educational Institute",
    icon: "🎓",
    description: "Schools, universities, and educational platforms",
    additionalSections: [
      {
        id: "educational-data",
        title: "Educational Institution Data Processing",
        content:
          "As an educational institution, we process personal data of students, parents/guardians, and staff in accordance with applicable data protection laws and educational regulations.",
        subsections: [
          {
            id: "educational-student",
            title: "Student Records",
            content:
              "We collect and process student enrollment data, academic records, attendance, assessment results, behavioral records, and educational progress information.",
          },
          {
            id: "educational-parent",
            title: "Parent and Guardian Data",
            content:
              "We collect contact information and relevant personal data of parents and guardians for communication purposes, emergency contacts, and to fulfill our duty of care obligations.",
          },
          {
            id: "educational-providers",
            title: "Educational Service Providers",
            content:
              "We may share student data with educational technology providers, examination boards, regulatory authorities, and other educational institutions as necessary for educational purposes.",
          },
        ],
      },
    ],
    childrenDataClause: {
      id: "educational-children",
      title: "Processing of Children's Data",
      content:
        "A significant portion of our data subjects are children. We process children's personal data with particular care and in accordance with applicable laws. For students under the applicable age of consent, we obtain parental or guardian consent before processing personal data beyond what is strictly necessary for educational purposes.",
    },
  },
  {
    id: "saas",
    name: "SaaS Product",
    icon: "💻",
    description: "Software-as-a-Service applications and platforms",
    additionalSections: [
      {
        id: "saas-data",
        title: "SaaS Platform Data Processing",
        content:
          "As a SaaS provider, we process personal data in connection with the provision of our software services.",
        subsections: [
          {
            id: "saas-account",
            title: "User Account and Profile Data",
            content:
              "We collect account registration information, user profiles, preferences, and settings necessary to provide and personalize our software services.",
          },
          {
            id: "saas-usage",
            title: "Usage and Telemetry Data",
            content:
              "We collect usage analytics, feature interaction data, error logs, and performance metrics to improve our software, diagnose issues, and understand how users interact with our platform.",
          },
          {
            id: "saas-subscription",
            title: "Subscription and Billing Data",
            content:
              "We process subscription plan information, billing history, and payment data (processed by our payment processor) to manage your subscription and provide invoices.",
          },
          {
            id: "saas-subprocessors",
            title: "Sub-Processors",
            content:
              "We use sub-processors to provide our SaaS services, including cloud infrastructure providers, analytics platforms, customer support tools, and communication services. A current list of our sub-processors is available upon request at {{contactEmail}}.",
          },
          {
            id: "saas-api",
            title: "API Access and Integration Data",
            content:
              "If you use our API or integrate third-party services, we may process API access logs, integration configuration data, and data exchanged through integrations.",
          },
        ],
      },
    ],
  },
  {
    id: "blog",
    name: "Blog / Content Website",
    icon: "✍️",
    description: "Blogs, news sites, and content platforms",
    additionalSections: [
      {
        id: "blog-data",
        title: "Content Website Data Processing",
        content:
          "As a content website, we process personal data in connection with our publishing and community activities.",
        subsections: [
          {
            id: "blog-subscribers",
            title: "Newsletter and Subscriber Data",
            content:
              "With your consent, we collect your email address and preferences to send newsletters, content updates, and promotional communications. You can unsubscribe at any time using the link in our emails.",
          },
          {
            id: "blog-comments",
            title: "Comments and User-Generated Content",
            content:
              "If you post comments or other user-generated content on our website, we collect your name, email address, and the content of your submission. Comments are publicly visible and may be moderated.",
          },
          {
            id: "blog-advertising",
            title: "Advertising Networks",
            content:
              "We may display advertisements on our website through third-party advertising networks. These networks may use cookies and similar technologies to serve personalized advertisements based on your browsing behavior.",
          },
        ],
      },
    ],
  },
  {
    id: "agency",
    name: "Digital Agency",
    icon: "🏢",
    description: "Marketing, design, and digital service agencies",
    additionalSections: [
      {
        id: "agency-data",
        title: "Digital Agency Data Processing",
        content:
          "As a digital agency, we process personal data in connection with our client services and business operations.",
        subsections: [
          {
            id: "agency-client",
            title: "Client and Project Data",
            content:
              "We collect client contact information, project briefs, deliverables, and communication records necessary to provide our services.",
          },
          {
            id: "agency-portfolio",
            title: "Portfolio and Case Studies",
            content:
              "With client consent, we may use project outcomes and results in our portfolio and marketing materials.",
          },
          {
            id: "agency-subcontractors",
            title: "Sub-Contractors and Partners",
            content:
              "We may engage sub-contractors and specialist partners to deliver client projects. Where personal data is shared with sub-contractors, we ensure appropriate data processing agreements are in place.",
          },
          {
            id: "agency-tools",
            title: "Third-Party Tools and Integrations",
            content:
              "We use various third-party tools for project management, communication, design, and analytics. A list of tools that may process personal data is available upon request at {{contactEmail}}.",
          },
        ],
      },
    ],
  },
  {
    id: "mobile-app",
    name: "Mobile App",
    icon: "📱",
    description: "iOS and Android mobile applications",
    additionalSections: [
      {
        id: "mobile-data",
        title: "Mobile Application Data Processing",
        content:
          "As a mobile application, we process personal data collected through your device in connection with the use of our app.",
        subsections: [
          {
            id: "mobile-permissions",
            title: "Device Permissions",
            content:
              "Our app may request device permissions such as camera, microphone, location, contacts, or storage access. Each permission is optional and can be revoked at any time through your device settings. We only request permissions that are necessary for specific app features.",
          },
          {
            id: "mobile-push",
            title: "Push Notifications",
            content:
              "With your consent, we may send push notifications to your device. You can opt out of push notifications at any time through your device settings.",
          },
          {
            id: "mobile-crash",
            title: "Crash Reports and Diagnostics",
            content:
              "We collect crash reports and diagnostic data to identify and fix technical issues in our app. This data may include device information, app version, and the state of the app at the time of the crash.",
          },
        ],
      },
    ],
  },
  {
    id: "fintech",
    name: "Fintech / Finance",
    icon: "💳",
    description: "Financial technology and financial service providers",
    additionalSections: [
      {
        id: "fintech-data",
        title: "Financial Services Data Processing",
        content:
          "As a financial services provider, we process personal and financial data in accordance with applicable financial regulations and data protection laws.",
        subsections: [
          {
            id: "fintech-kyc",
            title: "Identity Verification (KYC)",
            content:
              "We collect identity documents, proof of address, and other information required for Know Your Customer (KYC) compliance. This data is processed to comply with anti-money laundering (AML) regulations.",
          },
          {
            id: "fintech-transactions",
            title: "Financial Transaction Data",
            content:
              "We process transaction history, account balances, payment details, and financial records necessary to provide our financial services and comply with regulatory requirements.",
          },
          {
            id: "fintech-credit",
            title: "Credit and Risk Assessment",
            content:
              "Where applicable, we may process credit history and financial data for risk assessment purposes. We will inform you when such processing occurs and obtain your consent where required.",
          },
        ],
      },
    ],
  },
];

export default businessTypes;
