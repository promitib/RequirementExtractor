"""
services/pdf_generator.py
Renders executive, publication-grade Software Requirements Specification (SRS) HTML documents in Python FastAPI
"""

def generate_srs_html_document(srs_data: dict) -> str:
    document_id = srs_data.get("document_id", "SRS-000")
    created_at = srs_data.get("created_at", "")
    client_name = srs_data.get("client_name", "Business Owner")
    project_title = srs_data.get("project_title", "Software Platform")
    call_duration = srs_data.get("call_duration", "3m 30s")
    telephony_provider = srs_data.get("telephony_provider", "eigi.ai Telephony")
    eigi_id = srs_data.get("eigi_conversation_id", "eigi-000")

    exec_summary = srs_data.get("executive_summary", "")
    objectives = srs_data.get("business_objectives", [])
    personas = srs_data.get("user_personas", [])
    modules = srs_data.get("functional_requirements", [])
    tech = srs_data.get("tech_stack", {})
    nfrs = srs_data.get("non_functional_requirements", [])
    timeline = srs_data.get("timeline", [])
    out_scope = srs_data.get("out_of_scope", [])
    open_q = srs_data.get("open_questions", [])
    raw_chat = srs_data.get("raw_transcript", [])

    objectives_html = "".join([f"<li>{obj}</li>" for obj in objectives])
    
    personas_html = "".join([
        f'<div class="persona-card"><h4>{p.get("role")}</h4><p>{p.get("description")}</p></div>'
        for p in personas
    ])

    modules_html = ""
    for mod in modules:
        rows_html = ""
        for req in mod.get("requirements", []):
            prio = req.get("priority", "MEDIUM")
            rows_html += f"""
            <tr>
              <td style="font-weight: 700; font-family: monospace;">{req.get("id")}</td>
              <td style="font-weight: 600;">{req.get("feature")}</td>
              <td>{req.get("description")}</td>
              <td><span class="priority-badge priority-{prio}">{prio}</span></td>
            </tr>
            """
        modules_html += f"""
        <h3 style="font-size: 14px; margin-top: 16px; margin-bottom: 8px; color: #0F172A;">{mod.get("module_name")}</h3>
        <table>
          <thead>
            <tr>
              <th style="width: 10%;">ID</th>
              <th style="width: 25%;">Feature</th>
              <th style="width: 50%;">Specification</th>
              <th style="width: 15%;">Priority</th>
            </tr>
          </thead>
          <tbody>{rows_html}</tbody>
        </table>
        """

    nfr_rows = "".join([
        f'<tr><td style="font-weight: 700; color: #0F172A;">{n.get("category")}</td><td>{n.get("spec")}</td></tr>'
        for n in nfrs
    ])

    timeline_rows = "".join([
        f'<tr><td style="font-weight: 600;">{t.get("phase")}</td><td><span style="font-weight: 700; color: #2563EB;">{t.get("duration")}</span></td><td>{t.get("deliverables")}</td></tr>'
        for t in timeline
    ])

    out_scope_html = "".join([f"<li>{item}</li>" for item in out_scope])

    open_q_rows = "".join([
        f'<tr><td>{q.get("question")}</td><td><span class="priority-badge priority-LOW">{q.get("risk")} Risk</span></td><td style="font-size: 12px; color: #64748B;">{q.get("impact")}</td></tr>'
        for q in open_q
    ])

    chat_logs = "".join([
        f'<div class="chat-msg"><span class="chat-role {c.get("role")}">{ "Client" if c.get("role") == "user" else "eigi AI Agent" }:</span> <span>{c.get("content")}</span></div>'
        for c in raw_chat
    ])

    integrations_html = "".join([f"<li>{item}</li>" for item in tech.get("integrations", [])])

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>FastAPI SRS Document - {project_title}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{
      font-family: 'Inter', sans-serif;
      color: #1E293B;
      background-color: #FFFFFF;
      line-height: 1.6;
      font-size: 14px;
      padding: 40px;
      max-width: 900px;
      margin: 0 auto;
    }}
    .header-bar {{
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid #0F172A;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }}
    .brand-logo {{
      font-weight: 800;
      font-size: 20px;
      color: #0F172A;
    }}
    .brand-badge {{
      background: #0F172A;
      color: #FFF;
      font-size: 11px;
      padding: 4px 10px;
      border-radius: 4px;
      font-weight: 600;
      text-transform: uppercase;
      margin-left: 8px;
    }}
    .doc-meta {{ text-align: right; font-size: 12px; color: #64748B; }}
    .doc-meta span {{ display: block; font-weight: 600; color: #1E293B; }}
    .hero-title {{ font-size: 28px; font-weight: 800; color: #0F172A; margin-bottom: 8px; }}
    .hero-subtitle {{ font-size: 14px; color: #64748B; margin-bottom: 24px; }}
    .meta-grid {{
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 32px;
    }}
    .meta-item label {{ font-size: 11px; text-transform: uppercase; color: #64748B; font-weight: 600; display: block; }}
    .meta-item value {{ font-size: 13px; font-weight: 700; color: #0F172A; }}
    .section-title {{
      font-size: 18px;
      font-weight: 700;
      color: #0F172A;
      border-bottom: 1px solid #E2E8F0;
      padding-bottom: 8px;
      margin-top: 32px;
      margin-bottom: 16px;
    }}
    p {{ margin-bottom: 12px; color: #334155; }}
    ul {{ padding-left: 20px; margin-bottom: 16px; }}
    li {{ margin-bottom: 6px; }}
    table {{ width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 13px; }}
    th {{ background: #F8FAFC; color: #0F172A; text-align: left; padding: 10px; border: 1px solid #E2E8F0; }}
    td {{ padding: 10px; border: 1px solid #E2E8F0; color: #334155; }}
    .priority-badge {{ display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 700; text-transform: uppercase; }}
    .priority-HIGH {{ background: #FEE2E2; color: #991B1B; }}
    .priority-MEDIUM {{ background: #FEF3C7; color: #92400E; }}
    .priority-LOW {{ background: #E0E7FF; color: #3730A3; }}
    .persona-card {{ background: #F8FAFC; border-left: 3px solid #2563EB; padding: 12px 16px; margin-bottom: 12px; border-radius: 0 6px 6px 0; }}
    .persona-card h4 {{ color: #0F172A; margin-bottom: 4px; }}
    .persona-card p {{ font-size: 12.5px; color: #64748B; margin-bottom: 0; }}
    .transcript-box {{ background: #F1F5F9; border-radius: 8px; padding: 16px; max-height: 400px; overflow-y: auto; margin-top: 16px; }}
    .chat-msg {{ margin-bottom: 10px; font-size: 12px; }}
    .chat-role {{ font-weight: 700; text-transform: uppercase; font-size: 10px; }}
    .chat-role.user {{ color: #2563EB; }}
    .chat-role.assistant {{ color: #059669; }}
    .footer {{ margin-top: 50px; padding-top: 20px; border-top: 1px solid #E2E8F0; display: flex; justify-content: space-between; font-size: 11px; color: #64748B; }}
  </style>
</head>
<body>

  <div class="header-bar">
    <div class="brand-logo">
      eigi.ai FastAPI Intake
      <span class="brand-badge">IEEE 830 SRS</span>
    </div>
    <div class="doc-meta">
      <span>Doc ID: {document_id}</span>
      Date: {created_at}
    </div>
  </div>

  <h1 class="hero-title">{project_title}</h1>
  <p class="hero-subtitle">Software Requirements Specification • Generated via FastAPI & eigi.ai Engine</p>

  <div class="meta-grid">
    <div class="meta-item"><label>Client</label><value>{client_name}</value></div>
    <div class="meta-item"><label>Call Duration</label><value>{call_duration}</value></div>
    <div class="meta-item"><label>Telephony</label><value>{telephony_provider}</value></div>
    <div class="meta-item"><label>eigi Call ID</label><value style="font-size: 11px; font-family: monospace;">{eigi_id[:14]}...</value></div>
  </div>

  <div class="section-title">1. Executive Summary</div>
  <p>{exec_summary}</p>

  <div class="section-title">2. Primary Business Objectives</div>
  <ul>{objectives_html}</ul>

  <div class="section-title">3. User Personas & Roles</div>
  {personas_html}

  <div class="section-title">4. Functional Requirements & Feature Modules</div>
  {modules_html}

  <div class="section-title">5. Technical Stack & Integrations</div>
  <p><strong>Frontend Architecture:</strong> {tech.get("frontend")}</p>
  <p><strong>Backend Architecture:</strong> {tech.get("backend")}</p>
  <p><strong>Database:</strong> {tech.get("database")}</p>
  <p><strong>Third-Party APIs:</strong></p>
  <ul>{integrations_html}</ul>

  <div class="section-title">6. Non-Functional Requirements</div>
  <table>
    <thead><tr><th style="width: 30%;">Category</th><th style="width: 70%;">Specification</th></tr></thead>
    <tbody>{nfr_rows}</tbody>
  </table>

  <div class="section-title">7. Project Roadmap & Milestones</div>
  <table>
    <thead><tr><th style="width: 30%;">Phase</th><th style="width: 20%;">Duration</th><th style="width: 50%;">Deliverables</th></tr></thead>
    <tbody>{timeline_rows}</tbody>
  </table>

  <div class="section-title">8. Out of Scope</div>
  <ul>{out_scope_html}</ul>

  <div class="section-title">9. Open Questions & Engineering Risks</div>
  <table>
    <thead><tr><th style="width: 60%;">Question</th><th style="width: 15%;">Risk</th><th style="width: 25%;">Impact</th></tr></thead>
    <tbody>{open_q_rows}</tbody>
  </table>

  <div class="section-title">10. eigi.ai Raw Transcript Log</div>
  <div class="transcript-box">{chat_logs}</div>

  <div class="footer">
    <div>Generated by Python FastAPI eigi.ai Intake Backend</div>
    <div>Confidential • For Internal Engineering Use Only</div>
  </div>

</body>
</html>"""
