import html, json, sys
E = html.escape
CV = {
'pt-BR': dict(
 lang='pt-BR', file='Gabriel_Resende_CV_PT.pdf',
 headline='Qualidade de Dados Jurídicos • Avaliação de IA • Segurança da Informação',
 location='Salvador, BA, Brasil',
 sections=dict(summary='Resumo profissional', exp='Experiência profissional', proj='Projetos', edu='Formação acadêmica', skills='Competências', cert='Cursos e certificações', acad='Atividades acadêmicas'),
 summary='Profissional na interseção entre Direito, dados e tecnologia. Atuei como Analista de Qualidade Jurídica em uma legaltech, responsável pela qualidade de um acervo de legislação: completude, corretude e revocação, validação de coleta automatizada, diagnóstico de falhas entre fonte oficial, coleta e indexação, e avaliação de respostas de IA e de busca jurídica. Antes, 5 anos em TI e segurança da informação: suporte técnico, gestão de vulnerabilidades e conscientização. Tecnólogo em Segurança da Informação (UNIFACS) e graduando em Direito (UFBA). Uso IA generativa e automação (Claude Code, skills e conectores MCP) para tornar rotinas de QA reproduzíveis, rastreáveis e auditáveis. Disponível para novas oportunidades e projetos sob demanda.',
 exp=[
  ('Analista de Qualidade Jurídica I (efetivado após estágio)','Jusbrasil • Salvador, BA','jul. 2026 – dez. 2026',[
   'Responsável pelas métricas de completude, corretude e revocação do acervo de legislação, pela validação de crawlers e pelo plantão semanal de monitoramento das coletas.',
   'Redesenhei a metodologia de QA de corretude: amostragem reprodutível em SQL (BigQuery) com semente documentada, conferência contra a fonte oficial e relatório padronizado com evidências e categorização de defeitos por relevância.',
   'Análise de causa-raiz separando defeitos de coleta, de indexação e de defasagem da fonte, o que redirecionou correções para o time responsável.',
   'Triagem automática por sinais estruturais no acervo (revogação sem tachado, numeração de artigo repetida, ementa no corpo) para priorizar amostras, com limites de cobertura documentados.',
   'Investigação de divergências por fonte, distinção entre falsos positivos e falhas reais de crawler e escalonamento com evidências no Jira.',
   'Automação de rotinas com IA: skills para Claude (validação de crawlers, triagem de coletas e de pendências) integradas a BigQuery, Jira e Slack via conectores MCP.',
   'Avaliação de respostas de sistemas de IA, classificadores e mecanismos de busca no domínio jurídico quanto a precisão, aderência e qualidade.',
   'Documentação operacional das rotinas de legislação e reportes semanais para gestão e diretoria.']),
  ('Estagiário, Data Collection','Jusbrasil • Salvador, BA','nov. 2025 – jun. 2026',[
   'QA de obras doutrinárias convertidas (notas de rodapé, tabelas, hierarquia de seções e metadados) antes da ingestão em produtos de IA e de pesquisa jurídica, incluindo a identificação de falha sistêmica em lote de editora e a validação da correção.',
   'Validação de revocação de crawlers de jurisprudência (TJs, TRTs, STJ, TST e tribunais eleitorais) e de novos crawlers de legislação e atos administrativos, com relatórios de causa-raiz.',
   'Monitoramento diário de diários oficiais com dashboards (Metabase) e acionamento do plantão a partir de evidências.',
   'Anotação de documentos jurídicos no Label Studio para treinamento de modelos e elaboração do guia de anotação com critérios de qualidade.']),
  ('Técnico de Informática','Escola Bahiana de Medicina e Saúde Pública • Salvador, BA','set. 2022 – out. 2025',[
   'Gestão e tratamento de vulnerabilidades com Microsoft Defender; gerenciamento de dispositivos e aplicação de políticas com Microsoft Intune.',
   'Operação e monitoramento de WAF com Cloudflare para proteção de aplicações web.',
   'Tratamento de incidentes de phishing e treinamentos de conscientização em segurança para colaboradores.',
   'Apoio à adequação de controles à ISO/IEC 27001 e às demandas de compliance junto ao setor jurídico.',
   'Administração de servidor de deploy de imagens de SO num parque de 3.000 desktops e mais de 400 notebooks, monitoramento de desempenho, armazenamento e rede, e suporte a usuários.']),
  ('Jovem Aprendiz, Suporte de TI','Escola Bahiana de Medicina e Saúde Pública • Salvador, BA','set. 2020 – ago. 2022',[
   'Suporte técnico supervisionado, manutenção de equipamentos e apoio a ações de segurança da informação.']),
 ],
 proj=[
  ('Portal CARB (v1.0.0)','Portal full-stack do Centro Acadêmico da Faculdade de Direito da UFBA: React, TypeScript, Supabase/PostgreSQL, autenticação com TOTP, RBAC/RLS e logs de auditoria.'),
  ('Prometeu','Conversor local de PDF para EPUB 3 que também ingere PDF, EPUB e DOCX como notas Markdown com proveniência; Python, sem telemetria, CI em Linux, macOS e Windows.'),
  ('d-BMO','Projeto pessoal de IA local-first e segurança: firmware para ESP32-S3 (C++17) com 538 testes automatizados e periféricos validados na bancada, RAG e avaliação de modelos.'),
 ],
 edu=[
  ('Bacharelado em Direito','UFBA – Universidade Federal da Bahia • Em andamento','2022 – previsão 2028'),
  ('Tecnólogo em Segurança da Informação','UNIFACS – Universidade Salvador • Concluído','jan. 2024 – jul. 2026'),
  ('Técnico em Manutenção e Suporte em Informática','Colégio Estadual Góes Calmon • Concluído','fev. 2019 – dez. 2021'),
 ],
 skills=[
  ('Qualidade jurídica e dados','QA de legislação, doutrina, jurisprudência e diários oficiais; métricas de completude, corretude e revocação; SQL (BigQuery), Metabase, Label Studio, Jira, Confluence'),
  ('IA generativa e automação','Claude Code, criação de skills, conectores MCP, engenharia de prompts em contexto jurídico, avaliação crítica de saídas de LLMs; Python'),
  ('Desenvolvimento','TypeScript, React, Vite, PostgreSQL, Supabase, Git/GitHub'),
  ('Segurança da informação','LGPD, ISO/IEC 27001/27002, CIS Controls, gestão de vulnerabilidades, Microsoft Defender, resposta a phishing, conscientização'),
  ('Jurídico','Atos normativos (vigência e alterações), tipologia de documentos, estrutura do Judiciário brasileiro'),
  ('Idiomas','Português (nativo); Inglês (intermediário)'),
 ],
 cert=['STF Educa – Aplicação da Inteligência Artificial ao Direito','Anthropic – Claude 101','Udemy – EXIN PDPE Essentials: LGPD (curso preparatório)','Hackers do Bem – Formação em Cibersegurança (Módulo Básico)','Enap – Fundamentos da Segurança Cibernética: Introdução ao CIS Controls'],
 acad=['Diretor de Inovação Tecnológica, Centro Acadêmico Ruy Barbosa (UFBA), nov. 2025 – nov. 2026; antes Vice-Diretor de Inovação Tecnológica e Marketing (dez. 2024 – out. 2025).','Integrante do GEDEP – Grupo de Estudos Direito e Economia Política (UFBA), desde 2025.','Integrante do Labid² – Laboratório de Inovação e Direitos Digitais (UFBA), jun. 2025 – fev. 2026.'],
),
'en': dict(
 lang='en', file='Gabriel_Resende_CV_EN.pdf',
 headline='Legal Data Quality • AI Evaluation • Information Security',
 location='Salvador, Bahia, Brazil',
 sections=dict(summary='Summary', exp='Experience', proj='Projects', edu='Education', skills='Skills', cert='Courses and certifications', acad='Academic activities'),
 summary='Professional working where law, data and technology meet. As a Legal Quality Analyst at a Brazilian legal technology company, I was responsible for the quality of a legislation collection: completeness, correctness and recall, validation of automated collection, diagnosis of failures between official source, collection and indexing, and evaluation of AI and legal search outputs. Previously, 5 years in IT and information security: technical support, vulnerability management and security awareness. Information Security technologist (UNIFACS, completed) and law student (Federal University of Bahia, UFBA). I use generative AI and automation (Claude Code, skills and MCP connectors) to make QA routines reproducible, traceable and auditable. Open to new opportunities and project-based work.',
 exp=[
  ('Legal Quality Analyst I (hired full-time after internship)','Jusbrasil • Salvador, Brazil','Jul 2026 – Dec 2026',[
   'Owned completeness, correctness and recall metrics for the legislation collection, crawler validation and the weekly collection-monitoring on-call.',
   'Redesigned the correctness QA method: reproducible SQL sampling (BigQuery) with a documented seed, verification against the official source, and a standardized report with evidence and defect categorization by relevance.',
   'Root-cause analysis separating collection, indexing and source-lag defects, redirecting fixes to the responsible team.',
   'Automated triage based on structural signals in the collection (repeals without strikethrough, duplicated article numbers, summary text in the body) to prioritize samples, with documented coverage limits.',
   'Investigated per-source discrepancies, separated false positives from real crawler failures and escalated with evidence in Jira.',
   'AI-assisted automation: Claude skills (crawler validation, collection and backlog triage) integrated with BigQuery, Jira and Slack via MCP connectors.',
   'Evaluated AI system answers, classifiers and search engines in the legal domain for accuracy, adherence and quality.',
   'Operating documentation for the legislation routines and weekly reports to management and leadership.']),
  ('Data Collection Intern','Jusbrasil • Salvador, Brazil','Nov 2025 – Jun 2026',[
   'QA of converted legal treatises (footnotes, tables, section hierarchy and metadata) before ingestion into AI and legal search products, including finding a systemic footnote defect in a publisher batch and validating the fix.',
   'Recall validation of case-law crawlers (state, labor, superior and electoral courts) and of new legislation and administrative-act crawlers, with root-cause reports.',
   'Daily monitoring of official gazettes with dashboards (Metabase) and evidence-based on-call escalation.',
   'Annotation of legal documents in Label Studio for model training and authorship of the annotation guidelines with quality criteria.']),
  ('IT Technician','Escola Bahiana de Medicina e Saúde Pública • Salvador, Brazil','Sep 2022 – Oct 2025',[
   'Vulnerability management and remediation with Microsoft Defender; device management and policy enforcement with Microsoft Intune.',
   'Operation and monitoring of a Cloudflare WAF to protect web applications.',
   'Phishing incident handling and security awareness training for employees.',
   'Support for aligning controls with ISO/IEC 27001 and for compliance demands together with the legal department.',
   'Administration of an OS image deployment server for a fleet of 3,000 desktops and over 400 laptops, monitoring of performance, storage and network, and user support.']),
  ('IT Support Apprentice','Escola Bahiana de Medicina e Saúde Pública • Salvador, Brazil','Sep 2020 – Aug 2022',[
   'Supervised technical support, equipment maintenance and support for information security initiatives.']),
 ],
 proj=[
  ('CARB Portal (v1.0.0)','Full-stack portal for the UFBA School of Law student association: React, TypeScript, Supabase/PostgreSQL, TOTP authentication, RBAC/RLS and audit logs.'),
  ('Prometeu','Local PDF-to-EPUB 3 converter that also ingests PDF, EPUB and DOCX as Markdown notes with provenance; Python, no telemetry, CI on Linux, macOS and Windows.'),
  ('d-BMO','Personal local-first AI and security project: ESP32-S3 firmware (C++17) with 538 automated tests and peripherals validated on the bench, RAG and model evaluation.'),
 ],
 edu=[
  ('Bachelor of Laws (LL.B.)','UFBA – Federal University of Bahia • In progress','2022 – expected 2028'),
  ('Undergraduate Technology Degree in Information Security','UNIFACS – Universidade Salvador • Completed','Jan 2024 – Jul 2026'),
  ('Technical Diploma in Computer Maintenance and Support','Colégio Estadual Góes Calmon • Completed','Feb 2019 – Dec 2021'),
 ],
 skills=[
  ('Legal & data quality','QA of legislation, treatises, case law and official gazettes; completeness, correctness and recall metrics; SQL (BigQuery), Metabase, Label Studio, Jira, Confluence'),
  ('Generative AI & automation','Claude Code, skill authoring, MCP connectors, prompt engineering for legal contexts, critical evaluation of LLM outputs; Python'),
  ('Development','TypeScript, React, Vite, PostgreSQL, Supabase, Git/GitHub'),
  ('Information security','LGPD (Brazilian data protection law), ISO/IEC 27001/27002, CIS Controls, vulnerability management, Microsoft Defender, phishing response, awareness training'),
  ('Legal domain','Brazilian normative acts (validity and amendments), legal document types, structure of the Brazilian judiciary'),
  ('Languages','Portuguese (native); English (intermediate)'),
 ],
 cert=['STF Educa – Applying Artificial Intelligence to Law','Anthropic – Claude 101','Udemy – EXIN PDPE Essentials: LGPD (preparatory course)','Hackers do Bem – Cybersecurity Training (Basic Module)','Enap – Cybersecurity Fundamentals: Introduction to CIS Controls'],
 acad=['Director of Technological Innovation, Centro Acadêmico Ruy Barbosa (UFBA student association), Nov 2025 – Nov 2026; previously Vice Director of Technological Innovation and Marketing (Dec 2024 – Oct 2025).','Member of GEDEP – Law and Political Economy Study Group (UFBA), since 2025.','Member of Labid² – Innovation and Digital Rights Lab (UFBA), Jun 2025 – Feb 2026.'],
)}
CSS = """
@page { size: A4; margin: 14mm 15mm 14mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Inter','Helvetica Neue',Arial,sans-serif; font-size: 9.6pt; line-height: 1.42; color: #1e2024; }
h1 { font-size: 21pt; letter-spacing: -0.02em; line-height: 1.1; }
.headline { font-size: 10.5pt; font-weight: 600; color: #8f0f1c; margin-top: 3pt; }
.contact { margin-top: 5pt; color: #444; font-size: 8.8pt; }
.contact a { color: #1e2024; text-decoration: none; }
h2 { font-size: 8.6pt; letter-spacing: .1em; text-transform: uppercase; color: #8f0f1c; border-bottom: 1px solid #d5d5d8; padding-bottom: 2pt; margin: 11pt 0 5pt; break-after: avoid; }
.row { display: flex; justify-content: space-between; gap: 8pt; align-items: baseline; }
.entry { margin-bottom: 6pt; } .row, .org { break-after: avoid; } li { break-inside: avoid; }
.title { font-weight: 650; font-size: 10pt; }
.date { color: #555; font-size: 8.8pt; white-space: nowrap; }
.org { color: #555; font-size: 8.8pt; }
ul { margin: 2pt 0 0 12pt; } li { margin-bottom: 1.5pt; }
li::marker { color: #8f0f1c; }
.skills div { margin-bottom: 2pt; } .skills b { font-weight: 650; }
p.plain { margin-bottom: 2pt; }
"""
def render(d):
    s=d['sections']; o=[]
    o.append(f"<!doctype html><html lang='{d['lang']}'><head><meta charset='utf-8'><title>Gabriel Almeida Resende – CV</title><style>{CSS}</style></head><body>")
    o.append(f"<h1>Gabriel Almeida Resende</h1><div class='headline'>{E(d['headline'])}</div>")
    o.append("<div class='contact'>"+E(d['location'])+" • <a href='mailto:gabrielalmeidaresende@proton.me'>gabrielalmeidaresende@proton.me</a> • <a href='https://resende-g.github.io'>resende-g.github.io</a><br><a href='https://www.linkedin.com/in/gabriel-almeida-resende'>linkedin.com/in/gabriel-almeida-resende</a> • <a href='https://github.com/resende-g'>github.com/resende-g</a> • <a href='https://orcid.org/0009-0002-0449-7686'>ORCID 0009-0002-0449-7686</a> • <a href='http://lattes.cnpq.br/4047444124061674'>Lattes</a></div>")
    o.append(f"<h2>{s['summary']}</h2><p>{E(d['summary'])}</p>")
    o.append(f"<h2>{s['exp']}</h2>")
    for t,org,date,bul in d['exp']:
        o.append(f"<div class='entry'><div class='row'><span class='title'>{E(t)}</span><span class='date'>{E(date)}</span></div><div class='org'>{E(org)}</div><ul>"+''.join(f"<li>{E(b)}</li>" for b in bul)+"</ul></div>")
    o.append(f"<h2>{s['edu']}</h2>")
    for t,org,date in d['edu']:
        o.append(f"<div class='entry'><div class='row'><span class='title'>{E(t)}</span><span class='date'>{E(date)}</span></div><div class='org'>{E(org)}</div></div>")
    o.append(f"<h2>{s['skills']}</h2><div class='skills'>"+''.join(f"<div><b>{E(k)}:</b> {E(v)}</div>" for k,v in d['skills'])+"</div>")
    o.append(f"<h2>{s['proj']}</h2>"+''.join(f"<p class='plain'><b>{E(k)}</b> – {E(v)}</p>" for k,v in d['proj']))
    o.append(f"<h2>{s['cert']}</h2><ul>"+''.join(f"<li>{E(c)}</li>" for c in d['cert'])+"</ul>")
    o.append(f"<h2>{s['acad']}</h2><ul>"+''.join(f"<li>{E(c)}</li>" for c in d['acad'])+"</ul>")
    o.append("</body></html>")
    return ''.join(o)
out=sys.argv[1]
for k,d in CV.items():
    open(f"{out}/{d['file'].replace('.pdf','.html')}",'w',encoding='utf-8').write(render(d))
