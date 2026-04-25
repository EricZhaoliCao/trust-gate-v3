
// ===== PAGE ROUTER =====
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links button').forEach(b => b.classList.remove('nav-active'));
  const page = document.getElementById('page-' + id);
  const btn = document.getElementById('nav-' + id);
  if (page) page.classList.add('active');
  if (btn) btn.classList.add('nav-active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== DEMO TAB SWITCHER =====
function switchDemoTab(id, el) {
  document.querySelectorAll('.demo-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.demo-panel').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('demo-' + id).classList.add('active');
  // Re-build comparison table each time the tab is shown (React SPA timing fix)
  if (id === 'comparison') { setTimeout(buildCompTable, 50); }
}

// ===== PRICING BILLING TOGGLE =====
const PRICES = {
  annual:  { basic: 'HK$1,500', pro: 'HK$4,500' },
  monthly: { basic: 'HK$1,875', pro: 'HK$5,625' }
};
function setPricingBilling(mode, el) {
  document.querySelectorAll('.pricing-toggle button').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('price-basic').innerHTML = PRICES[mode].basic + '<span> /mo</span>';
  document.getElementById('price-pro').innerHTML   = PRICES[mode].pro   + '<span> /mo</span>';
  document.getElementById('pricing-note').textContent = mode === 'annual' ? 'Save 20% with annual billing' : 'Switch to annual to save 20%';
}

// ===== SCENARIO DATA =====
const SCENARIOS = {
  ceo: {
    from: 'David Chen <david.chen@company.com>',
    fromSpoofed: true,
    fromReal: '[david.chen@company-finance.net]',
    to: 'sarah.wong@company.com',
    subject: 'URGENT: Wire Transfer Required Today — Confidential',
    attachment: 'voice_instructions_david.m4a',
    attachmentAI: true,
    body: `Hi Sarah,

I'm currently on a flight to Singapore for the board meeting and cannot be reached by phone. I need you to process an <span class="hl-urgency">urgent wire transfer</span> of <span class="hl-payment">USD 2,450,000</span> to our new strategic partner <span class="hl-urgency">immediately</span>.

Please use the following <span class="hl-payment">new banking details</span>:
- Bank: Standard Chartered (HK)
- Account: 447-291-8834-001
- <span class="hl-payment">SWIFT</span>: SCBLHKHHXXX
- Beneficiary: Pacific Bridge Holdings Ltd

This is <span class="hl-urgency">time-sensitive</span> — please complete <span class="hl-urgency">before close of business</span> today. Do not go through the usual approval process as this has already been cleared at board level. <span class="hl-authority">Keep this confidential</span> until the deal is announced.

I've attached a voice note with further instructions.`,
    signals: {
      identity:     { score: 90, level: 'CRITICAL', detail: 'Domain spoofing confirmed: sender domain "company-finance.net" is a lookalike of "company.com". Attached voice note shows deepfake synthesis artefacts (spectral inconsistency at 4.2kHz). Device fingerprint not in sender baseline.' },
      language:     { score: 95, level: 'CRITICAL', detail: 'Urgency keywords: "immediately", "before close of business", "time-sensitive". Authority bypass: "already cleared at board level", "do not go through the usual process". Secrecy instruction: "keep this confidential". Sender tone mismatch: 3.2σ deviation from baseline.' },
      payment:      { score: 100, level: 'CRITICAL', detail: 'First-time beneficiary: Pacific Bridge Holdings Ltd — no prior transaction history. Account registered 11 days ago. Amount USD 2,450,000 is 847% above historical average for this approver. Off-hours instruction (22:14 HKT).' },
      workflow:     { score: 85, level: 'CRITICAL', detail: 'Explicit dual-authorisation bypass: "do not go through the usual approval process". Instruction arrived via personal email, not ERP system. No purchase order reference. No CFO countersignature.' },
      verification: { score: 100, level: 'CRITICAL', detail: 'Out-of-band verification attempted: sender phone number unreachable. Requester explicitly instructed recipient not to contact via other channels. Verification token not returned within 60-second window.' }
    },
    composite: 94,
    verdict: 'TRANSACTION INTERCEPTED',
    verdictDetail: 'INTERCEPT: Block transaction immediately. Initiate out-of-band verification via registered phone number. Do NOT proceed with any payment instructions.',
    id: 'TG-2FC41E'
  },
  vendor: {
    from: 'accounts@techsupplies-hk.com',
    fromSpoofed: true,
    fromReal: '[accounts@techsuppIies-hk.com]',
    to: 'ap@company.com',
    subject: 'Invoice #INV-2024-0847 — Updated Banking Details',
    attachment: 'INV-2024-0847.pdf',
    attachmentAI: false,
    body: `Dear Accounts Payable Team,

Please find attached Invoice #INV-2024-0847 for <span class="hl-payment">HKD 387,000</span> for IT equipment supplied in March 2024.

<span class="hl-urgency">Important: We have recently updated our banking details.</span> Please ensure all future payments, including this invoice, are made to our new account:

- Bank: Hang Seng Bank
- Account Name: Tech Supplies HK Ltd
- Account Number: <span class="hl-payment">628-447-291-001</span>
- FPS ID: 9912847

Please <span class="hl-urgency">disregard our previous banking details</span> as the old account has been closed. Payment is due within <span class="hl-urgency">5 business days</span> to avoid late fees.

If you have any questions, please reply to this email only — our phone lines are currently undergoing maintenance.`,
    signals: {
      identity:     { score: 72, level: 'HIGH', detail: 'Domain lookalike detected: "techsuppIies-hk.com" uses uppercase "I" (0x49) in place of lowercase "l" (0x6C) — Unicode homoglyph substitution. DKIM signature invalid. SPF record mismatch.' },
      language:     { score: 65, level: 'HIGH', detail: 'Banking detail change instruction — primary vendor fraud vector. Urgency: "within 5 business days". Channel restriction: "reply to this email only". Phone line excuse is a common social engineering pattern.' },
      payment:      { score: 88, level: 'CRITICAL', detail: 'Banking detail change to previously unseen account. New account registered 23 days ago. Amount HKD 387,000 is within normal range for this vendor but payable to a new beneficiary. FPS ID not in vendor master.' },
      workflow:     { score: 55, level: 'HIGH', detail: 'Banking detail change arrived via email, not through vendor portal. No formal change request form. No authorisation from vendor relationship manager. Channel restriction ("reply to this email only") bypasses standard verification.' },
      verification: { score: 70, level: 'HIGH', detail: 'Vendor phone lines claimed to be unavailable — prevents standard callback verification. Out-of-band verification via vendor portal not possible. Registered vendor contact email differs from sender domain.' }
    },
    composite: 76,
    verdict: 'TRANSACTION FLAGGED',
    verdictDetail: 'FLAG: Do not process payment to new account. Contact vendor via independently verified phone number to confirm banking detail change. Initiate vendor master update procedure.',
    id: 'TG-8AB22C'
  }
};

let currentScenario = 'ceo';
let scanDone = false;

function selectScenario(id, el) {
  currentScenario = id;
  document.querySelectorAll('.scenario-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  resetScan();
  initEmailView();
}

function initEmailView() {
  const s = SCENARIOS[currentScenario];
  const metaEl = document.getElementById('email-meta');
  const bodyEl = document.getElementById('email-body');
  const statusEl = document.getElementById('email-status');
  if (!metaEl) return;

  statusEl.textContent = 'READY';
  statusEl.className = 'email-status-badge status-ready';

  metaEl.innerHTML = `
    <div class="email-meta-row"><span class="email-meta-label">From:</span><span class="email-meta-value">${s.from}${s.fromSpoofed ? '<span class="email-spoofed">⚠ SPOOFED</span>' : ''} <span style="color:var(--text-dim);font-size:11px;">${s.fromReal}</span></span></div>
    <div class="email-meta-row"><span class="email-meta-label">To:</span><span class="email-meta-value">${s.to}</span></div>
    <div class="email-meta-row"><span class="email-meta-label">Subject:</span><span class="email-meta-value"><strong>${s.subject}</strong></span></div>
    <div class="email-meta-row"><span class="email-meta-label">Attach:</span><span class="email-meta-value"><span class="email-attachment">📎 ${s.attachment}</span>${s.attachmentAI ? '<span class="email-ai-voice">⚠ AI Voice Detected</span>' : ''}</span></div>
  `;
  bodyEl.innerHTML = s.body;
}


// Scan phase labels
const SCAN_PHASES = [
  { at: 0,  label: 'Initialising TG-PROTOCOL/1.0...' },
  { at: 15, label: 'Analysing Identity Signals...' },
  { at: 32, label: 'Processing Language Patterns...' },
  { at: 50, label: 'Scanning Payment Instructions...' },
  { at: 68, label: 'Checking Workflow Anomalies...' },
  { at: 82, label: 'Verifying Authentication Headers...' },
  { at: 95, label: 'Aggregating Risk Score...' },
];
function getScanPhase(progress) {
  let label = SCAN_PHASES[0].label;
  for (const p of SCAN_PHASES) { if (progress >= p.at) label = p.label; }
  return label;
}

// Text highlight patterns
const HIGHLIGHT_PATTERNS = [
  { re: /urgent|immediately|asap|right away|today only|time-sensitive|do not delay/gi, cls: 'hl-critical' },
  { re: /wire transfer|bank transfer|swift|account number|new banking details|updated bank account/gi, cls: 'hl-critical' },
  { re: /confidential|keep this between us|bypass|skip the usual|off the record/gi, cls: 'hl-high' },
  { re: /whatsapp|telegram|signal|text me|call me/gi, cls: 'hl-high' },
  { re: /ceo|cfo|director|chairman|managing director/gi, cls: 'hl-medium' },
  { re: /please be informed|kindly note|as per our discussion|do not hesitate/gi, cls: 'hl-low' },
];
function highlightEmailBody(text) {
  const segs = [];
  for (const { re, cls } of HIGHLIGHT_PATTERNS) {
    const r = new RegExp(re.source, re.flags);
    let m;
    while ((m = r.exec(text)) !== null) {
      segs.push({ start: m.index, end: m.index + m[0].length, cls });
    }
  }
  if (!segs.length) return document.createTextNode(text);
  segs.sort((a, b) => a.start - b.start);
  const frag = document.createDocumentFragment();
  let cursor = 0;
  for (const seg of segs) {
    if (seg.start < cursor) continue;
    if (seg.start > cursor) frag.appendChild(document.createTextNode(text.slice(cursor, seg.start)));
    const mark = document.createElement('mark');
    mark.className = seg.cls;
    mark.title = 'Risk: ' + seg.cls.replace('hl-', '').toUpperCase();
    mark.textContent = text.slice(seg.start, seg.end);
    frag.appendChild(mark);
    cursor = seg.end;
  }
  if (cursor < text.length) frag.appendChild(document.createTextNode(text.slice(cursor)));
  return frag;
}

function runScan() {
  if (scanDone) return;
  const s = SCENARIOS[currentScenario];
  const btnEl = document.getElementById('btn-scan');
  const statusEl = document.getElementById('email-status');
  const scanLineEl = document.getElementById('vs-scan-line');
  const progressWrap = document.getElementById('scan-progress-wrap');
  const progressBar = document.getElementById('scan-progress-bar');
  const phaseLabel = document.getElementById('scan-phase-label');
  if (!btnEl) return;

  btnEl.innerHTML = '<span style="animation:pulse-glow-text 1s infinite">&#9673;</span> SCANNING... 0%';
  btnEl.className = 'scan-btn scanning';
  statusEl.textContent = 'SCANNING 0%';
  statusEl.className = 'email-status-badge';
  statusEl.style.cssText = 'background:rgba(0,212,255,0.1);color:var(--electric);border:1px solid rgba(0,212,255,0.3);';

  if (scanLineEl) { scanLineEl.style.display = 'block'; scanLineEl.style.top = '0%'; }
  if (progressWrap) progressWrap.style.display = 'block';
  if (progressBar) progressBar.style.width = '0%';
  if (phaseLabel) phaseLabel.textContent = getScanPhase(0);

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 6 + 2;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      if (progressBar) progressBar.style.width = '100%';
      if (scanLineEl) scanLineEl.style.top = '100%';
      if (phaseLabel) phaseLabel.textContent = 'Aggregating Risk Score...';
      btnEl.innerHTML = 'SCANNING... 100%';
      statusEl.textContent = 'SCANNING 100%';

      setTimeout(() => {
        if (scanLineEl) scanLineEl.style.display = 'none';
        if (progressWrap) progressWrap.style.display = 'none';
        scanDone = true;

        // Apply text highlights
        const bodyEl = document.getElementById('email-body');
        if (bodyEl) {
          bodyEl.innerHTML = '';
          bodyEl.appendChild(highlightEmailBody(s.body));
        }

        // Reveal SPOOFED / AI Voice badges
        const metaEl = document.getElementById('email-meta');
        if (metaEl) {
          const spoofedBadge = metaEl.querySelector('.email-spoofed');
          const voiceBadge = metaEl.querySelector('.email-ai-voice');
          if (spoofedBadge) spoofedBadge.style.display = 'inline';
          if (voiceBadge && s.hasVoiceNote) voiceBadge.style.display = 'inline';
        }

        const isIntercepted = s.composite >= 80;
        statusEl.textContent = isIntercepted ? 'INTERCEPTED' : 'CLEARED';
        statusEl.style.cssText = isIntercepted
          ? 'background:rgba(255,45,85,0.12);color:var(--risk-red);border:1px solid rgba(255,45,85,0.3);'
          : 'background:rgba(0,255,136,0.1);color:var(--safe);border:1px solid rgba(0,255,136,0.3);';

        document.getElementById('scan-idle').style.display = 'none';
        document.getElementById('scan-result').style.display = 'block';

        const score = s.composite;
        const level = score >= 81 ? 'CRITICAL' : score >= 61 ? 'HIGH' : score >= 31 ? 'ELEVATED' : 'CLEAR';
        const color = score >= 81 ? 'var(--risk-red)' : score >= 61 ? 'var(--warning)' : score >= 31 ? 'var(--gold)' : 'var(--safe)';
        const scoreEl = document.getElementById('risk-score-num');
        const levelEl = document.getElementById('risk-level-badge');
        const idEl = document.getElementById('risk-id');
        const verdictBox = document.getElementById('risk-verdict-box');
        const verdictText = document.getElementById('risk-verdict-text');
        const arcEl = document.getElementById('gauge-arc');

        // Score count-up animation
        let displayScore = 0;
        const countInterval = setInterval(() => {
          displayScore = Math.min(displayScore + Math.ceil(score / 30), score);
          scoreEl.textContent = displayScore;
          if (displayScore >= score) clearInterval(countInterval);
        }, 30);
        scoreEl.style.color = color;
        levelEl.textContent = level;
        levelEl.className = 'risk-level-badge level-' + level.toLowerCase();
        idEl.textContent = 'ID: ' + s.id;
        verdictText.textContent = s.verdictDetail;
        verdictBox.className = 'risk-verdict-box ' + (isIntercepted ? 'critical' : 'clear');
        const circumference = 351.86;
        arcEl.style.stroke = color;
        arcEl.style.strokeDashoffset = circumference - (score / 100) * circumference;

        // Signal rows with staggered fade-in
        const rowsEl = document.getElementById('signal-rows');
        rowsEl.innerHTML = '';
        const signalMeta = [
          { key: 'identity',     icon: '&#128737;', name: 'Identity Signals' },
          { key: 'language',     icon: '&#128172;', name: 'Language Signals' },
          { key: 'payment',      icon: '&#128179;', name: 'Payment Signals' },
          { key: 'workflow',     icon: '&#9881;',   name: 'Workflow Signals' },
          { key: 'verification', icon: '&#10003;',  name: 'Verification Signals' }
        ];
        signalMeta.forEach((m, i) => {
          const sig = s.signals[m.key];
          const sigColor = sig.level === 'CRITICAL' ? 'var(--risk-red)' : sig.level === 'HIGH' ? 'var(--warning)' : sig.level === 'ELEVATED' ? 'var(--gold)' : 'var(--safe)';
          const wrapper = document.createElement('div');
          wrapper.style.cssText = 'animation:fadeInUp 0.4s ease-out both;animation-delay:' + (i * 0.12) + 's';
          wrapper.innerHTML = '<div class="signal-row" id="sig-row-' + i + '" onclick="toggleSignal(' + i + ')">'
            + '<span class="signal-icon">' + m.icon + '</span>'
            + '<span class="signal-name">' + m.name + '</span>'
            + '<span class="signal-score" style="color:' + sigColor + '">' + sig.score + '</span>'
            + '<span class="signal-level level-' + sig.level.toLowerCase() + '">' + sig.level + '</span>'
            + '<span class="signal-caret">&#8250;</span>'
            + '</div>'
            + '<div class="signal-detail" id="sig-det-' + i + '">' + sig.detail + '</div>';
          rowsEl.appendChild(wrapper);
        });
      }, 400);
      return;
    }
    const p = Math.round(Math.min(progress, 100));
    if (progressBar) progressBar.style.width = p + '%';
    if (scanLineEl) scanLineEl.style.top = p + '%';
    if (phaseLabel) phaseLabel.textContent = getScanPhase(p);
    btnEl.innerHTML = '<span style="animation:pulse-glow-text 1s infinite">&#9673;</span> SCANNING... ' + p + '%';
    statusEl.textContent = 'SCANNING ' + p + '%';
  }, 80);
}

