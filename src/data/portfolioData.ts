export type CaseStudyCategory = 'Full-Stack' | 'AI & NLP' | 'Machine Learning';

export interface ArchitectureStage {
  step: string;
  label: string;
  detail: string;
  artifact: string;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface TechnicalSpecRow {
  label: string;
  target: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: CaseStudyCategory;
  year: string;
  context: string;
  role: string;
  summary: string;
  image: string;
  imageAlt: string;
  stack: string[];
  githubUrl: string;
  metrics: CaseStudyMetric[];
  problem: string;
  approach: string;
  architecture: ArchitectureStage[];
  specTitle: string;
  specKind: 'table' | 'code';
  specRows?: TechnicalSpecRow[];
  codeSnippet?: {
    filename: string;
    content: string;
  };
  decisions: string[];
  outcome: string;
  inquiryTopic: InquiryType;
}

export interface ExperienceEntry {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface CraftStage {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  filename: string;
  snippet: string;
}

export interface SkillGroup {
  id: 'frontend' | 'backend' | 'ai' | 'tools';
  label: string;
  roleLens: string[];
  skills: string[];
  note: string;
}

export type InquiryType =
  | 'Full-Time Role'
  | 'Project Build'
  | 'Internship / Collab'
  | 'Technical Consulting';

export interface SavedInquiry {
  id: string;
  submittedAt: string;
  type: InquiryType;
  name: string;
  email: string;
  organization: string;
  timeline: string;
  referenceCaseStudy: string | null;
  message: string;
}

export const PROFILE = {
  name: 'Mohamed Afzal',
  roleHeadline: 'Full-Stack & AI/ML Developer',
  domain: 'afzalweb.online',
  location: 'Chennai, India',
  timezone: 'IST (UTC+5:30)',
  email: 'mohamedafzal1744@gmail.com',
  githubUrl: 'https://github.com/Afzal174',
  linkedinUrl: 'https://linkedin.com/in/mohamed-afzal-7ba942314',
  heroImage: '/src/assets/images/hero_engineer_studio_1798539122094.jpg',
  heroImageAlt:
    'Minimalist sunlit software engineer desk with a laptop, dark notebook, fountain pen, and cobalt blue hardcover volume.',
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'civic-cleanliness-tracker',
    index: '01',
    title: 'Civic Cleanliness Reporting & Tracking System',
    shortTitle: 'Civic Cleanliness Tracker',
    category: 'Full-Stack',
    year: '2025',
    context: 'Infosys Springboard Internship',
    role: 'Full Stack Developer Intern',
    summary:
      'A citizen-facing web platform enabling street-level cleanliness issues to be filed, verified, and tracked through transparent four-stage status workflows.',
    image: '/src/assets/images/case_civic_cleanliness_1798539122188.jpg',
    imageAlt:
      'Modern sunlit boulevard in Chennai with brushed steel waste station, stone planters, and deep blue civic signage.',
    stack: ['React.js', 'Node.js', 'REST APIs', 'JavaScript', 'SQL', 'Responsive CSS'],
    githubUrl: 'https://github.com/Afzal174',
    metrics: [
      { value: '4 Stages', label: 'Explicit report lifecycle' },
      { value: 'REST API', label: 'Predictable data contracts' },
      { value: 'Mobile-first', label: 'Fast on-street submissions' },
    ],
    problem:
      'Street-level sanitation complaints reported through informal channels frequently lacked ticket IDs, ownership, and status visibility. Residents had no dependable record of whether an issue had been addressed.',
    approach:
      'Built during the Infosys Springboard internship by pairing modular React.js intake views with structured REST API endpoints that enforce valid forward-only state transitions from report intake to resolution.',
    architecture: [
      {
        step: '01',
        label: 'Citizen Intake',
        detail: 'Validated React.js form captures issue category, street description, and reference metadata.',
        artifact: 'POST /api/reports',
      },
      {
        step: '02',
        label: 'API Validation',
        detail: 'Node.js endpoint normalizes payload, assigns tracking ID, and stores initial timestamp.',
        artifact: 'SQL record · status = SUBMITTED',
      },
      {
        step: '03',
        label: 'Workflow Routing',
        detail: 'Enforces legal forward transitions: Submitted → Verified → In Progress → Resolved.',
        artifact: 'PATCH /api/reports/:id/status',
      },
      {
        step: '04',
        label: 'Live Status Board',
        detail: 'Responsive status views keep citizens and reviewers aligned without manual follow-up.',
        artifact: 'GET /api/reports?status=',
      },
    ],
    specTitle: 'REST API Endpoint Contract',
    specKind: 'table',
    specRows: [
      {
        label: 'POST',
        target: '/api/reports',
        detail: 'Validates intake payload and creates a report in Submitted state.',
      },
      {
        label: 'GET',
        target: '/api/reports?status=',
        detail: 'Returns report queue filtered by workflow status or category.',
      },
      {
        label: 'GET',
        target: '/api/reports/:id',
        detail: 'Loads a single issue timeline, current stage, and update notes.',
      },
      {
        label: 'PATCH',
        target: '/api/reports/:id/status',
        detail: 'Checks legal transition rules and records updated timestamp.',
      },
    ],
    decisions: [
      'Enforced deterministic forward-only transitions so reports cannot jump to closure before verification.',
      'Split intake form, filter controls, and timeline views into reusable React.js components.',
      'Kept forms lightweight with clear plain-language inline validation for mobile users.',
    ],
    outcome:
      'Delivered a working end-to-end civic tracking system during the Infosys Springboard internship, strengthening practical skills in React architecture, REST contracts, and state workflows.',
    inquiryTopic: 'Full-Time Role',
  },
  {
    id: 'mental-health-chatbot',
    index: '02',
    title: 'Mental Health Support Chatbot',
    shortTitle: 'Mental Health Chatbot',
    category: 'AI & NLP',
    year: '2024–2025',
    context: 'Applied AI & NLP Project',
    role: 'AI/ML & Backend Developer',
    summary:
      'An empathetic conversational wellness assistant combining Python NLP sentiment classification, LLaMA inference via the Groq API, and automated alert escalation.',
    image: '/src/assets/images/case_mental_health_ai_1798539122373.jpg',
    imageAlt:
      'Two smooth frosted optical glass vessels on pale limestone in soft natural daylight beside slate-blue linen.',
    stack: ['Python', 'NLP', 'LLaMA (Groq API)', 'Sentiment Analysis', 'Flask', 'Email/SMS Alerts'],
    githubUrl: 'https://github.com/Afzal174',
    metrics: [
      { value: 'Groq LLaMA', label: 'Fast conversational inference' },
      { value: 'NLP Gate', label: 'Sentiment + emotion pre-check' },
      { value: 'Escalation', label: 'Email & SMS safety alerts' },
    ],
    problem:
      'Rule-based wellness bots feel rigid and miss emotional nuance, while raw LLM wrappers lack deterministic safety routing when a user expresses heightened distress.',
    approach:
      'Decoupled analysis from generation in Python: every incoming message passes through sentiment and emotion classification first, triggering automated alerts if thresholds fire before invoking Groq-hosted LLaMA.',
    architecture: [
      {
        step: '01',
        label: 'Input Prep',
        detail: 'Normalizes dialogue text while preserving recent multi-turn conversation context.',
        artifact: 'sanitize_turn(message)',
      },
      {
        step: '02',
        label: 'NLP Analysis',
        detail: 'Scores sentiment polarity and emotional cues independently of text generation.',
        artifact: 'classify_emotion() -> signal',
      },
      {
        step: '03',
        label: 'Safety Check',
        detail: 'Triggers email and SMS escalation when deterministic distress thresholds match.',
        artifact: 'dispatch_safety_alert()',
      },
      {
        step: '04',
        label: 'LLaMA Reply',
        detail: 'Generates calm, supportive responses via Groq API with clear non-clinical boundaries.',
        artifact: 'llama_groq_response()',
      },
    ],
    specTitle: 'Pipeline Control Flow',
    specKind: 'code',
    codeSnippet: {
      filename: 'pipeline/respond.py',
      content: `def handle_user_turn(message: str, history: list[dict]) -> dict:
    analysis = analyze_sentiment_and_emotion(message)

    if analysis.risk_level == "HIGH":
        dispatch_safety_alert(channel=("email", "sms"), signal=analysis)

    reply = generate_llama_response(
        prompt=build_support_prompt(message, history, analysis),
        provider="groq",
    )
    return {
        "reply": reply,
        "sentiment": analysis.label,
        "escalated": analysis.risk_level == "HIGH",
    }`,
    },
    decisions: [
      'Selected Groq-hosted LLaMA inference to keep multi-turn responses fluid and conversational.',
      'Kept risk classification outside the LLM so safety escalation rules remain auditable.',
      'Clearly framed non-clinical support boundaries throughout the dialogue flow.',
    ],
    outcome:
      'Created a cohesive AI wellness prototype pairing low-latency LLM dialogue with structured NLP classification and automated notifications.',
    inquiryTopic: 'Project Build',
  },
  {
    id: 'disease-prediction-system',
    index: '03',
    title: 'Multi-Condition Disease Prediction System',
    shortTitle: 'Disease Prediction System',
    category: 'Machine Learning',
    year: '2024',
    context: 'Predictive Healthcare ML',
    role: 'ML Developer & UI Builder',
    summary:
      'Interactive Streamlit screening dashboard using Random Forest classifiers for diabetes and heart disease prediction with reproducible feature preprocessing.',
    image: '/src/assets/images/case_disease_prediction_1798539121988.jpg',
    imageAlt:
      'Borosilicate glass laboratory slides and brushed aluminum calibration blocks arranged symmetrically with subtle cobalt refraction.',
    stack: ['Python', 'Random Forest', 'Scikit-learn', 'Streamlit', 'Data Analysis', 'Google Colab'],
    githubUrl: 'https://github.com/Afzal174',
    metrics: [
      { value: '2 Models', label: 'Diabetes & heart disease flows' },
      { value: 'Random Forest', label: 'Interpretable tabular ensemble' },
      { value: 'Streamlit', label: 'Real-time interactive dashboard' },
    ],
    problem:
      'Standalone machine learning notebooks are difficult for non-technical reviewers to test. Screening prototypes need aligned preprocessing pipelines and clear condition-specific forms.',
    approach:
      'Built reproducible cleaning, feature engineering, and Random Forest training flows in Google Colab, then served both classifiers inside a multi-view Streamlit application.',
    architecture: [
      {
        step: '01',
        label: 'Data Cleaning',
        detail: 'Resolves missing values, validates physiological ranges, and isolates splits.',
        artifact: 'train_test_split()',
      },
      {
        step: '02',
        label: 'Feature Prep',
        detail: 'Enforces identical feature ordering and typing between training and live forms.',
        artifact: 'feature_schema.json',
      },
      {
        step: '03',
        label: 'Model Training',
        detail: 'Fits dedicated Random Forest ensembles for diabetes and heart disease datasets.',
        artifact: 'RandomForestClassifier()',
      },
      {
        step: '04',
        label: 'Streamlit UI',
        detail: 'Renders immediate interactive screening output with clear contextual disclaimers.',
        artifact: 'app.py · multi-view',
      },
    ],
    specTitle: 'Pipeline Stage Summary',
    specKind: 'table',
    specRows: [
      {
        label: 'Input',
        target: 'Tabular Clinical Datasets',
        detail: 'Physiological indicators for diabetes and heart disease prediction workflows.',
      },
      {
        label: 'Prep',
        target: 'Cleaning & Feature Alignment',
        detail: 'Imputation, outlier checks, and strict separation of training and test data.',
      },
      {
        label: 'Model',
        target: 'Random Forest Classifier',
        detail: 'Tree ensemble selected for tabular robustness and interpretable behavior.',
      },
      {
        label: 'UI',
        target: 'Streamlit Multi-View App',
        detail: 'Dedicated validated input forms per condition with instant screening output.',
      },
    ],
    decisions: [
      'Chose Random Forest ensembles for dependable performance on compact tabular datasets.',
      'Isolated each condition into its own focused view to eliminate cross-feature confusion.',
      'Presented predictions clearly as educational screening aids rather than medical advice.',
    ],
    outcome:
      'Converted standalone Python notebooks into a clean, deployable interactive ML app demonstrating disciplined data preprocessing and UX clarity.',
    inquiryTopic: 'Technical Consulting',
  },
  {
    id: 'editorial-portfolio-rebrand',
    index: '04',
    title: 'Interactive Re-Architecture of afzalweb.online',
    shortTitle: 'afzalweb.online System',
    category: 'Full-Stack',
    year: '2026',
    context: 'Creative Engineering & UI System',
    role: 'Design Engineer',
    summary:
      'Complete visual and interactive redesign combining calm porcelain architecture, a deep graphite Build Lab explorer, stepper case studies, and seamless hiring intake.',
    image: '/src/assets/images/case_editorial_portfolio_1798539122166.jpg',
    imageAlt:
      'Overhead view of an open minimalist architectural design monograph with monochrome grid layouts and a cobalt bookmark ribbon.',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite', 'WCAG AA', 'Print CSS'],
    githubUrl: 'https://github.com/Afzal174',
    metrics: [
      { value: 'Interactive', label: 'Live hero switcher & Build Lab' },
      { value: 'Type-Safe', label: 'Strict TypeScript data contracts' },
      { value: 'Print Ready', label: 'Recruiter PDF summary layout' },
    ],
    problem:
      'Generic portfolio templates either feel overly sterile like enterprise dashboards or too loud like ad posters—rarely achieving the balance of creativity, clarity, and developer credibility.',
    approach:
      'Paired a calm gallery-light porcelain canvas with one focused deep-graphite engineering band, custom daylight photography, interactive architecture steppers, and a two-tone hiring inquiry flow.',
    architecture: [
      {
        step: '01',
        label: 'Typed Content',
        detail: 'Centralized TypeScript interfaces drive case studies, code previews, and experience.',
        artifact: 'src/data/portfolioData.ts',
      },
      {
        step: '02',
        label: 'Interactive Hero',
        detail: 'Allows recruiters to preview and switch flagship projects directly above the fold.',
        artifact: 'activeHeroId state',
      },
      {
        step: '03',
        label: 'Build Lab Band',
        detail: 'Deep graphite section showcasing how work moves from architecture to shipped code.',
        artifact: 'src/components/BuildLab.tsx',
      },
      {
        step: '04',
        label: 'Inquiry Studio',
        detail: 'Two-tone validated intake form with project context binding and mailto handoff.',
        artifact: 'src/components/InquirySection.tsx',
      },
    ],
    specTitle: 'Frontend Module Architecture',
    specKind: 'table',
    specRows: [
      {
        label: 'Data',
        target: 'src/data/portfolioData.ts',
        detail: 'Typed records for case studies, REST API tables, code samples, and skills.',
      },
      {
        label: 'Lab',
        target: 'src/components/BuildLab.tsx',
        detail: 'Interactive 3-stage engineering process viewer with real syntax snapshots.',
      },
      {
        label: 'Modal',
        target: 'src/components/CaseStudyModal.tsx',
        detail: 'Accessible case study reader with interactive architecture stepper and key nav.',
      },
      {
        label: 'Form',
        target: 'src/components/InquirySection.tsx',
        detail: 'Two-tone inquiry studio storing local receipts and generating formatted mailto briefs.',
      },
    ],
    decisions: [
      'Balanced light editorial restraint with one focused dark code/architecture band for developer identity.',
      'Matched cobalt accent tokens directly to the daylight studio photography palette.',
      'Built print-safe styles so recruiters can save a clean white résumé sheet anytime.',
    ],
    outcome:
      'Delivered a distinct, calm, creative developer portfolio engineered specifically to make hiring managers and clients feel confident starting a conversation.',
    inquiryTopic: 'Full-Time Role',
  },
];

export const CRAFT_STAGES: CraftStage[] = [
  {
    id: 'architect',
    index: '01',
    title: 'Structure & Data First',
    subtitle: 'Map workflows, schemas, and API contracts before writing UI.',
    description:
      'Clear systems start with honest data modeling. Defining explicit state transitions and request/response shapes early prevents brittle edge cases later.',
    deliverables: ['Explicit state flows', 'Typed API contracts', 'Normalized SQL schemas'],
    filename: 'contracts/report.schema.ts',
    snippet: `export type ReportStatus =
  | 'SUBMITTED'
  | 'VERIFIED'
  | 'IN_PROGRESS'
  | 'RESOLVED';

export interface CivicReport {
  id: string;
  category: 'Waste' | 'Drainage' | 'Streetlight';
  location: string;
  status: ReportStatus;
  updatedAt: string;
}`,
  },
  {
    id: 'build',
    index: '02',
    title: 'Compose Clean Interfaces',
    subtitle: 'Small reusable React components with predictable validation.',
    description:
      'Every UI component is built around clarity and responsiveness—accessible keyboard navigation, plain-language inline errors, and fast layout settling.',
    deliverables: ['Modular React.js views', 'Inline validation states', 'Responsive grids'],
    filename: 'pipeline/respond.py',
    snippet: `def handle_user_turn(message: str, history: list[dict]) -> dict:
    signal = analyze_sentiment_and_emotion(message)

    if signal.risk_level == "HIGH":
        dispatch_safety_alert(channel=("email", "sms"))

    reply = generate_llama_response(message, history, signal)
    return {"reply": reply, "sentiment": signal.label}`,
  },
  {
    id: 'ship',
    index: '03',
    title: 'Verify & Document',
    subtitle: 'Test real edge cases and leave teammates a clean trail.',
    description:
      'From strict TypeScript checks and reproducible ML notebooks to concise documentation, delivery means another engineer can run and extend the project right away.',
    deliverables: ['Type-safe builds', 'Reproducible pipelines', 'Readable documentation'],
    filename: 'workflow/checklist.md',
    snippet: `# Release Readiness
- [x] Input validation verified across empty & invalid states
- [x] Responsive checks at desktop, tablet, and mobile widths
- [x] Accessible focus rings and keyboard Escape/Arrow handlers
- [x] Clean README with setup steps and architecture summary`,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend Engineering',
    roleLens: ['All', 'Frontend'],
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive UI'],
    note: 'Modular component design & accessibility',
  },
  {
    id: 'backend',
    label: 'Backend & Databases',
    roleLens: ['All', 'Backend'],
    skills: ['Node.js', 'Flask', 'REST APIs', 'SQL', 'Workflow State'],
    note: 'Predictable contracts & validation',
  },
  {
    id: 'ai',
    label: 'Applied AI & Data',
    roleLens: ['All', 'AI & ML'],
    skills: ['Python', 'Machine Learning', 'NLP', 'LLaMA / Groq API', 'Streamlit'],
    note: 'End-to-end preprocessing & model UIs',
  },
  {
    id: 'tools',
    label: 'Workflow & Tooling',
    roleLens: ['All', 'Frontend', 'Backend', 'AI & ML'],
    skills: ['Git & GitHub', 'VS Code', 'Google Colab', 'API Testing', 'MS Office'],
    note: 'Version control & iterative delivery',
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: 'Internship',
    role: 'Full Stack Developer Intern',
    organization: 'Infosys Springboard',
    location: 'Remote / India',
    summary:
      'Built a civic cleanliness reporting and tracking application enabling citizens to submit street-level issues and monitor status updates in real time.',
    highlights: [
      'Engineered responsive, modular React.js components for intake forms and status views.',
      'Structured explicit four-stage issue workflows backed by clean REST API contracts.',
      'Focused on straightforward mobile usability and clear inline form validation.',
    ],
  },
  {
    period: 'Undergraduate',
    role: 'B.E. in Computer Science and Engineering',
    organization: 'Sathyabama Institute of Science and Technology',
    location: 'Chennai, India',
    summary:
      'Strong academic foundation across algorithms, relational databases, web development, machine learning, and natural language processing.',
    highlights: [
      'Completed applied builds spanning React.js web apps, Flask/Python APIs, and Streamlit ML tools.',
      'Maintained collaborative version control workflows with Git and GitHub.',
    ],
  },
  {
    period: 'Secondary',
    role: 'Higher Secondary Education',
    organization: 'Kalaimagal Matric Higher Secondary School',
    location: 'Chidambaram, India',
    summary:
      'Higher secondary education centered on mathematics, computer fundamentals, and analytical problem solving.',
    highlights: [],
  },
];

export const INQUIRY_TYPES: InquiryType[] = [
  'Full-Time Role',
  'Project Build',
  'Internship / Collab',
  'Technical Consulting',
];

export const TIMELINE_OPTIONS = [
  'Immediate (within 2 weeks)',
  '1 month',
  '1–3 months',
  'Flexible / Exploratory',
];
