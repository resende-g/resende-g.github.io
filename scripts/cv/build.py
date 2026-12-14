import html, json, sys
E = html.escape
CV = {
'pt-BR': dict(
 lang='pt-BR', file='Gabriel_Resende_CV_PT.pdf',
 headline='Segurança da Informação, GRC e Privacidade • Dados Jurídicos e IA • Direito e Tecnologia',
 location='Salvador, BA, Brasil',
 sections=dict(summary='Resumo', exp='Experiência', edu='Formação', skills='Competências', cert='Cursos', acad='Pesquisa e atividades'),
 summary='Mais de 5 anos em TI e segurança da informação: Microsoft Defender, Intune, Cloudflare WAF e apoio à adequação à ISO/IEC 27001. Atuei na qualidade de dados jurídicos com IA: auditorias de completude, corretude e revocação, validação de crawlers e avaliação de respostas de IA e de busca jurídica. Formação dupla: Tecnólogo em Segurança da Informação (concluído) e Direito na UFBA (em andamento).',
 exp=[
  ('Técnico de Informática','Escola Bahiana de Medicina e Saúde Pública • Salvador, BA','set. 2022 – out. 2025',[
   'Gestão de vulnerabilidades com Microsoft Defender; gerenciamento de dispositivos e políticas com Microsoft Intune.',
   'Operação e monitoramento de Cloudflare WAF.',
   'Tratamento de phishing e treinamentos de conscientização em segurança.',
   'Apoio à adequação à ISO/IEC 27001 e a demandas de compliance com o setor jurídico.',
   'Deploy de imagens de SO, monitoramento de desempenho, armazenamento e rede e suporte a usuários, em instituição com 3.000 desktops e mais de 400 notebooks.']),
  ('Analista de Qualidade Jurídica I (jul. 2026 – dez. 2026)','Jusbrasil • efetivado após Estagiário (nov. 2025 – jun. 2026)','nov. 2025 – dez. 2026',[
   'Auditorias de completude, corretude e revocação contra fontes oficiais, com amostragem reprodutível em SQL (BigQuery) e evidências; redesenhei a metodologia de QA de corretude.',
   'Validação de crawlers e causa-raiz de divergências (coleta, indexação ou fonte), escaladas com evidências no Jira.',
   'Avaliação de respostas de IA e da busca jurídica; triagem automática de anomalias estruturais com IA e SQL para priorizar revisão; automação de QA com IA (Claude Code, skills, conectores MCP para BigQuery, Jira, Slack).',
   'Dados jurídicos estruturados para LLMs; monitoramento diário de diários oficiais (Metabase); anotação de documentos e guia de anotação.',
   'Propostas de segurança e rastreabilidade para aplicação interna; documentação e relatórios semanais à gestão.']),
  ('Jovem Aprendiz, Suporte de TI','Escola Bahiana de Medicina e Saúde Pública • Salvador, BA','set. 2020 – ago. 2022',[
   'Suporte técnico supervisionado, manutenção de equipamentos e apoio a ações de segurança da informação.']),
 ],
 edu=[
  ('Bacharelado em Direito','UFBA – Universidade Federal da Bahia • Em andamento','2022 – previsão 2028'),
  ('Tecnólogo em Segurança da Informação','UNIFACS – Universidade Salvador • Concluído','jan. 2024 – jul. 2026'),
  ('Técnico em Manutenção e Suporte em Informática','Colégio Estadual Góes Calmon • Concluído','fev. 2019 – dez. 2021'),
 ],
 skills=[
  ('Segurança da informação, GRC e privacidade','LGPD, ISO/IEC 27001/27002, CIS Controls, gestão de vulnerabilidades, Microsoft Defender e Intune, Cloudflare WAF, resposta a phishing, conscientização'),
  ('Qualidade de dados jurídicos e IA','QA de legislação, jurisprudência e diários oficiais; métricas de completude, corretude e revocação; SQL (BigQuery), Metabase, Jira; Claude Code, skills e MCP; avaliação de LLMs'),
  ('Desenvolvimento','Python, TypeScript, React, Vite, PostgreSQL, Supabase, Git/GitHub'),
  ('Idiomas','Português (nativo); Inglês (intermediário)'),
 ],
 cert='EXIN PDPE Essentials: LGPD (curso preparatório, Udemy) · Fundamentos da Segurança Cibernética: CIS Controls (Enap) · Hackers do Bem: Cibersegurança, módulo básico · STF Educa: Aplicação da IA ao Direito · Claude 101 (Anthropic)',
 acad=['GEDEP (UFBA), desde 2025 • Labid² (UFBA), jun. 2025 – fev. 2026 • Hackathon+ TJBA 2025: protótipo de chatbot de IA (arquitetura e pitch).',
  'CARB, Centro Acadêmico Ruy Barbosa (UFBA): Diretor de Inovação Tecnológica, nov. 2025 – nov. 2026; antes Vice-Diretor, dez. 2024 – out. 2025.'],
),
'en': dict(
 lang='en', file='Gabriel_Resende_CV_EN.pdf',
 headline='Information Security, GRC & Privacy • Legal Data & AI • Law & Technology',
 location='Salvador, Bahia, Brazil',
 sections=dict(summary='Summary', exp='Experience', edu='Education', skills='Skills', cert='Courses', acad='Research & activities'),
 summary='Over 5 years in IT and information security: Microsoft Defender, Intune, Cloudflare WAF and support for ISO/IEC 27001 alignment. Worked on legal data quality with AI: audits of completeness, correctness and recall, crawler validation and evaluation of AI and legal search answers. Dual training: Information Security technologist (completed) and Law at UFBA (in progress).',
 exp=[
  ('IT Technician','Escola Bahiana de Medicina e Saúde Pública • Salvador, Brazil','Sep 2022 – Oct 2025',[
   'Vulnerability management with Microsoft Defender; device and policy management with Microsoft Intune.',
   'Operation and monitoring of Cloudflare WAF.',
   'Phishing handling and security awareness training.',
   'Support for ISO/IEC 27001 alignment and for compliance demands with the legal department.',
   'OS image deployment, performance, storage and network monitoring, and user support, at an institution with 3,000 desktops and over 400 laptops.']),
  ('Legal Quality Analyst I (Jul 2026 – Dec 2026)','Jusbrasil • hired full-time after Intern (Nov 2025 – Jun 2026)','Nov 2025 – Dec 2026',[
   'Audits of completeness, correctness and recall against official sources, with reproducible SQL (BigQuery) sampling and evidence; redesigned the correctness QA methodology.',
   'Crawler validation and root cause of divergences (collection, indexing or source), escalated with evidence in Jira.',
   'Evaluation of AI answers and legal search; automated triage of structural anomalies with AI and SQL to prioritize review; QA automation with AI (Claude Code, skills, MCP connectors for BigQuery, Jira, Slack).',
   'Legal data structured for LLMs; daily official-gazette monitoring (Metabase); document annotation and annotation guide.',
   'Security and traceability proposals for an internal application; documentation and weekly reports to management.']),
  ('IT Support Apprentice','Escola Bahiana de Medicina e Saúde Pública • Salvador, Brazil','Sep 2020 – Aug 2022',[
   'Supervised technical support, equipment maintenance and support for information security initiatives.']),
 ],
 edu=[
  ('Bachelor of Laws (LL.B.)','UFBA – Federal University of Bahia • In progress','2022 – expected 2028'),
  ('Undergraduate Technology Degree in Information Security','UNIFACS – Universidade Salvador • Completed','Jan 2024 – Jul 2026'),
  ('Technical Diploma in Computer Maintenance and Support','Colégio Estadual Góes Calmon • Completed','Feb 2019 – Dec 2021'),
 ],
 skills=[
  ('Information security, GRC & privacy','LGPD (Brazilian data protection law), ISO/IEC 27001/27002, CIS Controls, vulnerability management, Microsoft Defender and Intune, Cloudflare WAF, phishing response, awareness training'),
  ('Legal data quality & AI','QA of legislation, case law and official gazettes; completeness, correctness and recall metrics; SQL (BigQuery), Metabase, Jira; Claude Code, skills and MCP; LLM evaluation'),
  ('Development','Python, TypeScript, React, Vite, PostgreSQL, Supabase, Git/GitHub'),
  ('Languages','Portuguese (native); English (intermediate)'),
 ],
 cert='EXIN PDPE Essentials: LGPD (preparatory course, Udemy) · Cybersecurity Fundamentals: CIS Controls (Enap) · Hackers do Bem: Cybersecurity, basic module · STF Educa: Applying AI to Law · Claude 101 (Anthropic)',
 acad=['GEDEP (UFBA), since 2025 • Labid² (UFBA), Jun 2025 – Feb 2026 • Hackathon+ TJBA 2025: AI chatbot prototype (architecture and pitch).',
  'CARB, Centro Acadêmico Ruy Barbosa (UFBA): Director of Technological Innovation, Nov 2025 – Nov 2026; previously Vice Director, Dec 2024 – Oct 2025.'],
),
}
CSS = """
@page { size: A4; margin: 15mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: Arial,'Liberation Sans',Helvetica,sans-serif; font-size: 10pt; line-height: 1.28; color: #1e2024; }
h1 { font-size: 19pt; letter-spacing: -0.02em; line-height: 1.1; }
.headline { font-size: 10.5pt; font-weight: 600; color: #8f0f1c; margin-top: 2pt; }
.contact { margin-top: 3pt; color: #444; font-size: 9pt; }
.contact a { color: #1e2024; text-decoration: none; }
h2 { font-size: 10pt; letter-spacing: .08em; text-transform: uppercase; color: #8f0f1c; border-bottom: 1px solid #d5d5d8; padding-bottom: 1pt; margin: 6pt 0 2pt; break-after: avoid; }
.row { display: flex; justify-content: space-between; gap: 8pt; align-items: baseline; }
.entry { margin-bottom: 3pt; } li { break-inside: avoid; }
.title { font-weight: 650; }
.date { color: #555; font-size: 9pt; white-space: nowrap; }
.org { color: #555; font-size: 9pt; }
ul { list-style: none; margin: 1pt 0 0 0; } li { margin-bottom: 1pt; padding-left: 9pt; text-indent: -9pt; }
.skills div { margin-bottom: 1pt; } .skills b { font-weight: 650; }
p.plain { margin-bottom: 1pt; }
"""
def render(d):
    s=d['sections']; o=[]
    o.append(f"<!doctype html><html lang='{d['lang']}'><head><meta charset='utf-8'><title>Gabriel Almeida Resende – CV</title><style>{CSS}</style></head><body>")
    o.append(f"<h1>Gabriel Almeida Resende</h1><div class='headline'>{E(d['headline'])}</div>")
    o.append("<div class='contact'>"+E(d['location'])+" • <a href='mailto:gabrielalmeidaresende@proton.me'>gabrielalmeidaresende@proton.me</a> • <a href='https://resende-g.github.io'>resende-g.github.io</a><br><a href='https://www.linkedin.com/in/gabriel-almeida-resende'>linkedin.com/in/gabriel-almeida-resende</a> • <a href='https://github.com/resende-g'>github.com/resende-g</a> • <a href='https://orcid.org/0009-0002-0449-7686'>ORCID 0009-0002-0449-7686</a> • <a href='http://lattes.cnpq.br/4047444124061674'>Lattes</a></div>")
    o.append(f"<h2>{s['summary']}</h2><p>{E(d['summary'])}</p>")
    o.append(f"<h2>{s['exp']}</h2>")
    for t,org,date,bul in d['exp']:
        o.append(f"<div class='entry'><div class='row'><span><span class='title'>{E(t)}</span>{'' if org.startswith('Jusbrasil') else ' <span class=\'org\'>• '+E(org)+'</span>'}</span><span class='date'>{E(date)}</span></div>{'<div class=\'org\'>'+E(org)+'</div>' if org.startswith('Jusbrasil') else ''}<ul>"+''.join(f"<li>• {E(b)}</li>" for b in bul)+"</ul></div>")
    o.append(f"<h2>{s['edu']}</h2>")
    for t,org,date in d['edu']:
        o.append(f"<div class='row'><span><span class='title'>{E(t)}</span> <span class='org'>• {E(org)}</span></span><span class='date'>{E(date)}</span></div>")
    o.append(f"<h2>{s['skills']}</h2><div class='skills'>"+''.join(f"<div><b>{E(k)}:</b> {E(v)}</div>" for k,v in d['skills'])+"</div>")
    o.append(f"<h2>{s['cert']}</h2><p>{E(d['cert'])}</p>")
    o.append(f"<h2>{s['acad']}</h2><ul>"+''.join(f"<li>• {E(c)}</li>" for c in d['acad'])+"</ul>")
    o.append("</body></html>")
    return ''.join(o)
out=sys.argv[1]
for k,d in CV.items():
    open(f"{out}/{d['file'].replace('.pdf','.html')}",'w',encoding='utf-8').write(render(d))
