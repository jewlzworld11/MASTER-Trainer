/* CTS 1120 · Cybersecurity Fundamentals · Summer 2028 (optional extra). Units follow MDC's official course outline. */
window.CT = {
  id: 'cts1120', name: 'Cybersecurity Fundamentals', code: 'CTS 1120', term: 'Summer 2028', color: '#2FE6C8', bg: 'cts1120',
  title: ['Cyber', 'Shield'],
  lede: 'An optional Summer 2028 extra with <b>high FDE value</b>: every client asks whether their data is safe. You\'ll cover threats, secure design, access control, risk and cryptography, plus the new risks of <b>LLM apps</b>. It lines up with CompTIA Security+.',
  why: [
    { b: 'For class', s: 'Threats and attacks, security tools, secure architecture, IAM, risk management, crypto, security models, ops and law.' },
    { b: 'For the FDE job', s: 'Infrastructure + Liaison: pass client security reviews and keep their data safe.' },
    { b: 'Cert path', s: 'Professor Messer\'s free Security+ course matches this class.' }
  ],
  fde: {
    big: 'Security reviews are where AI deals stall. An FDE who speaks security (least privilege, encryption, prompt injection) gets through procurement and keeps client data out of the news.',
    lanes: { I: 'Access control, encryption, secure cloud setup.', A: 'LLM-specific risks: prompt injection, data leakage.', L: 'Answering security questionnaires with confidence.' }
  },
  syllabus: { loaded: false, source: 'https://www.mdc.edu/asa/documents/competencies/pdf/CTS1120%20Cybersecurity%20Fundamentals.pdf',
    info: [['Status', 'Optional extra for Summer 2028'], ['Prereq', 'None (networking basics recommended)'], ['Cert', 'CompTIA Security+ (optional)']] },
  path: [
    { t: 'Professor Messer · Security+ SY0-701 course', u: 'https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/', s: 'Complete free video course covering every Security+ objective.', tag: 'Free video' },
    { t: 'TryHackMe · Pre Security path', u: 'https://tryhackme.com/path/outline/presecurity', s: 'Hands-on browser labs: networking, web and Linux basics.', tag: 'Free tier' },
    { t: 'OWASP Top 10 for LLM Applications', u: 'https://genai.owasp.org/llm-top-10/', s: 'The security risks specific to AI apps. Essential for FDE work.', tag: 'Free' },
    { t: 'OWASP Top 10 (web)', u: 'https://owasp.org/www-project-top-ten/', s: 'The most critical web app risks.', tag: 'Free' },
    { t: 'CompTIA Security+', u: 'https://www.comptia.org/certifications/security', s: 'Exam objectives to use as a checklist.', tag: 'Exam is paid' }
  ],
  units: [
    { id: 'threats', title: 'Threats, Attacks & Vulnerabilities', lanes: ['I'], sum: 'Threat actors, malware, social engineering, DoS/DDoS, pen tests, scanning.',
      learn: [
        { h: 'Who and how', list: ['<b>Threat actors</b>: criminals, insiders, hacktivists, nation states.', '<b>Social engineering</b>: phishing, pretexting, tricking people (the #1 way in).', '<b>Malware</b>: ransomware, trojans, worms.', '<b>DDoS</b>: flooding a service until it falls over.'] },
        { h: 'Finding weaknesses first', p: ['<b>Vulnerability scanning</b> finds known holes automatically. <b>Penetration testing</b> is authorized hacking to prove what an attacker could do.'] }
      ],
      terms: [['Threat actor', 'Whoever is behind an attack.'], ['Social engineering', 'Manipulating people into giving access.'], ['DDoS', 'Distributed denial of service: overwhelming a system.'], ['Vulnerability', 'A weakness that can be exploited.'], ['Penetration test', 'Authorized simulated attack.']],
      fde: 'Most breaches start with a person, not code. MFA and training stop more attacks than fancy tools.',
      res: [{ t: 'Messer · Section 2: Threats, Vulnerabilities, Mitigations', u: 'https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/', s: 'Videos for this unit.', tag: 'Free' }],
      quiz: [
        { q: 'A fake "IT support" call asking for your password is…', o: ['Social engineering', 'DDoS', 'Encryption', 'A pen test'], a: 0, why: 'Tricking a person.' },
        { q: 'Authorized simulated hacking is a…', o: ['Penetration test', 'Phishing attack', 'Backup', 'Firewall'], a: 0, why: 'Pen test.' },
        { q: 'Flooding a server with traffic until it fails is…', o: ['DDoS', 'SQL injection', 'Phishing', 'Hashing'], a: 0, why: 'Denial of service.' }
      ],
      teach: 'Explain to a client the top 3 ways small businesses get hacked.' },
    { id: 'arch', title: 'Secure Architecture & Tools', lanes: ['I', 'A'], sum: 'Network components, secure protocols, cloud and app security, LLM risks.',
      learn: [
        { h: 'Defense in depth', list: ['Firewalls, secure protocols (HTTPS, SSH), segmented networks.', 'Secure cloud setup: least privilege, private storage, logging.', 'App security: validate input, keep secrets out of code.'] },
        { h: 'AI-specific risks', list: ['<b>Prompt injection</b>: text that hijacks an LLM\'s instructions.', '<b>Data leakage</b>: the model revealing private info.', '<b>Excessive agency</b>: an AI agent with too many permissions.'], ex: 'A client chatbot that can email customers should not also be able to delete the database.' }
      ],
      terms: [['Defense in depth', 'Layers of security, so one failure isn\'t fatal.'], ['Firewall', 'Filters network traffic by rules.'], ['Prompt injection', 'Malicious input that overrides an LLM\'s rules.'], ['Excessive agency', 'An AI given more power than it needs.'], ['Input validation', 'Checking user input before using it.']],
      fde: 'For every AI agent you build, list each tool it can use and remove any it doesn\'t need. That\'s least privilege for AI.',
      res: [{ t: 'OWASP Top 10 for LLM Applications', u: 'https://genai.owasp.org/llm-top-10/', s: 'Prompt injection, leakage, excessive agency and more.', tag: 'Free' }],
      quiz: [
        { q: 'A user tricks a chatbot into ignoring its rules. This is…', o: ['Prompt injection', 'DDoS', 'Hashing', 'Normalization'], a: 0, why: 'Prompt injection.' },
        { q: 'Giving an AI agent only the permissions it needs is…', o: ['Least privilege', 'Excessive agency', 'Phishing', 'Augmentation'], a: 0, why: 'Least privilege.' },
        { q: 'Multiple layers of security is called…', o: ['Defense in depth', 'Single sign-on', 'Overfitting', 'Load balancing'], a: 0, why: 'Layered defenses.' }
      ],
      teach: 'Design the permissions for a client chatbot agent using least privilege.' },
    { id: 'iam', title: 'Identity & Access Management', lanes: ['I'], sum: 'Authentication, authorization, access control models, account management.',
      learn: [
        { h: 'AAA', list: ['<b>Authentication</b>: who are you? (password + MFA).', '<b>Authorization</b>: what can you do? (roles, permissions).', '<b>Accounting</b>: what did you do? (logs).'] },
        { h: 'Access control models', list: ['<b>RBAC</b> (role-based): permissions by job role. Most common.', '<b>Least privilege</b>: minimum access needed.', 'Remove accounts when people leave (offboarding).'] }
      ],
      terms: [['Authentication', 'Proving who you are.'], ['Authorization', 'Deciding what you can access.'], ['MFA', 'Two or more proofs of identity.'], ['RBAC', 'Role-based access control.'], ['SSO', 'Single sign-on: one login for many apps.']],
      fde: 'When you leave a client project, remove your own access and hand over all credentials. Clean exits build trust.',
      res: [{ t: 'Messer · IAM videos', u: 'https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/', s: 'Section 4: identity and access.', tag: 'Free' }],
      quiz: [
        { q: 'Proving who you are is…', o: ['Authentication', 'Authorization', 'Accounting', 'Encryption'], a: 0, why: 'AuthN.' },
        { q: 'Giving permissions based on job roles is…', o: ['RBAC', 'DDoS', 'PKI', 'OLAP'], a: 0, why: 'Role-based access control.' },
        { q: 'When an employee leaves, you should…', o: ['Disable their accounts right away', 'Wait a year', 'Share their password', 'Do nothing'], a: 0, why: 'Offboarding.' }
      ],
      teach: 'Explain authentication vs. authorization with a client login example.' },
    { id: 'risk', title: 'Risk Management & Incident Response', lanes: ['L', 'I'], sum: 'Policies, business impact analysis, incident response, forensics, disaster recovery.',
      learn: [
        { h: 'Risk', p: ['Risk = likelihood × impact. You can <b>avoid</b>, <b>reduce</b>, <b>transfer</b> (insurance) or <b>accept</b> it.', 'A <b>business impact analysis</b> asks: if this system goes down, what does it cost per hour?'] },
        { h: 'When things go wrong', list: ['Incident response: prepare → detect → contain → eradicate → recover → lessons learned.', '<b>Backups</b>: the 3-2-1 rule (3 copies, 2 types of media, 1 offsite).', '<b>Disaster recovery</b> plan: how you get back up.'] }
      ],
      terms: [['Risk', 'Likelihood × impact.'], ['Business impact analysis', 'Measures the cost of a system going down.'], ['Incident response', 'The plan for handling a security event.'], ['3-2-1 backup', '3 copies, 2 media types, 1 offsite.'], ['Disaster recovery', 'Restoring systems after a major failure.']],
      fde: 'Every client proposal should have a short "what if it breaks" section: backups, recovery time, who to call.',
      res: [{ t: 'Messer · Section 5: Security program management', u: 'https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/', s: 'Risk, policies, incident response.', tag: 'Free' }],
      quiz: [
        { q: 'Buying cyber insurance is risk…', o: ['Transfer', 'Avoidance', 'Acceptance', 'Reduction'], a: 0, why: 'Shift the cost to the insurer.' },
        { q: 'The 3-2-1 backup rule means…', o: ['3 copies, 2 media types, 1 offsite', '3 passwords, 2 users, 1 admin', '3 servers in 2 regions', '3 tests, 2 fixes, 1 report'], a: 0, why: 'Classic backup rule.' },
        { q: 'The first phase of incident response is…', o: ['Preparation', 'Recovery', 'Lessons learned', 'Containment'], a: 0, why: 'Prepare before anything happens.' }
      ],
      teach: 'Write a 5-step incident plan for a small client whose site gets hacked.' },
    { id: 'crypto', title: 'Cryptography & Security Models', lanes: ['I'], sum: 'Symmetric and public-key crypto, hashing, PKI, CIA, and classic security models.',
      learn: [
        { h: 'Crypto basics', list: ['<b>Symmetric</b>: same key locks and unlocks (AES). Fast.', '<b>Asymmetric / public-key</b>: public key locks, private key unlocks (RSA). Powers HTTPS.', '<b>Hashing</b>: one-way fingerprint of data (SHA-256). Used to store passwords safely.', '<b>PKI</b>: certificates that prove a website is who it says it is.'] },
        { h: 'Security models', p: ['CIA triad (confidentiality, integrity, availability). <b>Bell-LaPadula</b> protects confidentiality ("no read up"); <b>Biba</b> and <b>Clark-Wilson</b> protect integrity.'] }
      ],
      terms: [['Symmetric encryption', 'One shared key for both directions.'], ['Public-key encryption', 'Public key encrypts, private key decrypts.'], ['Hash', 'One-way fingerprint of data.'], ['PKI', 'The system of certificates behind HTTPS.'], ['Encryption at rest', 'Data encrypted where it\'s stored.']],
      fde: 'The two sentences that pass most client reviews: "Data is encrypted in transit (HTTPS) and at rest. Passwords are hashed, never stored."',
      res: [{ t: 'Khan · Cryptography', u: 'https://www.khanacademy.org/computing/computer-science/cryptography', s: 'How encryption works.', tag: 'Free' }],
      quiz: [
        { q: 'Passwords should be stored as…', o: ['Hashes', 'Plain text', 'Screenshots', 'Emails'], a: 0, why: 'One-way hashes.' },
        { q: 'HTTPS relies on…', o: ['Public-key crypto and certificates (PKI)', 'Plain text', 'DDoS', 'RBAC only'], a: 0, why: 'TLS uses PKI.' },
        { q: 'Same key to lock and unlock is…', o: ['Symmetric encryption', 'Hashing', 'Public-key encryption', 'Biba'], a: 0, why: 'Symmetric.' }
      ],
      teach: 'Explain hashing vs. encryption to a client asking how their passwords are protected.' },
    { id: 'ops', title: 'Operational Security & Law', lanes: ['L', 'I'], sum: 'Security operations, compliance, and legal and ethical issues.',
      learn: [
        { h: 'Day-to-day security', list: ['Patch systems quickly.', 'Monitor logs and alerts.', 'Train people regularly.', 'Review access every quarter.'] },
        { h: 'Compliance and law', p: ['Rules depend on industry and data: health data (HIPAA), card payments (PCI DSS), plus state privacy laws. Ethical hacking requires written permission, every time.'] }
      ],
      terms: [['Patch', 'An update that fixes a vulnerability.'], ['Compliance', 'Following required rules and standards.'], ['HIPAA', 'US law protecting health information.'], ['PCI DSS', 'Security standard for card payments.'], ['Security questionnaire', 'A client\'s list of security questions before they buy.']],
      fde: 'Keep a reusable security answer sheet for your AI services: encryption, access, data retention, model providers. It speeds up every deal.',
      res: [{ t: 'CompTIA Security+ objectives', u: 'https://www.comptia.org/certifications/security', s: 'Use as your checklist.', tag: 'Free download' }],
      quiz: [
        { q: 'Health data in the US is protected under…', o: ['HIPAA', 'PCI DSS', 'HTTP', 'RBAC'], a: 0, why: 'HIPAA.' },
        { q: 'Before any penetration test you need…', o: ['Written permission', 'Nothing', 'A faster laptop', 'A logo'], a: 0, why: 'Always get authorization.' },
        { q: 'A client\'s list of security questions before buying is a…', o: ['Security questionnaire', 'Phishing email', 'Patch', 'Firewall'], a: 0, why: 'Part of procurement.' }
      ],
      teach: 'Draft 5 answers for your AI services security answer sheet.' }
  ],
  mission: {
    title: 'AI Security Answer Sheet',
    why: 'The document that gets your AI services through client security reviews.',
    steps: ['List every place client data flows in a typical build (upload, storage, model API, logs).', 'For each, state encryption in transit and at rest.', 'Document access control: who can see what, and MFA.', 'Map your chatbot builds against the OWASP LLM Top 10 and note your mitigations.', 'Add backup, incident response and data-deletion policies.'],
    deliver: 'A 2-page security sheet you attach to every proposal.',
    stretch: 'Study with Professor Messer and sit for CompTIA Security+.'
  }
};
