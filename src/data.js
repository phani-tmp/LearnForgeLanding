// ============================================================================
// All editable page content lives here. Update copy without touching markup.
// ============================================================================

export const stats = [
  { target: 100, decimals: 0, unit: '% cited', bar: 99, label: 'Every claim in the video traces back to a line in your source. Nothing is invented.' },
  { target: 0, decimals: 0, unit: 'guesswork', bar: 100, label: 'If a point can’t be grounded in your document, it doesn’t make it into the video.' },
  { target: 30, decimals: 0, unit: 'min', bar: 85, label: 'To convert a 30-page PDF into a draft video. Review, tweak, and ship in a few hours.' },
  { target: 1, decimals: 0, unit: 'source of truth', bar: 90, label: 'Your document. The video, quizzes, and audit trail all flow from it — and update when it changes.' },
]

export const trustItems = [
  { icon: '§', label: '21 CFR Part 11' },
  { icon: 'R', label: 'RSI / Title IV' },
  { icon: 'A', label: 'Accreditation-ready' },
  { icon: '✓', label: 'SCORM 1.2' },
  { icon: '✓', label: 'SCORM 2004' },
  { icon: 'x', label: 'xAPI (Tin Can)' },
  { icon: 'S', label: 'SOC 2 Type II' },
  { icon: 'G', label: 'GxP-ready' },
  { icon: 'H', label: 'HIPAA' },
  { icon: '5', label: 'Section 508' },
  { icon: 'E', label: 'EU GDPR' },
  { icon: 'I', label: 'ISO 27001' },
]

export const useCases = [
  { from: 'One doc', to: 'Every role', title: ['One document, a version ', 'for every role'], body: 'The same SOP becomes a different module for a line operator, a QA reviewer, and a manager — role-relevant scenarios and examples, all traced to the same source. Build once, train everyone in their own language.', industry: 'ROLE-BASED', time: 'No rebuilds' },
  { from: 'SOP', to: 'Video', title: ['Standard Operating ', 'Procedures'], body: 'A 30-page procedure becomes a chaptered, scenario-based training module with a knowledge check per step — and a record of who passed.', industry: 'PHARMA · MED DEVICE', time: '2–3 hr' },
  { from: 'Course', to: 'Engagement', title: ['College courses → ', 'proof of engagement'], body: 'Turn lecture notes or course material into interactive video with in-video checks. See who watched, how far they got, and how they answered — documented active participation for accreditation and Title IV (RSI), beyond what Canvas or Blackboard can show.', industry: 'HIGHER ED · ONLINE', time: 'RSI-ready' },
  { from: 'Manual', to: 'Training', title: ['Equipment & operations ', 'manuals'], body: 'A dense equipment or operations manual becomes a step-by-step training module — the right procedure shown, not buried on page 40. Perfect for onboarding and refreshers.', industry: 'OPERATIONS', time: '2–3 hr' },
  { from: 'Syllabus', to: 'Exam prep', title: ['Exam & certification ', 'prep'], body: 'Turn a certification blueprint or exam syllabus into short, focused review videos with practice checks — so learners walk in ready and you can prove they prepared.', industry: 'EDUCATION · CERT', time: '2–3 hr' },
  { from: 'Policy', to: 'Compliance', title: ['Policies & ', 'compliance updates'], body: 'HIPAA, GDPR, SOX, Code of Conduct. Role-personalized so a CRA sees different examples than a sales rep — with a record of who completed it.', industry: 'HR · LEGAL', time: '2–3 hr' },
]

// Demo gallery. `src` points at /public/demos/<file>. Drop matching MP4s in there
// and they play inline; until then, the styled placeholder tile shows.
export const demos = [
  { featured: true, variant: 'variant-2', tag: 'SOP TRAINING', title: 'Procedure training module', meta: 'regulated industry · cited to source', src: '/demos/sop-training.mp4', poster: '/demos/sop-training.jpg' },
  { variant: 'variant-1', tag: 'ONLINE COURSE', title: 'Online course module — with in-video checks & participation proof', meta: 'in-video quizzes · RSI-ready · SCORM', src: '/demos/online-course.mp4', poster: '/demos/online-course.jpg' },
  { variant: 'variant-3', tag: 'MANUAL TRAINING', title: 'Equipment / operations manual → training', meta: 'operations & onboarding', src: '/demos/manual-training.mp4', poster: '/demos/manual-training.jpg' },
  { variant: 'variant-4', tag: 'INVESTOR PITCH', title: 'Pitch deck → narrated investor video', meta: 'fundraising', src: '/demos/investor-pitch.mp4', poster: '/demos/investor-pitch.jpg' },
  { variant: 'variant-1', tag: 'SERVICES PITCH', title: 'Service offering → client pitch video', meta: 'life sciences consulting', src: '/demos/services-pitch.mp4', poster: '/demos/services-pitch.jpg' },
]

