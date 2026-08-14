/**
 * pdfGenerator.js
 * Generates an executive, publication-grade Software Requirements Specification (SRS) HTML/PDF template
 */

export function generateSrsHtmlDocument(srsData) {
  const {
    documentId,
    createdAt,
    clientName,
    projectTitle,
    callDuration,
    telephonyProvider,
    executiveSummary,
    businessObjectives,
    userPersonas,
    functionalRequirements,
    techStackAndIntegrations,
    nonFunctionalRequirements,
    timelineAndMilestones,
    outOfScope,
    openQuestionsAndRisks,
    rawTranscript
  } = srsData;

  const dateFormatted = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SRS Document - ${projectTitle}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

    :root {
      --primary: #0F172A;
      --accent: #2563EB;
      --accent-light: #EFF6FF;
      --text-main: #1E293B;
      --text-muted: #64748B;
      --border: #E2E8F0;
      --bg-alt: #F8FAFC;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', sans-serif;
      color: var(--text-main);
      background-color: #FFFFFF;
      line-height: 1.6;
      font-size: 14px;
      padding: 40px;
      max-width: 900px;
      margin: 0 auto;
    }

    .header-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid var(--primary);
      padding-bottom: 20px;
      margin-bottom: 30px;
    }

    .brand-logo {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
      font-size: 20px;
      color: var(--primary);
      letter-spacing: -0.5px;
    }

    .brand-badge {
      background: var(--primary);
      color: #FFF;
      font-size: 11px;
      padding: 4px 10px;
      border-radius: 4px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .doc-meta {
      text-align: right;
      font-size: 12px;
      color: var(--text-muted);
    }

    .doc-meta span {
      display: block;
      font-weight: 600;
      color: var(--text-main);
    }

    .hero-title {
      font-size: 28px;
      font-weight: 800;
      color: var(--primary);
      margin-bottom: 8px;
      letter-spacing: -0.5px;
    }

    .hero-subtitle {
      font-size: 14px;
      color: var(--text-muted);
      margin-bottom: 24px;
    }

    .meta-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      background: var(--bg-alt);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 32px;
    }

    .meta-item label {
      font-size: 11px;
      text-transform: uppercase;
      color: var(--text-muted);
      font-weight: 600;
      display: block;
    }

    .meta-item value {
      font-size: 13px;
      font-weight: 700;
      color: var(--primary);
    }

    .section-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--primary);
      border-bottom: 1px solid var(--border);
      padding-bottom: 8px;
      margin-top: 32px;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .section-title::before {
      content: '';
      display: inline-block;
      width: 4px;
      height: 18px;
      background-color: var(--accent);
      border-radius: 2px;
    }

    p { margin-bottom: 12px; color: #334155; }

    ul, ol { padding-left: 20px; margin-bottom: 16px; }
    li { margin-bottom: 6px; }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
      font-size: 13px;
    }

    th {
      background-color: var(--bg-alt);
      color: var(--primary);
      text-align: left;
      padding: 10px 12px;
      font-weight: 600;
      border: 1px solid var(--border);
    }

    td {
      padding: 10px 12px;
      border: 1px solid var(--border);
      color: #334155;
    }

    .priority-badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
    }

    .priority-HIGH { background: #FEE2E2; color: #991B1B; }
    .priority-MEDIUM { background: #FEF3C7; color: #92400E; }
    .priority-LOW { background: #E0E7FF; color: #3730A3; }

    .persona-card {
      background: var(--bg-alt);
      border-left: 3px solid var(--accent);
      padding: 12px 16px;
      border-radius: 0 6px 6px 0;
      margin-bottom: 12px;
    }

    .persona-card h4 {
      font-size: 14px;
      color: var(--primary);
      margin-bottom: 4px;
    }

    .persona-card p {
      font-size: 12.5px;
      margin-bottom: 0;
      color: var(--text-muted);
    }

    .code-block {
      background: #0F172A;
      color: #E2E8F0;
      padding: 14px;
      border-radius: 6px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      margin-bottom: 16px;
      white-space: pre-wrap;
    }

    .transcript-box {
      background: #F1F5F9;
      border-radius: 8px;
      padding: 16px;
      max-height: 400px;
      overflow-y: auto;
      margin-top: 16px;
    }

    .chat-msg {
      margin-bottom: 10px;
      font-size: 12px;
    }

    .chat-role {
      font-weight: 700;
      text-transform: uppercase;
      font-size: 10px;
      letter-spacing: 0.5px;
    }

    .chat-role.user { color: #2563EB; }
    .chat-role.assistant { color: #059669; }

    .footer {
      margin-top: 50px;
      padding-top: 20px;
      border-top: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: var(--text-muted);
    }
  </style>
</head>
<body>

  <!-- Header Bar -->
  <div class="header-bar">
    <div class="brand-logo">
      <span>eigi.ai Intake</span>
      <span class="brand-badge">SRS Specification</span>
    </div>
    <div class="doc-meta">
      <span>Doc ID: ${documentId}</span>
      Date Generated: ${dateFormatted}
    </div>
  </div>

  <!-- Hero Section -->
  <h1 class="hero-title">${projectTitle}</h1>
  <p class="hero-subtitle">Software Requirements Specification (IEEE 830 Standard) • Synthesized from eigi.ai Voice Intake Call</p>

  <!-- Metadata Grid -->
  <div class="meta-grid">
    <div class="meta-item">
      <label>Client Name</label>
      <value>${clientName}</value>
    </div>
    <div class="meta-item">
      <label>Call Duration</label>
      <value>${callDuration}</value>
    </div>
    <div class="meta-item">
      <label>Voice Telephony</label>
      <value>${telephonyProvider}</value>
    </div>
    <div class="meta-item">
      <label>eigi Call ID</label>
      <value style="font-size: 11px; font-family: monospace;">${srsData.eigiConversationId.substring(0, 14)}...</value>
    </div>
  </div>

  <!-- Section 1: Executive Summary -->
  <div class="section-title">1. Executive Summary</div>
  <p>${executiveSummary}</p>

  <!-- Section 2: Business Objectives -->
  <div class="section-title">2. Primary Business Objectives</div>
  <ul>
    ${businessObjectives.map(obj => `<li>${obj}</li>`).join('')}
  </ul>

  <!-- Section 3: User Personas & Access Roles -->
  <div class="section-title">3. User Personas & Permissions</div>
  ${userPersonas.map(persona => `
    <div class="persona-card">
      <h4>${persona.role}</h4>
      <p>${persona.description}</p>
    </div>
  `).join('')}

  <!-- Section 4: Functional Requirements -->
  <div class="section-title">4. Functional Requirements & Feature Modules</div>
  ${functionalRequirements.map(module => `
    <h3 style="font-size: 14px; margin-top: 16px; margin-bottom: 8px; color: var(--primary);">${module.moduleName}</h3>
    <table>
      <thead>
        <tr>
          <th style="width: 10%;">ID</th>
          <th style="width: 25%;">Feature</th>
          <th style="width: 50%;">Functional Specification</th>
          <th style="width: 15%;">Priority</th>
        </tr>
      </thead>
      <tbody>
        ${module.requirements.map(req => `
          <tr>
            <td style="font-weight: 700; font-family: monospace;">${req.id}</td>
            <td style="font-weight: 600;">${req.feature}</td>
            <td>${req.description}</td>
            <td><span class="priority-badge priority-${req.priority}">${req.priority}</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `).join('')}

  <!-- Section 5: Technical Stack & Architecture -->
  <div class="section-title">5. Technical Stack & Integrations</div>
  <p><strong>Frontend Architecture:</strong> ${techStackAndIntegrations.frontend}</p>
  <p><strong>Backend & Database:</strong> ${techStackAndIntegrations.backend}</p>
  <p><strong>Third-Party Integrations:</strong></p>
  <ul>
    ${techStackAndIntegrations.integrations.map(item => `<li>${item}</li>`).join('')}
  </ul>

  <!-- Section 6: Non-Functional Requirements -->
  <div class="section-title">6. Non-Functional Requirements</div>
  <table>
    <thead>
      <tr>
        <th style="width: 25%;">Category</th>
        <th style="width: 75%;">Specification Standard</th>
      </tr>
    </thead>
    <tbody>
      ${nonFunctionalRequirements.map(nfr => `
        <tr>
          <td style="font-weight: 700; color: var(--primary);">${nfr.category}</td>
          <td>${nfr.spec}</td>
        </tr>
      `).join('')}
    </tbody>
  </table>

  <!-- Section 7: Project Roadmap & Milestones -->
  <div class="section-title">7. Implementation Roadmap & Milestones</div>
  <table>
    <thead>
      <tr>
        <th style="width: 30%;">Phase</th>
        <th style="width: 20%;">Timeline</th>
        <th style="width: 50%;">Key Deliverables</th>
      </tr>
    </thead>
    <tbody>
      ${timelineAndMilestones.map(ts => `
        <tr>
          <td style="font-weight: 600;">${ts.phase}</td>
          <td><span style="font-weight: 700; color: var(--accent);">${ts.duration}</span></td>
          <td>${ts.deliverables}</td>
        </tr>
      `).join('')}
    </tbody>
  </table>

  <!-- Section 8: Out of Scope & Boundaries -->
  <div class="section-title">8. Out of Scope (Version 1.0)</div>
  <ul>
    ${outOfScope.map(item => `<li>${item}</li>`).join('')}
  </ul>

  <!-- Section 9: Open Questions & Technical Risks -->
  <div class="section-title">9. Open Questions & Engineering Risks</div>
  <table>
    <thead>
      <tr>
        <th style="width: 60%;">Clarification Question</th>
        <th style="width: 15%;">Risk Level</th>
        <th style="width: 25%;">Engineering Impact</th>
      </tr>
    </thead>
    <tbody>
      ${openQuestionsAndRisks.map(oq => `
        <tr>
          <td>${oq.question}</td>
          <td><span class="priority-badge priority-${oq.risk === 'High' ? 'HIGH' : oq.risk === 'Medium' ? 'MEDIUM' : 'LOW'}">${oq.risk} Risk</span></td>
          <td style="font-size: 12px; color: var(--text-muted);">${oq.impact}</td>
        </tr>
      `).join('')}
    </tbody>
  </table>

  <!-- Section 10: eigi.ai Raw Conversation Transcript -->
  <div class="section-title">10. eigi.ai Audit Transcript</div>
  <div class="transcript-box">
    ${rawTranscript && rawTranscript.length > 0 ? rawTranscript.map(m => `
      <div class="chat-msg">
        <span class="chat-role ${m.role}">${m.role === 'user' ? 'Client' : 'eigi AI Agent'}:</span>
        <span>${m.content}</span>
      </div>
    `).join('') : '<p style="color: var(--text-muted);">No raw transcript log available.</p>'}
  </div>

  <!-- Footer -->
  <div class="footer">
    <div>Generated automatically by eigi.ai Voice Intake Agent Platform</div>
    <div>Confidential • For Internal Engineering Use Only</div>
  </div>

</body>
</html>`;
}