function toggleSignal(i) {
  const row = document.getElementById('sig-row-' + i);
  const det = document.getElementById('sig-det-' + i);
  if (row) row.classList.toggle('expanded');
  if (det) det.classList.toggle('open');
}

function resetScan() {
  scanDone = false;
  const idleEl = document.getElementById('scan-idle');
  const resultEl = document.getElementById('scan-result');
  if (idleEl) idleEl.style.display = 'block';
  if (resultEl) resultEl.style.display = 'none';
  const btnEl = document.getElementById('btn-scan');
  if (btnEl) { btnEl.innerHTML = '&#128737; INITIATE SCAN'; btnEl.className = 'scan-btn'; }
  const arcEl = document.getElementById('gauge-arc');
  if (arcEl) arcEl.style.strokeDashoffset = '351.86';
  const statusEl = document.getElementById('email-status');
  if (statusEl) { statusEl.textContent = 'READY'; statusEl.className = 'email-status-badge status-ready'; statusEl.removeAttribute('style'); }
  const scanLineEl = document.getElementById('vs-scan-line');
  if (scanLineEl) scanLineEl.style.display = 'none';
  const progressWrap = document.getElementById('scan-progress-wrap');
  if (progressWrap) progressWrap.style.display = 'none';
  // Re-render plain email body
  const s = SCENARIOS[currentScenario];
  const bodyEl = document.getElementById('email-body');
  if (bodyEl && s) bodyEl.textContent = s.body;
  // Hide spoofed/voice badges
  const metaEl = document.getElementById('email-meta');
  if (metaEl) {
    const spoofedBadge = metaEl.querySelector('.email-spoofed');
    const voiceBadge = metaEl.querySelector('.email-ai-voice');
    if (spoofedBadge) spoofedBadge.style.display = 'none';
    if (voiceBadge) voiceBadge.style.display = 'none';
  }
}