export const compareRows = [
  { feature: 'Source-linked citations', small: 'Every claim links back to the source material', them: { x: true }, us: 'Always-on' },
  { feature: 'Grounded in your source', small: 'Every claim traceable to a line in your document', them: { text: '“Best effort”' }, us: 'Always' },
  { feature: 'Video-length cap', small: 'For multi-chapter compliance & course modules', them: { text: '1–5 min' }, us: 'Unlimited' },
  { feature: 'SCORM 1.2 / 2004 export', small: 'Native, not bolted-on after generation', them: { x: true }, us: 'Native' },
  { feature: 'Participation & audit trail', small: 'Who watched, who passed, what was covered — for audits & accreditation', them: { x: true }, us: 'Built-in' },
  { feature: 'In-video knowledge checks', small: 'Quizzes graded and recorded inside the video', them: { x: true }, us: 'Per-chapter' },
  { feature: 'Per-clip chat editing', small: 'Chat with one clip to change it; re-render only that clip', them: { text: 'Re-prompt all' }, us: 'Per-clip' },
  { feature: 'Source-doc change detection', small: 'Auto-flag which videos need a re-render', them: { x: true }, us: 'Auto-flag' },
  { feature: 'Role-based personalization', small: 'Different examples per job function', them: { x: true }, us: 'Built-in' },
  { feature: 'Pricing model', small: 'Predictable cost at scale', them: { text: 'Per-second' }, us: 'Flat seats' },
]

// Honest pre-launch framing: these are the real problems we hear from the
// roles we build for — not fabricated customer endorsements. No names.
export const testimonials = [
  { quote: 'When an inspector asks for training records, I need to prove who was trained, on what, and that they understood it — in minutes, not a week of digging.', role: 'Quality & Compliance' },
  { quote: 'For Title IV we have to document regular substantive interaction. A video that just plays isn’t proof — we need participation we can actually defend.', role: 'Online Learning & Accreditation' },
  { quote: 'A policy changes on Friday and suddenly a dozen modules are out of date. Re-shooting them is a six-week project I don’t have budget for.', role: 'Learning & Development' },
]

export const pricing = [
  {
    name: 'Starter', tagline: 'For a single team getting compliant fast.', price: '$0', period: 'first document free',
    cta: 'Convert your first doc',
    featured: false,
    features: ['1 source document, fully rendered', 'Up to 3 chapters + 1 knowledge check', 'SCORM 1.2 export', 'Watermarked preview', 'Email support'],
  },
  {
    name: 'Team', tagline: 'For L&D and compliance teams shipping regularly.', price: 'Custom', period: 'flat per-seat, billed annually',
    cta: 'Talk to sales',
    featured: true,
    features: ['Unlimited documents & video length', 'In-video quizzes + full audit trail', 'SCORM 1.2 / 2004 + xAPI export', 'Voice-driven scene editing', 'Source-doc change detection', 'Brand kit + role-based personalization', 'SOC 2 report on request'],
  },
  {
    name: 'Enterprise', tagline: 'For regulated orgs with security & scale needs.', price: 'Custom', period: 'volume + procurement',
    cta: 'Contact us',
    featured: false,
    features: ['Everything in Team', 'SSO / SAML + SCIM provisioning', 'Private deployment / data residency', 'Dedicated LMS integration support', '21 CFR Part 11 validation pack', 'Named CSM + onboarding', 'MSA, DPA, BAA available'],
  },
]

export const integrations = [
  { name: 'Cornerstone', type: 'SCORM 1.2 / 2004' },
  { name: 'Docebo', type: 'xAPI + SCORM' },
  { name: 'ComplianceWire', type: 'SCORM 1.2' },
  { name: 'SAP SuccessFactors', type: 'SCORM 2004' },
  { name: 'Workday Learning', type: 'SCORM / xAPI' },
  { name: 'Canvas', type: 'LTI + SCORM' },
  { name: 'Blackboard', type: 'LTI + SCORM' },
  { name: 'Moodle', type: 'SCORM / xAPI' },
  { name: 'Learning Locker', type: 'xAPI LRS' },
  { name: 'Litmos', type: 'SCORM' },
  { name: 'Absorb LMS', type: 'SCORM / xAPI' },
  { name: 'Any LMS', type: 'MP4 + SRT / xAPI' },
]

export const security = [
  { title: 'Your docs never train our models', body: 'Source material is processed in an isolated tenant and is never used to train shared models. Delete it and it’s gone.' },
  { title: 'SOC 2 Type II', body: 'Independently audited controls for security, availability, and confidentiality. Report available under NDA.' },
  { title: '21 CFR Part 11 ready', body: 'Electronic records and signatures, audit trails, and access controls built for FDA-regulated workflows.' },
  { title: 'Encryption everywhere', body: 'TLS 1.2+ in transit, AES-256 at rest. Role-based access control and SSO/SAML on Enterprise.' },
]

