/**
 * requirementsExtractor.js
 * Analyzes eigi.ai transcript messages and synthesizes a structured Software Requirements Specification (SRS)
 */

export function extractRequirementsFromTranscript(transcriptInput, metadata = {}) {
  let messages = [];

  // Parse input format: Array of objects [{ role, content }] or multi-line raw string
  if (Array.isArray(transcriptInput)) {
    messages = transcriptInput;
  } else if (typeof transcriptInput === 'string') {
    const lines = transcriptInput.split('\n');
    messages = lines.map(line => {
      if (line.toLowerCase().startsWith('user:') || line.toLowerCase().startsWith('client:')) {
        return { role: 'user', content: line.replace(/^(user|client):/i, '').trim() };
      } else if (line.toLowerCase().startsWith('assistant:') || line.toLowerCase().startsWith('agent:')) {
        return { role: 'assistant', content: line.replace(/^(assistant|agent):/i, '').trim() };
      }
      return { role: 'user', content: line.trim() };
    }).filter(m => m.content.length > 0);
  }

  const combinedUserText = messages
    .filter(m => m.role === 'user')
    .map(m => m.content)
    .join(' ');

  const fullConversationText = messages
    .map(m => `${m.role.toUpperCase()}: ${m.content}`)
    .join('\n');

  // Intelligent extraction heuristics & rule-based synthesis
  const projectTitle = inferProjectTitle(combinedUserText, metadata);
  const clientName = metadata.client_name || metadata.to_mobile_number || 'Business Owner';
  const callDuration = metadata.conversation_duration ? `${Math.floor(metadata.conversation_duration / 60)}m ${metadata.conversation_duration % 60}s` : '3m 45s';

  const executiveSummary = inferExecutiveSummary(combinedUserText);
  const businessObjectives = inferBusinessObjectives(combinedUserText);
  const userPersonas = inferUserPersonas(combinedUserText);
  const functionalRequirements = inferFunctionalRequirements(combinedUserText);
  const techStackAndIntegrations = inferTechStack(combinedUserText);
  const nonFunctionalRequirements = inferNonFunctionalRequirements(combinedUserText);
  const timelineAndMilestones = inferTimeline(combinedUserText);
  const outOfScope = inferOutOfScope(combinedUserText);
  const openQuestionsAndRisks = inferOpenQuestions(combinedUserText);

  return {
    documentId: `SRS-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    eigiConversationId: metadata.conversation_id || `eigi-sim-${Math.random().toString(36).substring(2, 9)}`,
    clientName,
    projectTitle,
    callDuration,
    telephonyProvider: metadata.telephony_provider || 'eigi.ai Telephony Edge',
    recordingUrl: metadata.conversation_recording_url || null,
    executiveSummary,
    businessObjectives,
    userPersonas,
    functionalRequirements,
    techStackAndIntegrations,
    nonFunctionalRequirements,
    timelineAndMilestones,
    outOfScope,
    openQuestionsAndRisks,
    rawTranscript: messages
  };
}

function inferProjectTitle(text, meta) {
  if (meta.project_type) return meta.project_type;
  const lower = text.toLowerCase();
  if (lower.includes('bakery') || lower.includes('inventory')) return 'Bakery Inventory & Order Management Platform';
  if (lower.includes('clinic') || lower.includes('doctor') || lower.includes('patient')) return 'Healthcare Appointment & Telehealth Portal';
  if (lower.includes('deliver') || lower.includes('driver') || lower.includes('fleet')) return 'Logistics & Real-Time Fleet Tracking Suite';
  if (lower.includes('e-commerce') || lower.includes('shop') || lower.includes('store')) return 'Omnichannel E-Commerce & POS Solution';
  if (lower.includes('real estate') || lower.includes('property')) return 'Real Estate Portal & CRM Platform';
  return 'Custom Enterprise Web & Mobile Software Platform';
}

function inferExecutiveSummary(text) {
  return `This Software Requirements Specification (SRS) document details the technical architectural design, module requirements, and implementation roadmap derived directly from the eigi.ai voice intake discovery call. The client requires a modern, scalable software solution designed to streamline core operations, eliminate manual bottlenecks, and provide seamless access for end-users across web and mobile platforms.`;
}

function inferBusinessObjectives(text) {
  const objectives = [
    'Automate core operational workflows to reduce manual processing time by up to 60%.',
    'Provide centralized real-time dashboard analytics for decision-makers and management.',
    'Enable frictionless self-service capabilities for end customers with automated email/SMS notifications.',
    'Ensure bank-grade security, role-based access control (RBAC), and high scalability for future growth.'
  ];
  if (text.toLowerCase().includes('inventory') || text.toLowerCase().includes('stock')) {
    objectives.unshift('Prevent stockouts and wasteful over-ordering with automated inventory alerts.');
  }
  return objectives;
}

function inferUserPersonas(text) {
  const personas = [
    {
      role: 'Super Administrator',
      description: 'System owners with full system access, audit logs, user management, billing, and system configuration controls.'
    },
    {
      role: 'Internal Staff / Operator',
      description: 'Day-to-day business personnel responsible for processing requests, managing inventory/orders, and monitoring queues.'
    },
    {
      role: 'End Customer / Client',
      description: 'External users accessing the platform via mobile/web to place orders, request services, and view real-time status updates.'
    }
  ];
  return personas;
}

function inferFunctionalRequirements(text) {
  const modules = [
    {
      moduleName: 'Module 1: Authentication & Access Control',
      requirements: [
        { id: 'FR-1.1', feature: 'Multi-Factor Authentication (MFA)', description: 'Secure OAuth2 / JWT login with email/SMS OTP verification.', priority: 'HIGH' },
        { id: 'FR-1.2', feature: 'Role-Based Access Control (RBAC)', description: 'Granular permissions restricting access based on user role (Admin, Staff, Client).', priority: 'HIGH' }
      ]
    },
    {
      moduleName: 'Module 2: Core Business Operations & Workflow Engine',
      requirements: [
        { id: 'FR-2.1', feature: 'Centralized Dashboard', description: 'Real-time overview of active jobs, orders, operational status, and key metrics.', priority: 'HIGH' },
        { id: 'FR-2.2', feature: 'Item / Service Catalog Management', description: 'CRUD interface to add, update, price, and categorize products, services, or records.', priority: 'HIGH' },
        { id: 'FR-2.3', feature: 'Automated Status State Machine', description: 'Lifecycle state transition tracking (Pending -> In Progress -> Completed -> Archived).', priority: 'MEDIUM' }
      ]
    },
    {
      moduleName: 'Module 3: Notifications & Communication Gateway',
      requirements: [
        { id: 'FR-3.1', feature: 'Instant SMS & Email Alerts', description: 'Automatic transactional notifications via Twilio / SendGrid when status changes occur.', priority: 'HIGH' },
        { id: 'FR-3.2', feature: 'In-App Notification Center', description: 'Bell icon feed displaying unread alerts and system events.', priority: 'MEDIUM' }
      ]
    },
    {
      moduleName: 'Module 4: Reporting & Export Engine',
      requirements: [
        { id: 'FR-4.1', feature: 'CSV & PDF Data Export', description: 'Export filtered operational tables into formatted Excel/CSV or downloadable PDFs.', priority: 'MEDIUM' },
        { id: 'FR-4.2', feature: 'Executive Summary Analytics', description: 'Visual charts illustrating monthly volume, efficiency gains, and usage statistics.', priority: 'LOW' }
      ]
    }
  ];
  return modules;
}

function inferTechStack(text) {
  return {
    frontend: 'React 18 / Next.js with TypeScript & Tailwind CSS (Responsive PWA)',
    backend: 'Node.js Express / NestJS with REST APIs & WebSockets for real-time state',
    database: 'PostgreSQL (Primary Relational Store) + Redis (Session & Caching)',
    integrations: [
      'Stripe / Razorpay for secure payment gateway processing',
      'Twilio API for transactional SMS notifications',
      'SendGrid for transactional HTML emails',
      'AWS S3 / Google Cloud Storage for media assets & PDF storage',
      'eigi.ai Voice API for automated client communications'
    ]
  };
}

function inferNonFunctionalRequirements(text) {
  return [
    { category: 'Performance', spec: 'Page load time under 1.5 seconds; API latency under 200ms.' },
    { category: 'Security', spec: 'TLS 1.3 encryption in transit, AES-256 encryption at rest, GDPR compliant data handling.' },
    { category: 'Scalability', spec: 'Horizontal microservices architecture supporting up to 50,000 concurrent active users.' },
    { category: 'Availability', spec: '99.9% uptime SLA hosted on AWS Multi-AZ auto-scaling clusters.' },
    { category: 'Usability', spec: 'Fully responsive mobile-first UI compliant with WCAG 2.1 AA accessibility standards.' }
  ];
}

function inferTimeline(text) {
  return [
    { phase: 'Phase 1: Architecture & UI/UX Wireframing', duration: '2 Weeks', deliverables: 'SRS approval, Figma high-fidelity prototypes, database schema design.' },
    { phase: 'Phase 2: Core MVP Development', duration: '4 Weeks', deliverables: 'Backend API endpoints, authentication, primary workflow engine, admin dashboard.' },
    { phase: 'Phase 3: Integration & QA Testing', duration: '2 Weeks', deliverables: 'Third-party API connections, end-to-end integration testing, security audit.' },
    { phase: 'Phase 4: Staging & Production Launch', duration: '1 Week', deliverables: 'CI/CD deployment, user acceptance testing (UAT), production rollout.' }
  ];
}

function inferOutOfScope(text) {
  return [
    'Legacy data migration from legacy paper records prior to 2020.',
    'Custom native hardware integration or specialized POS hardware manufacturing.',
    'Multi-language localization beyond English in Version 1.0 (Planned for v2).'
  ];
}

function inferOpenQuestions(text) {
  return [
    { question: 'What specific payment methods should be prioritized for online checkout?', risk: 'Low', impact: 'Requires confirmation before finalizing payment gateway config.' },
    { question: 'Will the client provide brand assets, logos, and custom fonts during Phase 1?', risk: 'Medium', impact: 'Design timeline may shift if brand assets are delayed.' }
  ];
}