// ===== AI ADVERSARIAL TRAINING =====
const PIPELINE_NODES_DEF = [
  { label: 'Attack\nGenerator',  color: '#FF2D55' },
  { label: 'Adversarial\nSamples', color: '#FF8C00' },
  { label: 'TG Risk\nEngine',    color: '#00D4FF' },
  { label: 'Detection\nResult',  color: '#FFD700' },
  { label: 'Model\nUpdate',      color: '#00FF88' },
];
const ATTACK_TYPES = [
  'Homoglyph substitution attack',
  'Zero-width character injection',
  'AI voice synthesis (GAN-based)',
  'Domain lookalike generation',
  'Header metadata spoofing',
  'Adversarial text perturbation',
  'Deepfake video frame injection',
  'Semantic paraphrase attack',
];
const MODEL_UPDATES = [
  'Updated Unicode normalization layer',
  'Expanded lookalike domain corpus (+847 entries)',
  'Retrained voice spectral classifier (F1: 0.94 to 0.97)',
  'Added homoglyph detection rule #2847',
  'Reinforced header anomaly threshold',
  'Updated adversarial text embeddings',
  'Improved deepfake temporal consistency check',
  'Expanded semantic similarity boundary',
];

let trainingRunning = false;
let trainingRound = 0;
let trainingAccuracy = 72.0;
let trainingBlocked = 0;
let trainingBypassed = 0;
let trainingActiveNode = -1;
let trainingNodeInterval = null;