export const faqs = [
  { q: 'How is this different from a generic AI avatar video tool?', a: 'Generic tools are built for marketing clips — short, plausible, unverifiable. LearnForge is built for the audit: every line is cited to your source document, videos can run as long as the material requires, in-video quizzes are graded and recorded, and you get a participation audit trail you can hand to an inspector or accreditor.' },
  { q: 'What can I upload?', a: 'PDF, DOCX, HTML, Markdown, or a URL. You can bundle multiple documents — for example, link a guidance document to the SOPs it governs — and we auto-detect chapter structure.' },
  { q: 'How do you prevent hallucinations?', a: 'We only say what we can cite. Every sentence in the generated script is tagged to a specific source paragraph, and each claim carries a confidence score. If a statement can’t be grounded in your document, it doesn’t make it into the video.' },
  { q: 'Which LMS platforms do you support?', a: 'Export native SCORM 1.2 / 2004, xAPI (Tin Can), or MP4 + captions. That covers Cornerstone, Docebo, ComplianceWire, SAP SuccessFactors, Workday, Canvas, Blackboard, Moodle, and essentially any standards-compliant LMS or LRS.' },
  { q: 'What happens when my source document changes?', a: 'We fingerprint every source document. When one changes, we automatically flag exactly which videos and clips are affected so you can re-render only what’s needed — and the change is logged in the audit trail.' },
  { q: 'How long does it take?', a: 'A 30-page PDF converts to a draft video in about 30 minutes. Then you review, verify against the source, and tweak — most teams have a fully audit-ready module in 2–3 hours. Per-clip edits re-render in seconds.' },
  { q: 'Is my data secure?', a: 'Yes. SOC 2 Type II controls, encryption in transit and at rest, and your documents are never used to train shared models. Enterprise adds SSO/SAML, data residency options, and a 21 CFR Part 11 validation pack.' },
  { q: 'Can the same module be personalized by role?', a: 'Yes. A CRA, a line operator, and a sales rep can each see role-relevant examples drawn from the same source — without you building three separate courses.' },
  { q: 'Can I see who actually engaged with the content?', a: 'Yes. For universities and training teams, we record who watched, how far they got, and how they answered the in-video checks — the active-participation evidence accreditors and Title IV (RSI) reviews look for, which a video that simply plays in Canvas or Blackboard can’t give you.' },
]

export const personas = [
  {
    role: '/ Subject matter expert', title: ['The SME who ', 'knows the work'],
    body: 'Upload your document or course material. Review the generated module. Approve clip by clip. The platform handles everything visual.',
    list: ['No video skills required', 'Review and approve in plain English', 'Your name on the sign-off log'],
    icon: 'edit',
  },
  {
    role: '/ L&D / Training lead', title: ['The L&D lead under ', 'budget pressure'],
    body: 'Replace a backlog of stale courseware with always-current modules. Plug into your LMS. Track completion. Ship in days.',
    list: ['SCORM into any LMS', 'One brand kit, all modules', 'Auto-flag when source docs change'],
    icon: 'book',
  },
  {
    role: '/ Compliance & academic leaders', title: ['The person who has to ', 'prove it'],
    body: 'Whether it’s an auditor or an accreditor asking, you can show who participated, who passed, and that every required point was covered.',
    list: ['Participation & completion audit trail', 'Cited to source, always', 'RSI / Title IV & 21 CFR Part 11 ready'],
    icon: 'shield',
  },
]

export const features = [
  { icon: 'cite', title: 'Grounded in your source', body: 'Every claim is tied to your document and cited to its paragraph. We rebuild workflows and processes as clean animated diagrams — and when a figure is too complex to redraw faithfully, we show the original from your PDF instead of inventing one.' },
  { icon: 'role', title: 'Role-based versions', body: 'One document, many audiences. The same SOP becomes a different module for a line operator, a QA reviewer, and a manager — each with role-relevant scenarios and examples, all traced to the same source. No rebuilding three courses by hand.' },
  { icon: 'motion', title: 'Animated explanations', body: 'Procedures and processes come alive step-by-step as animated diagrams — not static slides. Knowledge that moves, so it sticks.' },
  { icon: 'quiz', title: 'In-video knowledge checks', body: 'Graded quizzes embedded inside the video, recorded against each learner — the proof of comprehension auditors and accreditors ask for.' },
  { icon: 'mic', title: 'Chat to edit any clip', body: 'Don’t like a clip? Just chat with it — tell the agent what to change and it re-renders only that clip, not the whole video. Seconds, not weeks.' },
  { icon: 'shield', title: 'Engagement & audit trail', body: 'See who watched, how far they got, how they answered the checks, and who signed off — the proof of active participation an FDA inspector or a university accreditor asks for, exportable in minutes.' },
  { icon: 'scorm', title: 'Native SCORM, xAPI & MP4', body: 'Export native SCORM 1.2 / 2004, xAPI (Tin Can), or MP4 + captions — not bolted on after the fact. Drops into any LMS.' },
  { icon: 'sync', title: 'Source-change detection', body: 'When a policy or SOP changes, we auto-flag exactly which videos and clips need a re-render — so training is never silently out of date.' },
]