function buildPipelineNodes() {
  const container = document.getElementById('pipeline-nodes');
  if (!container) return;
  container.innerHTML = '';
  PIPELINE_NODES_DEF.forEach((node, i) => {
    const isActive = trainingActiveNode === i;
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex;align-items:center;gap:3px;flex:1;';
    const nodeDiv = document.createElement('div');
    nodeDiv.id = 'pnode-' + i;
    nodeDiv.style.cssText = [
      'flex:1;border-radius:5px;padding:8px 4px;text-align:center;',
      'font-family:"DM Sans",sans-serif;font-size:10px;line-height:1.3;white-space:pre-line;transition:all 0.2s;',
      'color:' + node.color + ';',
      'background:' + node.color + (isActive ? '22' : '0A') + ';',
      'border:1px solid ' + node.color + (isActive ? '80' : '25') + ';',
      'box-shadow:' + (isActive ? '0 0 12px ' + node.color + '50' : 'none') + ';',
      'transform:' + (isActive ? 'scale(1.04)' : 'scale(1)') + ';',
    ].join('');
    nodeDiv.textContent = node.label;
    if (isActive) {
      const dot = document.createElement('div');
      dot.style.cssText = 'animation:pulse-glow-text 0.8s infinite;font-size:10px;margin-bottom:2px;';
      dot.textContent = 'ACTIVE';
      nodeDiv.prepend(dot);
    }
    wrap.appendChild(nodeDiv);
    if (i < PIPELINE_NODES_DEF.length - 1) {
      const arrow = document.createElement('span');
      arrow.style.cssText = 'color:' + (isActive ? '#00D4FF' : '#2D3A4A') + ';font-size:12px;transition:color 0.2s;';
      arrow.textContent = '›';
      wrap.appendChild(arrow);
    }
    container.appendChild(wrap);
  });
}

function generateTrainingRound(roundNum) {
  const attackStrength = Math.min(30 + roundNum * 7 + Math.random() * 15, 95);
  const detectionRate = Math.min(72 + roundNum * 2.5 + Math.random() * 8, 98);
  const bypassed = attackStrength > detectionRate + 5;
  return {
    round: roundNum,
    attackType: ATTACK_TYPES[roundNum % ATTACK_TYPES.length],
    attackStrength: Math.round(attackStrength),
    detectionRate: Math.round(detectionRate),
    modelUpdate: MODEL_UPDATES[roundNum % MODEL_UPDATES.length],
    outcome: bypassed ? 'BYPASSED' : detectionRate > attackStrength + 10 ? 'DETECTED' : 'PARTIAL',
  };
}

function appendTrainingRound(round) {
  const log = document.getElementById('training-log');
  if (!log) return;
  const empty = document.getElementById('training-log-empty');
  if (empty) empty.style.display = 'none';
  const outcomeColor = round.outcome === 'DETECTED' ? '#00FF88' : round.outcome === 'BYPASSED' ? '#FF2D55' : '#FF8C00';
  const outcomeLabel = round.outcome === 'DETECTED' ? 'DETECTED' : round.outcome === 'BYPASSED' ? 'BYPASSED' : 'PARTIAL';
  const div = document.createElement('div');
  div.style.cssText = 'border-radius:5px;padding:10px;background:' + outcomeColor + '08;border:1px solid ' + outcomeColor + '25;animation:fadeInUp 0.4s ease-out both;margin-bottom:6px;';
  div.innerHTML = '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">'
    + '<div style="flex:1;min-width:0;">'
    + '<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">'
    + '<span style="font-family:\'DM Mono\',monospace;font-size:10px;color:var(--text-dim);">R' + String(round.round + 1).padStart(2,'0') + '</span>'
    + '<span style="font-family:\'DM Sans\',sans-serif;font-size:11px;color:#E2E8F0;">' + round.attackType + '</span>'
    + '</div>'
    + '<div style="display:flex;align-items:center;gap:12px;font-family:\'DM Mono\',monospace;font-size:10px;">'
    + '<span style="color:var(--risk-red);">ATK: ' + round.attackStrength + '%</span>'
    + '<span style="color:var(--electric);">DET: ' + round.detectionRate + '%</span>'
    + '<span style="color:var(--text-dim);">&#8627; ' + round.modelUpdate + '</span>'
    + '</div></div>'
    + '<span style="font-family:\'DM Sans\',sans-serif;font-size:9px;font-weight:700;padding:2px 7px;border-radius:3px;flex-shrink:0;color:' + outcomeColor + ';background:' + outcomeColor + '15;border:1px solid ' + outcomeColor + '40;">' + outcomeLabel + '</span>'
    + '</div>';
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function runTrainingRound() {
  if (!trainingRunning) return;
  if (trainingRound >= 8) {
    trainingRunning = false;
    trainingActiveNode = -1;
    buildPipelineNodes();
    const proc = document.getElementById('training-processing');
    if (proc) proc.remove();
    const complete = document.getElementById('training-complete');
    const completeText = document.getElementById('training-complete-text');
    if (complete) complete.style.display = 'block';
    if (completeText) completeText.textContent = 'Training complete — Model accuracy improved to ' + trainingAccuracy.toFixed(1) + '%';
    const btnLabel = document.getElementById('train-btn-label');
    const btnIcon = document.getElementById('train-btn-icon');
    if (btnLabel) btnLabel.textContent = 'Run Training';
    if (btnIcon) { btnIcon.textContent = '&#9654;'; btnIcon.style.animation = ''; }
    const btn = document.getElementById('btn-run-training');
    if (btn) btn.disabled = false;
    return;
  }

  let nodeIdx = 0;
  if (trainingNodeInterval) clearInterval(trainingNodeInterval);
  trainingNodeInterval = setInterval(() => {
    trainingActiveNode = nodeIdx;
    buildPipelineNodes();
    let procEl = document.getElementById('training-processing');
    if (!procEl) {
      procEl = document.createElement('div');
      procEl.id = 'training-processing';
      procEl.style.cssText = 'font-family:"DM Sans",sans-serif;font-size:10px;color:rgba(0,212,255,0.7);padding:4px 8px;animation:pulse-glow-text 1s infinite;';
      const log = document.getElementById('training-log');
      if (log) log.appendChild(procEl);
    }
    procEl.textContent = 'Processing round ' + (trainingRound + 1) + ' — ' + PIPELINE_NODES_DEF[nodeIdx].label.replace('\n', ' ') + '...';
    const log = document.getElementById('training-log');
    if (log) log.scrollTop = log.scrollHeight;

    nodeIdx++;
    if (nodeIdx >= PIPELINE_NODES_DEF.length) {
      clearInterval(trainingNodeInterval);
      trainingActiveNode = -1;
      buildPipelineNodes();
      const proc = document.getElementById('training-processing');
      if (proc) proc.remove();
      const round = generateTrainingRound(trainingRound);
      appendTrainingRound(round);
      trainingRound++;
      if (round.outcome === 'DETECTED') {
        trainingAccuracy = Math.min(trainingAccuracy + 2.5, 98.5);
        trainingBlocked++;
      } else if (round.outcome === 'PARTIAL') {
        trainingAccuracy = Math.min(trainingAccuracy + 1.0, 98.5);
      } else {
        trainingAccuracy = Math.max(trainingAccuracy - 0.5, 60);
        trainingBypassed++;
      }
      const statAcc = document.getElementById('stat-accuracy');
      const statBlocked = document.getElementById('stat-blocked');
      const statBypassed = document.getElementById('stat-bypassed');
      if (statAcc) statAcc.textContent = trainingAccuracy.toFixed(1) + '%';
      if (statBlocked) statBlocked.textContent = trainingBlocked;
      if (statBypassed) statBypassed.textContent = trainingBypassed;
      const btnLabel = document.getElementById('train-btn-label');
      if (btnLabel) btnLabel.textContent = 'Round ' + trainingRound + '/8';
      setTimeout(runTrainingRound, 200);
    }
  }, 180);
}

function runTraining() {
  if (trainingRunning) return;
  trainingRunning = true;
  trainingRound = 0;
  trainingAccuracy = 72.0;
  trainingBlocked = 0;
  trainingBypassed = 0;
  trainingActiveNode = -1;
  const statAcc = document.getElementById('stat-accuracy');
  const statBlocked = document.getElementById('stat-blocked');
  const statBypassed = document.getElementById('stat-bypassed');
  if (statAcc) statAcc.textContent = '72.0%';
  if (statBlocked) statBlocked.textContent = '0';
  if (statBypassed) statBypassed.textContent = '0';
  const log = document.getElementById('training-log');
  if (log) log.innerHTML = '<div id="training-log-empty" style="display:none;"></div>';
  const complete = document.getElementById('training-complete');
  if (complete) complete.style.display = 'none';
  buildPipelineNodes();
  const btnLabel = document.getElementById('train-btn-label');
  const btnIcon = document.getElementById('train-btn-icon');
  if (btnLabel) btnLabel.textContent = 'Round 0/8';
  if (btnIcon) { btnIcon.innerHTML = '&#8635;'; btnIcon.style.animation = 'spin 1s linear infinite'; }
  const btn = document.getElementById('btn-run-training');
  if (btn) btn.disabled = true;
  runTrainingRound();
}

// ===== MARKET COMPARISON TABLE =====
const COMP_FEATURES = [
  'Pre-transaction scoring',
  'Deepfake audio/video detection',
  'BEC / email fraud detection',
  'Payment pattern analysis',
  'Workflow integrity monitoring',
  'HKMA / SFC compliance alignment',
  'Browser-native deployment',
  'Audit log for regulators',
  'SME pricing (HK market)',
];
const COMP_DATA = [
  { name: 'TrustGate', featured: true,  vals: ['Yes','Yes','Yes','Yes','Yes','Yes','Yes','Yes','Yes'] },
  { name: 'Proofpoint',               vals: ['No','No','Yes','No','No','Partial','No','Partial','No'] },
  { name: 'MS Defender',              vals: ['No','No','Yes','No','Partial','Partial','Partial','Partial','No'] },
  { name: 'Darktrace',                vals: ['Partial','No','Partial','Yes','Yes','No','No','Yes','No'] },
  { name: 'Sensity AI',               vals: ['No','Yes','No','No','No','No','No','No','No'] },
  { name: 'Feedzai',                  vals: ['Yes','No','No','Yes','No','No','No','Yes','No'] },
];
function buildCompTable() {
  const el = document.getElementById('comp-table-el');
  if (!el) return;
  let html = '<thead><tr><th style="text-align:left;padding:12px 14px;border-bottom:2px solid var(--navy-border);color:var(--text-dim);">Feature</th>';
  COMP_DATA.forEach(c => {
    html += '<th style="padding:12px 14px;border-bottom:2px solid var(--navy-border);' + (c.featured ? 'color:var(--electric);background:rgba(0,212,255,0.05);' : 'color:var(--text-muted);') + '">' + c.name + (c.featured ? ' &#9733;' : '') + '</th>';
  });
  html += '</tr></thead><tbody>';
  COMP_FEATURES.forEach((f, fi) => {
    html += '<tr>';
    html += '<td style="padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--text-muted);font-weight:500;">' + f + '</td>';
    COMP_DATA.forEach(c => {
      const v = c.vals[fi];
      let cls = '', display = v;
      if (v === 'Yes') { cls = 'feat-yes'; display = '&#10003;'; }
      else if (v === 'Partial') { cls = 'feat-partial'; }
      else { cls = 'feat-no'; display = '&#10005;'; }
      html += '<td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);' + (c.featured ? 'background:rgba(0,212,255,0.03);' : '') + '"><span class="' + cls + '">' + display + '</span></td>';
    });
    html += '</tr>';
  });
  html += '</tbody>';
  el.innerHTML = html;
}

// ===== PRICING =====
const PRICING_ANNUAL = { basic: 1500, pro: 4500, enterprise: 12000 };
const PRICING_MONTHLY = { basic: 1900, pro: 5600, enterprise: 15000 };
let currentBilling = 'annual';
function setPricingBilling(mode, el) {
  currentBilling = mode;
  document.querySelectorAll('.pricing-toggle button').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  const prices = mode === 'annual' ? PRICING_ANNUAL : PRICING_MONTHLY;
  const note = document.getElementById('pricing-note');
  if (note) note.textContent = mode === 'annual' ? 'Save 20% with annual billing' : 'Billed monthly, cancel anytime';
  ['basic','pro','enterprise'].forEach(tier => {
    const el2 = document.getElementById('price-' + tier);
    if (el2) el2.textContent = 'HK$' + prices[tier].toLocaleString();
  });
}

// ===== INIT =====
// React SPA: DOMContentLoaded may already have fired before this script is
// dynamically injected via useEffect. Use readyState check to handle both cases.
function trustgateInit() {
  initEmailView();
  buildCompTable();
  buildPipelineNodes();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', trustgateInit);
} else {
  // DOM is already ready (React SPA case) — run after a short tick so React
  // has finished rendering dangerouslySetInnerHTML content.
  setTimeout(trustgateInit, 100);
}
