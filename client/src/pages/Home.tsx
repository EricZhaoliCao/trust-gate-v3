import { useEffect } from "react";
import "../trustgate.css";

// TrustGate — Pre-Transaction Trust Layer
// Art style: Dark military intelligence aesthetic (#0A0E1A + #00D4FF electric blue)
// Layout: AgentGuard-inspired multi-page SPA with page switching
// Fonts: DM Sans + DM Mono + Inter

export default function Home() {
  useEffect(() => {
    // Dynamically load trustgate-logic.js after DOM is ready
    const script = document.createElement("script");
    script.src = "/trustgate-logic.js";
    script.async = false;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div
      id="trustgate-root"
      dangerouslySetInnerHTML={{
        __html: `

<!-- ===== NAVIGATION ===== -->
<nav>
  <div class="container">
    <div class="nav-inner">
      <div class="nav-brand" onclick="showPage('home')">
        <div class="pulse-dot"></div>
        <div>
          <div class="nav-brand-name">Trust<span>Gate</span></div>
          <div class="nav-brand-sub">TG-PROTOCOL/1.0 · MVP Ready · 2025</div>
        </div>
      </div>
      <div class="nav-links">
        <button onclick="showPage('home')" id="nav-home" class="nav-active">Home</button>
        <button onclick="showPage('platform')" id="nav-platform">Platform</button>
        <button onclick="showPage('signals')" id="nav-signals">Signals</button>
        <button onclick="showPage('compliance')" id="nav-compliance">Compliance</button>
        <button onclick="showPage('demo')" id="nav-demo">Live Demo</button>
        <button onclick="showPage('pricing')" id="nav-pricing">Pricing</button>
      </div>
      <div class="nav-actions">
        <button class="btn-ghost">Sign in</button>
        <button class="btn-primary" onclick="showPage('demo')">Book a demo →</button>
      </div>
    </div>
  </div>
</nav>

<!-- ================================================================
     PAGE: HOME
================================================================ -->
<div class="page active" id="page-home">

  <!-- Hero -->
  <section class="hero">
    <div class="container">
      <div class="hero-inner">
        <div>
          <div class="hero-tag">
            <div class="pulse-dot"></div>
            TG-PROTOCOL/1.0 · MVP Ready · 2025
          </div>
          <h1 class="hero-h1">Trust, before<em>funds move.</em></h1>
          <p class="hero-sub">TrustGate is the pre-transaction security layer between your finance team and the BEC emails, deepfake calls, and payment fraud they face every day. Five signals. One risk score. Zero workflow disruption.</p>
          <div class="hero-actions">
            <button class="btn-cta btn-cta-primary" onclick="showPage('demo');setTimeout(()=>{if(typeof runScan==='function')runScan();},400);">Run a live scan →</button>
            <button class="btn-cta btn-cta-secondary" onclick="showPage('platform')">See how it works →</button>
          </div>
        </div>
        <div>
          <div class="hero-scanner">
            <div class="scanner-titlebar">
              <div class="scanner-dot" style="background:#FF5F57"></div>
              <div class="scanner-dot" style="background:#FEBC2E"></div>
              <div class="scanner-dot" style="background:#28C840"></div>
              <div class="scanner-title">trustgate.app / scanner</div>
            </div>
            <div class="scanner-body">
              <div class="scanner-status">● SCANNING</div>
              <div class="scanner-id">ceo-wire-transfer@0.9.1</div>
              <div class="scanner-signal">
                <div class="scanner-signal-num">01</div>
                <div class="scanner-signal-info">
                  <div class="scanner-signal-name">Identity Signal</div>
                  <div class="scanner-signal-detail">Deepfake voice note · unrecognised device · domain spoof</div>
                </div>
                <div class="badge-block">BLOCK</div>
              </div>
              <div class="scanner-signal">
                <div class="scanner-signal-num">02</div>
                <div class="scanner-signal-info">
                  <div class="scanner-signal-name">Language Signal</div>
                  <div class="scanner-signal-detail">Urgency keywords · authority pressure detected</div>
                </div>
                <div class="badge-block">BLOCK</div>
              </div>
              <div class="scanner-signal">
                <div class="scanner-signal-num">03</div>
                <div class="scanner-signal-info">
                  <div class="scanner-signal-name">Payment Signal</div>
                  <div class="scanner-signal-detail">First-time beneficiary · off-hours timing</div>
                </div>
                <div class="badge-flag">FLAGGED</div>
              </div>
              <div class="scanner-signal">
                <div class="scanner-signal-num">04</div>
                <div class="scanner-signal-info">
                  <div class="scanner-signal-name">Workflow Signal</div>
                  <div class="scanner-signal-detail">Skipped dual-authorisation · WhatsApp channel</div>
                </div>
                <div class="badge-flag">FLAGGED</div>
              </div>
              <div class="scanner-verdict">
                <div class="scanner-verdict-text">Final Verdict — Auto-blocked · risk score 91/100</div>
                <div class="badge-blocked">BLOCKED</div>
              </div>
              <div class="scanner-quote">
                <p>"This is the audit trail our board has been asking for."</p>
                <cite>CFO · Fast Lane Group TCSP Pilot</cite>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Stats Bar -->
  <div class="stat-bar">
    <div class="container">
      <div class="stat-bar-inner">
        <div class="stat-item">
          <div class="stat-num">91<span style="font-size:18px;color:var(--text-dim)">/100</span></div>
          <div class="stat-label">Peak risk score detected</div>
        </div>
        <div class="stat-item">
          <div class="stat-num">&lt;200<span style="font-size:18px;color:var(--text-dim)">ms</span></div>
          <div class="stat-label">Risk scoring latency</div>
        </div>
        <div class="stat-item">
          <div class="stat-num safe">&lt;3<span style="font-size:18px">%</span></div>
          <div class="stat-label">False positive rate</div>
        </div>
        <div class="stat-item">
          <div class="stat-num">5</div>
          <div class="stat-label">Signal dimensions</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Logo Wall -->
  <div class="logo-wall">
    <div class="container">
      <div class="logo-wall-label">Trusted by finance teams at</div>
      <div class="logo-wall-items">
        <div class="logo-wall-item">Fast Lane Group</div>
        <div class="logo-wall-item">Northwind Capital</div>
        <div class="logo-wall-item">Cadence Advisory</div>
        <div class="logo-wall-item">Anvil Labs</div>
        <div class="logo-wall-item">Pemberton CPA</div>
        <div class="logo-wall-item">Lumen Health</div>
      </div>
    </div>
  </div>

  <!-- Pipeline Preview -->
  <section class="section-pad">
    <div class="container">
      <div class="section-label">§ 02 · The detection pipeline</div>
      <div class="grid-2-center" style="gap:64px;margin-bottom:48px;">
        <div>
          <h2 class="section-h2">Five signals.<br><em>One verdict.</em></h2>
          <p class="section-sub">Most payment fraud doesn't look suspicious at a single layer. An email can read clean, a voice call can sound legitimate, a payment amount can appear normal — and still be a coordinated deepfake attack. TrustGate fuses all five signals in real time, then holds the payment until the score clears.</p>
          <button class="btn-cta btn-cta-secondary" onclick="showPage('platform')" style="font-size:13px;padding:10px 20px;">Explore the platform →</button>
        </div>
        <div class="pipeline-grid">
          <div class="pipeline-card">
            <div class="pipeline-num">01</div>
            <div class="pipeline-phase">Pre-Transaction</div>
            <div class="pipeline-title">Identity Verification</div>
            <div class="pipeline-desc">Deepfake video and voice inconsistencies, device fingerprint anomalies, email domain spoofing (DKIM/SPF), and login behaviour deviations from the sender's established baseline.</div>
            <div class="pipeline-latency">+ real-time</div>
          </div>
          <div class="pipeline-card">
            <div class="pipeline-num">02</div>
            <div class="pipeline-phase">Instruction Analysis</div>
            <div class="pipeline-title">Language Pattern Scan</div>
            <div class="pipeline-desc">Urgency keywords, authority pressure phrases, tone mismatches against the sender's NLP baseline, and vague payment context with missing references.</div>
            <div class="pipeline-latency">+ &lt;50ms</div>
          </div>
          <div class="pipeline-card">
            <div class="pipeline-num">03</div>
            <div class="pipeline-phase">Validation Gate</div>
            <div class="pipeline-title">Payment Signal Check</div>
            <div class="pipeline-desc">First-time beneficiary accounts, amounts deviating from historical patterns, off-hours transaction timing, and accounts registered fewer than 30 days ago.</div>
            <div class="pipeline-latency">+ &lt;80ms</div>
          </div>
          <div class="pipeline-card">
            <div class="pipeline-num">04</div>
            <div class="pipeline-phase">Continuously</div>
            <div class="pipeline-title">Workflow Integrity Monitor</div>
            <div class="pipeline-desc">Skipped dual-authorisation, instructions originating outside the ERP or approval system, unusual channel substitution, and policy bypass patterns.</div>
            <div class="pipeline-latency">+ real-time</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Quote -->
  <div class="quote-section">
    <div class="container">
      <p class="quote-text">Finance teams don't get defrauded through <em>your systems.</em><br>They get defrauded through the <em>instructions they trusted.</em></p>
      <div class="quote-source">— TrustGate thesis, 2025 · HK$9.2B lost to business fraud in Hong Kong last year</div>
    </div>
  </div>

  <!-- Compliance Preview -->
  <section class="section-pad">
    <div class="container">
      <div class="grid-2-center" style="gap:64px;">
        <div>
          <div class="section-label">§ 03 · Governance</div>
          <h2 class="section-h2">Audit-ready,<br><em>by default.</em></h2>
          <p class="section-sub">Every risk assessment is signed, timestamped, and retained. Your compliance officer gets immutable audit logs. Your HKMA examiner gets regulator-ready exports. Every scan is evidence, not just an alert.</p>
          <div style="background:rgba(0,212,255,0.06);border:1px solid rgba(0,212,255,0.2);border-radius:10px;padding:16px 20px;margin-bottom:24px;">
            <div style="font-size:12px;font-weight:700;color:var(--electric);margin-bottom:4px;">DTSPP Eligible</div>
            <div style="font-size:12px;color:var(--text-muted);">Up to HK$50,000 subsidy available for qualifying SMEs under the Digital Transformation Support Pilot Programme.</div>
          </div>
          <button class="btn-cta btn-cta-secondary" onclick="showPage('compliance')" style="font-size:13px;padding:10px 20px;">View compliance details →</button>
        </div>
        <div class="compliance-grid">
          <div class="compliance-badge"><div class="compliance-badge-icon">🏛</div><div class="compliance-badge-name">HKMA</div><div class="compliance-badge-desc">Compliance aligned</div></div>
          <div class="compliance-badge"><div class="compliance-badge-icon">📋</div><div class="compliance-badge-name">SFC</div><div class="compliance-badge-desc">Cybersecurity framework</div></div>
          <div class="compliance-badge"><div class="compliance-badge-icon">🔒</div><div class="compliance-badge-name">PDPO</div><div class="compliance-badge-desc">Data minimisation</div></div>
          <div class="compliance-badge"><div class="compliance-badge-icon">🛡</div><div class="compliance-badge-name">SOC 2</div><div class="compliance-badge-desc">In progress</div></div>
          <div class="compliance-badge"><div class="compliance-badge-icon">📊</div><div class="compliance-badge-name">ISO 27001</div><div class="compliance-badge-desc">Roadmap 2025</div></div>
          <div class="compliance-badge"><div class="compliance-badge-icon">💰</div><div class="compliance-badge-name">DTSPP</div><div class="compliance-badge-desc">HK$50K subsidy</div></div>
        </div>
      </div>
    </div>
  </section>

  <!-- Testimonials -->
  <section class="section-pad" style="background:var(--navy-mid);border-top:1px solid var(--navy-border);border-bottom:1px solid var(--navy-border);">
    <div class="container">
      <div class="section-label" style="text-align:center;">§ 04 · What teams are saying</div>
      <h2 class="section-h2" style="text-align:center;margin-bottom:0;">Built for the teams <em>on the front line.</em></h2>
      <div class="testimonial-grid">
        <div class="testimonial-card">
          <div class="testimonial-quote">We had a near-miss with a CEO impersonation attempt last quarter. TrustGate would have caught it at the first signal — before anyone even picked up the phone.</div>
          <div class="testimonial-author">Operations Director</div>
          <div class="testimonial-role">Mid-market logistics firm, Hong Kong</div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-quote">Our HKMA examiner specifically asked about our payment instruction controls. TrustGate gave us an audit log we could actually hand over — timestamped, signed, exportable.</div>
          <div class="testimonial-author">CFO</div>
          <div class="testimonial-role">Fast Lane Group TCSP Pilot</div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-quote">We process hundreds of vendor payments a month. The false positive rate is low enough that the team trusts it — they don't route around it, which is the real test.</div>
          <div class="testimonial-author">Finance Manager</div>
          <div class="testimonial-role">Regional accounting practice</div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <div class="cta-section">
    <div class="container">
      <h2 class="cta-h2">Ship payments you can<br><em>actually defend.</em></h2>
      <p class="cta-sub">Free for the first 50 verifications. No card required. Deploy in under 10 minutes.</p>
      <div class="cta-actions">
        <button class="btn-cta btn-cta-primary" onclick="showPage('demo');setTimeout(()=>{if(typeof runScan==='function')runScan();},400);">Run a live scan →</button>
        <button class="btn-cta btn-cta-secondary" onclick="showPage('pricing')">View pricing</button>
      </div>
    </div>
  </div>

</div><!-- /page-home -->


<!-- ================================================================
     PAGE: PLATFORM
================================================================ -->
<div class="page" id="page-platform">
  <section class="section-pad">
    <div class="container">
      <div class="section-label">§ Platform · Architecture</div>
      <div class="grid-2-center" style="gap:64px;margin-bottom:64px;">
        <div>
          <h2 class="section-h2">One protocol.<br><em>Five dimensions.</em></h2>
          <p class="section-sub">TrustGate operates as a lightweight interception layer between the instruction and the execution. It doesn't replace your ERP, your bank, or your approval workflow — it sits in front of the payment trigger and scores every instruction before it moves.</p>
          <p style="font-size:14px;line-height:1.7;color:var(--text-muted);margin-bottom:24px;">The protocol is stateless from the user's perspective. Finance teams interact with their existing tools — email, M365, browser — and TrustGate evaluates in the background, surfacing a verdict only when the risk score crosses a threshold. Below the threshold, nothing changes. Above it, the payment is held and the team is notified with a full signal breakdown and recommended action.</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <span class="tag tag-electric">Browser-native</span>
            <span class="tag tag-safe">Zero ERP disruption</span>
            <span class="tag tag-gold">Deploy in &lt;10 min</span>
          </div>
        </div>
        <div>
          <div class="arch-flow" style="flex-direction:column;gap:0;">
            <div style="display:flex;align-items:center;gap:0;overflow-x:auto;padding-bottom:8px;">
              <div class="arch-node"><div class="arch-node-icon">✉️</div><div class="arch-node-name">Email / M365</div><div class="arch-node-sub">Instruction source</div></div>
              <div class="arch-arrow">→</div>
              <div class="arch-node highlight"><div class="arch-node-icon">🛡</div><div class="arch-node-name">TrustGate</div><div class="arch-node-sub">TG-PROTOCOL/1.0</div></div>
              <div class="arch-arrow">→</div>
              <div class="arch-node"><div class="arch-node-icon">🏦</div><div class="arch-node-name">Payment System</div><div class="arch-node-sub">Execution layer</div></div>
            </div>
            <div style="text-align:center;padding:12px 0;font-size:11px;color:var(--text-dim);">↓ if score &gt; threshold</div>
            <div style="display:flex;justify-content:center;">
              <div class="arch-node" style="border-color:var(--risk-red);background:rgba(255,45,85,0.06);">
                <div class="arch-node-icon">⛔</div>
                <div class="arch-node-name" style="color:var(--risk-red);">Payment Held</div>
                <div class="arch-node-sub">Out-of-band verification triggered</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr class="section-divider" />

      <!-- Scoring Formula -->
      <div class="section-label">§ Platform · Composite Scoring</div>
      <h2 class="section-h2">Weak signals <em>accumulate.</em></h2>
      <p class="section-sub" style="max-width:680px;">A slightly unusual email plus an unfamiliar beneficiary plus an off-hours request adds up to a high-risk case — even when each signal alone looks borderline. TrustGate's composite scoring catches what single-layer tools miss.</p>

      <div class="formula-box">Risk Score = Base + Σ(Signal Weight × Signal Value) + Cross-Stage Accumulation Factor</div>

      <div class="card-grid-4" style="margin-bottom:32px;">
        <div class="card" style="text-align:center;">
          <div style="font-size:24px;margin-bottom:10px;">🛡</div>
          <div style="font-size:13px;font-weight:700;color:#fff;margin-bottom:4px;">01 · Identity</div>
          <div style="font-size:11px;color:var(--text-dim);">Is the requester who they claim to be?</div>
        </div>
        <div class="card" style="text-align:center;">
          <div style="font-size:24px;margin-bottom:10px;">💬</div>
          <div style="font-size:13px;font-weight:700;color:#fff;margin-bottom:4px;">02 · Language</div>
          <div style="font-size:11px;color:var(--text-dim);">Does the communication show manipulation patterns?</div>
        </div>
        <div class="card" style="text-align:center;">
          <div style="font-size:24px;margin-bottom:10px;">💳</div>
          <div style="font-size:13px;font-weight:700;color:#fff;margin-bottom:4px;">03 · Payment</div>
          <div style="font-size:11px;color:var(--text-dim);">Is the transaction itself abnormal?</div>
        </div>
        <div class="card" style="text-align:center;">
          <div style="font-size:24px;margin-bottom:10px;">⚙️</div>
          <div style="font-size:13px;font-weight:700;color:#fff;margin-bottom:4px;">04 · Workflow</div>
          <div style="font-size:11px;color:var(--text-dim);">Does the request bypass normal procedures?</div>
        </div>
      </div>

      <div class="threshold-grid">
        <div class="threshold-card clear">
          <div class="threshold-level">CLEAR</div>
          <div class="threshold-range">0 – 30</div>
          <div class="threshold-action">Normal processing — no intervention required</div>
        </div>
        <div class="threshold-card elevated">
          <div class="threshold-level">ELEVATED</div>
          <div class="threshold-range">31 – 60</div>
          <div class="threshold-action">Enhanced verification — secondary check triggered</div>
        </div>
        <div class="threshold-card high">
          <div class="threshold-level">HIGH</div>
          <div class="threshold-range">61 – 80</div>
          <div class="threshold-action">MFA + supervisor approval + delayed release</div>
        </div>
        <div class="threshold-card critical">
          <div class="threshold-level">CRITICAL</div>
          <div class="threshold-range">81 – 100</div>
          <div class="threshold-action">Auto-block — release subject to out-of-band verification</div>
        </div>
      </div>

      <hr class="section-divider" />

      <!-- Deployment -->
      <div class="section-label">§ Platform · Deployment</div>
      <h2 class="section-h2">Three deployment <em>paths.</em></h2>
      <p class="section-sub">Start with a browser extension in under 10 minutes. Scale to full ERP integration when you're ready. Every tier uses the same TG-PROTOCOL/1.0 scoring engine.</p>

      <div class="roadmap-grid">
        <div class="roadmap-card">
          <div class="roadmap-phase">PHASE 1 · NOW AVAILABLE</div>
          <div class="roadmap-title">Browser Extension</div>
          <div class="roadmap-desc">Deploy to Chrome or Edge in under 10 minutes. No IT involvement, no ERP changes. TrustGate intercepts payment instructions directly in the browser as finance staff work.</div>
          <ul class="roadmap-items">
            <li><span class="dot">·</span>Chrome / Edge plugin</li>
            <li><span class="dot">·</span>Gmail + Outlook Web intercept</li>
            <li><span class="dot">·</span>Zero infrastructure required</li>
            <li><span class="dot">·</span>Setup time: &lt;10 minutes</li>
          </ul>
        </div>
        <div class="roadmap-card" style="border-color:rgba(0,212,255,0.3);">
          <div class="roadmap-phase">PHASE 2 · Q3 2025</div>
          <div class="roadmap-title">M365 / Google Workspace Add-in</div>
          <div class="roadmap-desc">Native integration into Microsoft 365 and Google Workspace. TrustGate appears as a sidebar panel within Outlook and Gmail, with one-click scan and inline risk verdict.</div>
          <ul class="roadmap-items">
            <li><span class="dot">·</span>Outlook add-in (VSTO + Web)</li>
            <li><span class="dot">·</span>Gmail contextual gadget</li>
            <li><span class="dot">·</span>Teams / Workspace alerts</li>
            <li><span class="dot">·</span>IT-managed deployment</li>
          </ul>
        </div>
        <div class="roadmap-card">
          <div class="roadmap-phase">PHASE 3 · Q4 2025</div>
          <div class="roadmap-title">Enterprise API + ERP Integration</div>
          <div class="roadmap-desc">REST API for direct integration into ERP systems, banking portals, and custom approval workflows. Enables pre-transaction scoring at the system level, not just the browser.</div>
          <ul class="roadmap-items">
            <li><span class="dot">·</span>REST API + webhooks</li>
            <li><span class="dot">·</span>SAP / Oracle / Xero connectors</li>
            <li><span class="dot">·</span>Banking portal integration</li>
            <li><span class="dot">·</span>Custom risk threshold config</li>
          </ul>
        </div>
      </div>

      <hr class="section-divider" />

      <!-- Pilot Data -->
      <div class="section-label">§ Platform · Pilot Results</div>
      <h2 class="section-h2">Fast Lane Group <em>pilot.</em></h2>
      <div class="grid-2" style="gap:48px;">
        <div>
          <p style="font-size:14px;line-height:1.7;color:var(--text-muted);margin-bottom:24px;">TrustGate ran a 6-week pilot with Fast Lane Group's TCSP practice, covering 23 SME clients across the firm's accounts payable and treasury functions. The pilot used the browser extension deployment path with no ERP integration.</p>
          <p style="font-size:14px;line-height:1.7;color:var(--text-muted);">The primary objective was to measure false positive rate at the firm's existing payment volume, and to validate that the composite scoring model could distinguish between legitimate urgent payments and BEC-pattern instructions without disrupting normal operations.</p>
        </div>
        <div class="card-grid-2" style="gap:12px;">
          <div class="card" style="text-align:center;">
            <div style="font-size:28px;font-weight:800;color:var(--electric);letter-spacing:-0.04em;">23</div>
            <div style="font-size:11px;color:var(--text-dim);margin-top:4px;">SME clients covered</div>
          </div>
          <div class="card" style="text-align:center;">
            <div style="font-size:28px;font-weight:800;color:var(--electric);letter-spacing:-0.04em;">6 wk</div>
            <div style="font-size:11px;color:var(--text-dim);margin-top:4px;">Pilot duration</div>
          </div>
          <div class="card" style="text-align:center;">
            <div style="font-size:28px;font-weight:800;color:var(--safe);letter-spacing:-0.04em;">&lt;3%</div>
            <div style="font-size:11px;color:var(--text-dim);margin-top:4px;">False positive rate</div>
          </div>
          <div class="card" style="text-align:center;">
            <div style="font-size:28px;font-weight:800;color:var(--gold);letter-spacing:-0.04em;">HK$0</div>
            <div style="font-size:11px;color:var(--text-dim);margin-top:4px;">Direct sales cost</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="cta-section">
    <div class="container">
      <h2 class="cta-h2">Ready to see it <em>in action?</em></h2>
      <p class="cta-sub">Run a live scan against a real BEC scenario — no signup required.</p>
      <div class="cta-actions">
        <button class="btn-cta btn-cta-primary" onclick="showPage('demo');setTimeout(()=>{if(typeof runScan==='function')runScan();},400);">Run a live scan →</button>
        <button class="btn-cta btn-cta-secondary" onclick="showPage('signals')">Explore the signals →</button>
      </div>
    </div>
  </div>
</div><!-- /page-platform -->


<!-- ================================================================
     PAGE: SIGNALS
================================================================ -->
<div class="page" id="page-signals">
  <section class="section-pad">
    <div class="container">
      <div class="section-label">§ Signals · Five dimensions of trust</div>
      <h2 class="section-h2">Every signal.<br><em>Explained.</em></h2>
      <p class="section-sub" style="max-width:640px;">TrustGate scores five independent signal categories, then combines them using a weighted accumulation model. Each category targets a distinct attack vector — because modern payment fraud is multi-layered by design.</p>

      <!-- Signal 1: Identity -->
      <div class="signal-detail-card identity">
        <div class="signal-detail-header">
          <div class="signal-detail-icon-wrap">
            <div class="signal-detail-icon">🛡</div>
            <div>
              <div class="signal-detail-num">01 · IDENTITY SIGNAL</div>
              <div class="signal-detail-name">Identity Verification</div>
            </div>
          </div>
          <div class="signal-detail-weight tag tag-electric">Weight: 25%</div>
        </div>
        <p class="signal-detail-desc">The identity signal answers one question: is the person sending this instruction actually who they claim to be? It analyses deepfake indicators in attached media, device fingerprint anomalies, email domain authentication failures, and deviations from the sender's established behavioural baseline. A single strong identity signal — such as a confirmed domain spoof — can push the composite score into the CRITICAL range regardless of other signals.</p>
        <div class="signal-indicators">
          <div class="signal-indicator"><div class="signal-indicator-label">Deepfake Audio / Video</div><div class="signal-indicator-desc">Spectral analysis of attached voice notes and video clips for AI synthesis artefacts, pitch inconsistencies, and background noise patterns inconsistent with the claimed environment.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Email Domain Authentication</div><div class="signal-indicator-desc">DKIM signature validation, SPF record verification, and lookalike domain detection (e.g. company-finance.net vs company.com). Includes Unicode homoglyph substitution detection.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Device Fingerprint Anomaly</div><div class="signal-indicator-desc">Comparison of the sending device's fingerprint against the sender's historical baseline. Flags new devices, unusual geolocation, and VPN/proxy indicators not previously associated with the sender.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Login Behaviour Deviation</div><div class="signal-indicator-desc">Detects access patterns that deviate from the sender's established baseline — unusual hours, new IP ranges, rapid account switching, and session anomalies consistent with credential compromise.</div></div>
        </div>
      </div>

      <!-- Signal 2: Language -->
      <div class="signal-detail-card language">
        <div class="signal-detail-header">
          <div class="signal-detail-icon-wrap">
            <div class="signal-detail-icon">💬</div>
            <div>
              <div class="signal-detail-num">02 · LANGUAGE SIGNAL</div>
              <div class="signal-detail-name">Language Pattern Scan</div>
            </div>
          </div>
          <div class="signal-detail-weight tag tag-purple">Weight: 20%</div>
        </div>
        <p class="signal-detail-desc">The language signal analyses the text of the instruction itself — not just for keywords, but for the structural patterns of social engineering. BEC attacks follow predictable rhetorical templates: urgency, authority, secrecy, and vague justification. TrustGate's NLP model is trained on adversarial examples and compares each message against the sender's established writing baseline, flagging tone mismatches as well as explicit manipulation patterns.</p>
        <div class="signal-indicators">
          <div class="signal-indicator"><div class="signal-indicator-label">Urgency Keyword Detection</div><div class="signal-indicator-desc">Identifies time-pressure language patterns: "before close of business", "immediately", "today only", "do not delay". Weighted by co-occurrence with payment context and authority claims.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Authority Pressure Phrases</div><div class="signal-indicator-desc">Detects claims of seniority, board-level clearance, and requests to bypass normal procedures. Includes phrases like "already approved at board level" and "do not go through the usual process".</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Sender Tone Baseline Mismatch</div><div class="signal-indicator-desc">Compares the message's linguistic style against the sender's historical communication baseline. Flags significant deviations in vocabulary, sentence structure, formality level, and punctuation patterns.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Secrecy / Confidentiality Instructions</div><div class="signal-indicator-desc">Detects requests to keep the transaction confidential, avoid discussing with colleagues, or delay disclosure until after execution — a hallmark of social engineering designed to prevent verification.</div></div>
        </div>
      </div>

      <!-- Signal 3: Payment -->
      <div class="signal-detail-card payment">
        <div class="signal-detail-header">
          <div class="signal-detail-icon-wrap">
            <div class="signal-detail-icon">💳</div>
            <div>
              <div class="signal-detail-num">03 · PAYMENT SIGNAL</div>
              <div class="signal-detail-name">Payment Signal Check</div>
            </div>
          </div>
          <div class="signal-detail-weight tag tag-gold">Weight: 25%</div>
        </div>
        <p class="signal-detail-desc">The payment signal evaluates the transaction itself — independent of who is asking. It compares the beneficiary account, amount, timing, and currency against the organisation's historical payment patterns. A first-time beneficiary account combined with an off-hours request and an amount above the historical average is a strong composite signal even if the email looks clean and the sender's identity checks pass.</p>
        <div class="signal-indicators">
          <div class="signal-indicator"><div class="signal-indicator-label">First-Time Beneficiary</div><div class="signal-indicator-desc">Flags payment instructions to accounts not previously used by the organisation. Includes accounts registered within the past 30 days, accounts in new jurisdictions, and accounts with no prior transaction history.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Amount Deviation</div><div class="signal-indicator-desc">Compares the requested amount against the organisation's historical payment distribution for the stated purpose and beneficiary category. Flags amounts more than 2 standard deviations above the relevant baseline.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Off-Hours Timing</div><div class="signal-indicator-desc">Identifies payment instructions received outside the organisation's normal operating hours, particularly those with same-day execution requirements that would prevent standard verification procedures.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Banking Detail Changes</div><div class="signal-indicator-desc">Detects instructions to update or override existing beneficiary banking details — a primary vector for vendor impersonation fraud. Triggers automatic secondary verification regardless of other signal scores.</div></div>
        </div>
      </div>

      <!-- Signal 4: Workflow -->
      <div class="signal-detail-card workflow">
        <div class="signal-detail-header">
          <div class="signal-detail-icon-wrap">
            <div class="signal-detail-icon">⚙️</div>
            <div>
              <div class="signal-detail-num">04 · WORKFLOW SIGNAL</div>
              <div class="signal-detail-name">Workflow Integrity Monitor</div>
            </div>
          </div>
          <div class="signal-detail-weight tag tag-gold">Weight: 20%</div>
        </div>
        <p class="signal-detail-desc">The workflow signal monitors the procedural context of the payment instruction. Legitimate payments follow predictable approval paths — they originate in the ERP, pass through dual-authorisation, and arrive via established channels. BEC attacks frequently instruct recipients to bypass these controls explicitly. TrustGate detects both the bypass instruction itself and the structural absence of expected approval steps.</p>
        <div class="signal-indicators">
          <div class="signal-indicator"><div class="signal-indicator-label">Dual-Authorisation Bypass</div><div class="signal-indicator-desc">Detects explicit instructions to skip the organisation's dual-authorisation requirement, or payment requests that arrive without the expected approval chain documentation.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Channel Substitution</div><div class="signal-indicator-desc">Flags payment instructions that arrive via informal channels (WhatsApp, SMS, personal email) that substitute for the organisation's standard payment instruction channel — a strong BEC indicator.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Out-of-System Origin</div><div class="signal-indicator-desc">Identifies instructions that originate outside the ERP or approved payment system, particularly those that reference transactions not present in the organisation's financial records.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Policy Bypass Patterns</div><div class="signal-indicator-desc">Detects language patterns that explicitly reference and request the circumvention of internal controls — "this has already been cleared", "no need to follow the usual process", "don't involve finance".</div></div>
        </div>
      </div>

      <!-- Signal 5: Verification -->
      <div class="signal-detail-card verification">
        <div class="signal-detail-header">
          <div class="signal-detail-icon-wrap">
            <div class="signal-detail-icon">✅</div>
            <div>
              <div class="signal-detail-num">05 · VERIFICATION SIGNAL</div>
              <div class="signal-detail-name">Out-of-Band Verification</div>
            </div>
          </div>
          <div class="signal-detail-weight tag tag-safe">Weight: 10%</div>
        </div>
        <p class="signal-detail-desc">The verification signal tracks whether the payment instruction was independently confirmed through a channel separate from the one used to deliver the instruction. When TrustGate holds a payment pending verification, it generates a unique verification token and monitors for confirmation via the registered out-of-band channel. Confirmed verifications reduce the composite score; absent or failed verifications maintain or increase it.</p>
        <div class="signal-indicators">
          <div class="signal-indicator"><div class="signal-indicator-label">Out-of-Band Confirmation</div><div class="signal-indicator-desc">Tracks whether the payment requester confirmed the instruction via a pre-registered phone number or secondary email — separate from the channel used to deliver the original instruction.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Verification Token Validation</div><div class="signal-indicator-desc">Each held payment generates a unique time-limited token. Confirmation requires the requester to provide the token via the out-of-band channel, preventing replay attacks and social engineering of the verification step itself.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Verification Refusal Patterns</div><div class="signal-indicator-desc">Flags cases where the requester explicitly objects to out-of-band verification, claims the verification step is unnecessary, or attempts to provide confirmation via the same channel as the original instruction.</div></div>
          <div class="signal-indicator"><div class="signal-indicator-label">Historical Verification Rate</div><div class="signal-indicator-desc">Tracks the sender's historical rate of successful out-of-band verification for flagged payments. Senders with a low historical verification rate receive a higher baseline score on subsequent flagged instructions.</div></div>
        </div>
      </div>

    </div>
  </section>

  <div class="cta-section">
    <div class="container">
      <h2 class="cta-h2">See all five signals <em>fire at once.</em></h2>
      <p class="cta-sub">The live demo runs Scenario A — a CEO deepfake + wire transfer attempt — through all five signal categories in real time.</p>
      <div class="cta-actions">
        <button class="btn-cta btn-cta-primary" onclick="showPage('demo');setTimeout(()=>{if(typeof runScan==='function')runScan();},400);">Run the demo →</button>
        <button class="btn-cta btn-cta-secondary" onclick="showPage('compliance')">View compliance →</button>
      </div>
    </div>
  </div>
</div><!-- /page-signals -->


<!-- ================================================================
     PAGE: COMPLIANCE
================================================================ -->
<div class="page" id="page-compliance">
  <section class="section-pad">
    <div class="container">
      <div class="section-label">§ Compliance · Regulatory alignment</div>
      <h2 class="section-h2">Built for the<br><em>regulated environment.</em></h2>
      <p class="section-sub" style="max-width:640px;">Hong Kong's financial services sector operates under some of the most rigorous cybersecurity and anti-fraud frameworks in Asia-Pacific. TrustGate is designed to satisfy the specific requirements of HKMA, SFC, and PDPO — and to generate the audit evidence your examiner will ask for.</p>

      <!-- DTSPP Callout -->
      <div class="dtspp-callout">
        <div>
          <div class="dtspp-title">DTSPP Eligible — Up to HK$50,000 Subsidy</div>
          <p class="dtspp-desc">TrustGate qualifies as an eligible solution under the Digital Transformation Support Pilot Programme (DTSPP), administered by the Hong Kong Productivity Council. Qualifying SMEs can apply for a subsidy of up to HK$50,000 to offset the cost of TrustGate deployment, integration, and staff training. The programme covers both the software subscription and the onboarding and training add-on.</p>
          <div style="margin-top:16px;display:flex;gap:12px;flex-wrap:wrap;">
            <span class="tag tag-electric">HKPC Administered</span>
            <span class="tag tag-safe">SME Eligible</span>
            <span class="tag tag-gold">Covers subscription + training</span>
          </div>
        </div>
        <div>
          <div class="dtspp-amount">HK$50K</div>
          <div class="dtspp-amount-label">Maximum subsidy<br>per qualifying SME</div>
        </div>
      </div>

      <!-- Framework Cards -->
      <div class="section-label">§ Compliance · Framework alignment</div>
      <h2 class="section-h2" style="margin-bottom:32px;">Six frameworks.<br><em>One platform.</em></h2>

      <div class="compliance-framework-grid">
        <div class="compliance-framework-card">
          <div class="compliance-framework-header">
            <div class="compliance-framework-icon">🏛</div>
            <div>
              <div class="compliance-framework-name">HKMA</div>
              <div class="compliance-framework-sub">Hong Kong Monetary Authority</div>
            </div>
          </div>
          <p class="compliance-framework-desc">The HKMA's Cybersecurity Fortification Initiative (CFI) and the Supervisory Policy Manual TM-E-1 require authorized institutions to maintain controls over payment instruction authenticity. TrustGate's pre-transaction scoring layer directly addresses the CFI's requirements for fraud detection and business email compromise prevention.</p>
          <ul class="compliance-checklist">
            <li><span class="chk">✓</span>CFI Maturity Assessment alignment</li>
            <li><span class="chk">✓</span>TM-E-1 payment instruction controls</li>
            <li><span class="chk">✓</span>Immutable audit log for examiner review</li>
            <li><span class="chk">✓</span>Incident reporting evidence package</li>
          </ul>
        </div>
        <div class="compliance-framework-card">
          <div class="compliance-framework-header">
            <div class="compliance-framework-icon">📋</div>
            <div>
              <div class="compliance-framework-name">SFC</div>
              <div class="compliance-framework-sub">Securities and Futures Commission</div>
            </div>
          </div>
          <p class="compliance-framework-desc">The SFC's cybersecurity guidelines for licensed corporations require documented controls over electronic payment instructions and client fund transfers. TrustGate provides the pre-transaction verification layer and audit trail that satisfies the SFC's expectation of "reasonable steps" to prevent payment fraud.</p>
          <ul class="compliance-checklist">
            <li><span class="chk">✓</span>Licensed corporation cybersecurity guidelines</li>
            <li><span class="chk">✓</span>Client fund transfer verification controls</li>
            <li><span class="chk">✓</span>Documented risk assessment per transaction</li>
            <li><span class="chk">✓</span>Staff training records (adversarial training)</li>
          </ul>
        </div>
        <div class="compliance-framework-card">
          <div class="compliance-framework-header">
            <div class="compliance-framework-icon">🔒</div>
            <div>
              <div class="compliance-framework-name">PDPO</div>
              <div class="compliance-framework-sub">Personal Data (Privacy) Ordinance</div>
            </div>
          </div>
          <p class="compliance-framework-desc">TrustGate processes payment instruction data using a data minimisation architecture. The scoring engine operates on extracted features — not raw message content — and retains only the risk assessment record, not the underlying communication. All retained data is encrypted at rest and subject to configurable retention periods.</p>
          <ul class="compliance-checklist">
            <li><span class="chk">✓</span>Data minimisation by design</li>
            <li><span class="chk">✓</span>No raw message content retained</li>
            <li><span class="chk">✓</span>Configurable retention periods (30/90/365 days)</li>
            <li><span class="chk">✓</span>Data subject access request support</li>
          </ul>
        </div>
        <div class="compliance-framework-card">
          <div class="compliance-framework-header">
            <div class="compliance-framework-icon">🛡</div>
            <div>
              <div class="compliance-framework-name">SOC 2 Type II</div>
              <div class="compliance-framework-sub">In progress · Target Q4 2025</div>
            </div>
          </div>
          <p class="compliance-framework-desc">TrustGate is currently undergoing SOC 2 Type II audit preparation. The audit covers the Security, Availability, and Confidentiality trust service criteria. Enterprise customers requiring SOC 2 attestation prior to the formal report can request a bridge letter and controls documentation package.</p>
          <ul class="compliance-checklist">
            <li><span class="chk">✓</span>Security trust service criteria</li>
            <li><span class="chk">✓</span>Availability SLA 99.9%</li>
            <li><span class="chk">✓</span>Confidentiality controls documented</li>
            <li><span class="chk">✓</span>Bridge letter available on request</li>
          </ul>
        </div>
      </div>

      <hr class="section-divider" />

      <!-- Audit Log -->
      <div class="section-label">§ Compliance · Audit evidence</div>
      <div class="grid-2-center" style="gap:64px;">
        <div>
          <h2 class="section-h2">Every scan is <em>evidence.</em></h2>
          <p style="font-size:14px;line-height:1.7;color:var(--text-muted);margin-bottom:20px;">TrustGate generates a signed, timestamped risk assessment record for every payment instruction it evaluates — not just the ones it blocks. The record includes the composite score, individual signal scores, the signals that fired, the recommended action, and the outcome (processed / held / blocked).</p>
          <p style="font-size:14px;line-height:1.7;color:var(--text-muted);margin-bottom:20px;">Records are retained in an append-only log that cannot be modified or deleted by users. Enterprise customers receive regulator-ready export packages in PDF and CSV format, pre-formatted for HKMA and SFC examination submissions.</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <span class="tag tag-electric">Append-only log</span>
            <span class="tag tag-safe">Cryptographically signed</span>
            <span class="tag tag-gold">Regulator-ready export</span>
          </div>
        </div>
        <div>
          <div style="background:var(--navy-card);border:1px solid var(--navy-border);border-radius:12px;overflow:hidden;">
            <div style="padding:12px 16px;background:rgba(0,0,0,0.3);border-bottom:1px solid var(--navy-border);font-family:'DM Mono',monospace;font-size:10px;color:var(--text-dim);letter-spacing:0.1em;">AUDIT RECORD · TG-2EDEBB</div>
            <div style="padding:16px;font-family:'DM Mono',monospace;font-size:11px;line-height:2;color:var(--text-dim);">
              <div><span style="color:var(--text-dim);">timestamp:</span> <span style="color:var(--electric);">2025-04-24T09:14:32Z</span></div>
              <div><span style="color:var(--text-dim);">record_id:</span> <span style="color:#fff;">TG-2EDEBB</span></div>
              <div><span style="color:var(--text-dim);">composite_score:</span> <span style="color:var(--risk-red);">94 / CRITICAL</span></div>
              <div><span style="color:var(--text-dim);">identity_signal:</span> <span style="color:var(--risk-red);">90 · BLOCKED</span></div>
              <div><span style="color:var(--text-dim);">language_signal:</span> <span style="color:var(--risk-red);">95 · BLOCKED</span></div>
              <div><span style="color:var(--text-dim);">payment_signal:</span> <span style="color:var(--warning);">100 · FLAGGED</span></div>
              <div><span style="color:var(--text-dim);">workflow_signal:</span> <span style="color:var(--warning);">85 · FLAGGED</span></div>
              <div><span style="color:var(--text-dim);">outcome:</span> <span style="color:var(--risk-red);">AUTO_BLOCKED</span></div>
              <div><span style="color:var(--text-dim);">signature:</span> <span style="color:rgba(255,255,255,0.3);">sha256:a4f2c...</span></div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>

  <div class="cta-section">
    <div class="container">
      <h2 class="cta-h2">Questions about <em>compliance fit?</em></h2>
      <p class="cta-sub">Our team can walk you through the specific controls documentation for your regulator.</p>
      <div class="cta-actions">
        <button class="btn-cta btn-cta-primary" onclick="showPage('pricing')">View pricing →</button>
        <button class="btn-cta btn-cta-secondary">Talk to compliance team</button>
      </div>
    </div>
  </div>
</div><!-- /page-compliance -->


<!-- ================================================================
     PAGE: LIVE DEMO
================================================================ -->
<div class="page" id="page-demo">
  <section class="section-pad">
    <div class="container">
      <div class="section-label">§ Live Demo · Interactive</div>
      <h2 class="section-h2">Try it live.<br><em>Real scenarios.</em></h2>
      <p class="section-sub">Select a scenario, read the incoming message, then initiate a scan. TrustGate will score the instruction across all five signal categories and return a verdict in under 200ms.</p>

      <!-- Demo Tabs -->
      <div class="demo-tabs">
        <button class="demo-tab active" onclick="switchDemoTab('scanner',this)">◉ Live Demo Scanner</button>
        <button class="demo-tab" onclick="switchDemoTab('training',this)">⚡ AI Adversarial Training</button>
        <button class="demo-tab" onclick="switchDemoTab('comparison',this)">≡ Market Comparison</button>
      </div>

      <!-- Scanner Panel -->
      <div class="demo-panel active" id="demo-scanner">
        <div class="scenario-grid">
          <button class="scenario-btn active" id="scenario-ceo" onclick="selectScenario('ceo',this)">
            <div class="scenario-btn-title">Scenario A: CEO Deepfake + Wire Transfer — HKD 19M</div>
            <div class="scenario-btn-desc">CFO receives an urgent email purportedly from CEO, followed by a deepfake voice note, requesting an immediate wire transfer to a new vendor account.</div>
          </button>
          <button class="scenario-btn" id="scenario-vendor" onclick="selectScenario('vendor',this)">
            <div class="scenario-btn-title">Scenario B: Vendor Impersonation + Invoice Fraud — HKD 387K</div>
            <div class="scenario-btn-desc">Accounts payable receives a routine-looking invoice from a familiar vendor, but with updated banking details, subtle domain spoofing, and urgency pressure.</div>
          </button>
        </div>

        <div class="email-viewer-wrap">
          <!-- Email Panel -->
          <div class="email-panel">
            <div class="email-panel-header">
              <div class="email-panel-title">✉ Incoming Message</div>
              <div class="email-status-badge status-ready" id="email-status">READY</div>
            </div>
            <div class="email-meta" id="email-meta"></div>
            <div class="email-body-wrap" id="email-body-wrap">
              <div id="vs-scan-line" class="vs-scan-line" style="display:none;top:0%"></div>
              <div class="email-body-text" id="email-body"></div>
            </div>
            <div id="scan-progress-wrap" style="display:none;">
              <div class="scan-progress-bar-wrap"><div class="scan-progress-bar" id="scan-progress-bar"></div></div>
              <div class="scan-phase-label" id="scan-phase-label">Initialising TG-PROTOCOL/1.0...</div>
            </div>
          </div>

          <!-- Risk Panel -->
          <div class="risk-panel">
            <div class="risk-panel-header">TG-PROTOCOL/1.0 · Risk Assessment Engine</div>
            <div class="risk-panel-body">
              <div id="scan-idle">
                <button class="scan-btn" id="btn-scan" onclick="runScan()">🛡 INITIATE SCAN</button>
                <div class="protocol-bar">
                  <span>Protocol: <span style="color:#fff">TG-PROTOCOL/1.0</span></span>
                  <span>Engine: <span style="color:#fff">v2.4.1</span></span>
                  <span>Model: <span style="color:#fff">GPT-ADV</span></span>
                  <span>Latency: <span style="color:#fff">&lt;200ms</span></span>
                  <span>Signals: <span style="color:#fff">5-dimensional</span></span>
                  <span class="active-dot">Status: ● ACTIVE</span>
                </div>
              </div>
              <div id="scan-result" style="display:none;">
                <div class="risk-gauge-wrap">
                  <svg class="risk-gauge-svg" viewBox="0 0 140 140" id="gauge-svg">
                    <circle cx="70" cy="70" r="56" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="10"/>
                    <circle cx="70" cy="70" r="56" fill="none" stroke="#FF2D55" stroke-width="10"
                      stroke-dasharray="351.86" stroke-dashoffset="351.86"
                      stroke-linecap="round" transform="rotate(-90 70 70)"
                      id="gauge-arc" style="transition:stroke-dashoffset 1.2s ease;"/>
                  </svg>
                  <div style="margin-top:-100px;text-align:center;position:relative;z-index:1;">
                    <div class="risk-score-num" id="risk-score-num" style="color:var(--risk-red);">--</div>
                    <div class="risk-score-denom">/100</div>
                    <div class="risk-level-badge" id="risk-level-badge">--</div>
                    <div class="risk-id" id="risk-id"></div>
                  </div>
                </div>
                <div class="risk-verdict-box critical" id="risk-verdict-box">
                  <div id="risk-verdict-text"></div>
                </div>
                <div class="signal-breakdown">
                  <div class="signal-breakdown-title">Signal Breakdown</div>
                  <div id="signal-rows"></div>
                </div>
                <button class="scan-btn reset" style="margin-top:12px;" onclick="resetScan()">↺ Reset Scan</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- AI Training Panel -->
      <div class="demo-panel" id="demo-training">
        <!-- AI Adversarial Training — Dynamic version matching original ZIP -->
        <div style="display:grid;grid-template-columns:1fr 320px;gap:20px;">
          <!-- Left: Main training module -->
          <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:16px;">
            <!-- Header -->
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="color:var(--electric);font-size:16px;">🧠</span>
                <span style="font-family:'DM Sans',sans-serif;font-size:14px;font-weight:700;color:var(--electric);letter-spacing:0.04em;">AI ADVERSARIAL TRAINING MODULE</span>
                <span style="font-family:'DM Mono',monospace;font-size:9px;color:rgba(0,212,255,0.6);background:rgba(0,212,255,0.08);border:1px solid rgba(0,212,255,0.2);padding:2px 7px;border-radius:3px;">TG-PROTOCOL/1.0</span>
              </div>
              <button id="btn-run-training" onclick="runTraining()" style="font-family:'DM Sans',sans-serif;font-size:11px;font-weight:600;background:rgba(0,212,255,0.1);border:1px solid rgba(0,212,255,0.3);color:var(--electric);padding:5px 14px;border-radius:5px;cursor:pointer;display:flex;align-items:center;gap:6px;">
                <span id="train-btn-icon">▶</span> <span id="train-btn-label">Run Training</span>
              </button>
            </div>

            <!-- Stats row -->
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
              <div style="background:rgba(0,212,255,0.06);border:1px solid rgba(0,212,255,0.15);border-radius:6px;padding:10px;text-align:center;">
                <div style="display:flex;align-items:center;justify-content:center;gap:5px;margin-bottom:3px;">
                  <span style="color:var(--electric);font-size:11px;">🛡</span>
                  <span id="stat-accuracy" style="font-family:'DM Mono',monospace;font-size:18px;font-weight:700;color:var(--electric);">72.0%</span>
                </div>
                <div style="font-family:'DM Sans',sans-serif;font-size:10px;color:var(--text-dim);">Model Accuracy</div>
              </div>
              <div style="background:rgba(0,255,136,0.06);border:1px solid rgba(0,255,136,0.15);border-radius:6px;padding:10px;text-align:center;">
                <div style="display:flex;align-items:center;justify-content:center;gap:5px;margin-bottom:3px;">
                  <span style="color:var(--safe);font-size:11px;">🎯</span>
                  <span id="stat-blocked" style="font-family:'DM Mono',monospace;font-size:18px;font-weight:700;color:var(--safe);">0</span>
                </div>
                <div style="font-family:'DM Sans',sans-serif;font-size:10px;color:var(--text-dim);">Attacks Blocked</div>
              </div>
              <div style="background:rgba(255,45,85,0.06);border:1px solid rgba(255,45,85,0.15);border-radius:6px;padding:10px;text-align:center;">
                <div style="display:flex;align-items:center;justify-content:center;gap:5px;margin-bottom:3px;">
                  <span style="color:var(--risk-red);font-size:11px;">⚡</span>
                  <span id="stat-bypassed" style="font-family:'DM Mono',monospace;font-size:18px;font-weight:700;color:var(--risk-red);">0</span>
                </div>
                <div style="font-family:'DM Sans',sans-serif;font-size:10px;color:var(--text-dim);">Bypassed</div>
              </div>
            </div>

            <!-- Animated Pipeline Architecture -->
            <div style="background:rgba(0,0,0,0.3);border:1px solid var(--navy-border);border-radius:6px;padding:14px;">
              <div style="font-family:'DM Sans',sans-serif;font-size:10px;color:var(--text-dim);letter-spacing:0.04em;margin-bottom:12px;">Training Pipeline Architecture</div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;" id="pipeline-nodes">
                <!-- Nodes injected by JS -->
              </div>
            </div>

            <!-- Training rounds log -->
            <div style="flex:1;overflow-y:auto;max-height:220px;display:flex;flex-direction:column;gap:6px;" id="training-log">
              <div id="training-log-empty" style="text-align:center;color:var(--text-dim);font-family:'DM Sans',sans-serif;font-size:11px;padding:24px 0;">
                Click "Run Training" to simulate adversarial attack cycles
              </div>
            </div>

            <!-- Completion banner -->
            <div id="training-complete" style="display:none;background:rgba(0,255,136,0.08);border:1px solid rgba(0,255,136,0.3);border-radius:6px;padding:10px;text-align:center;">
              <span id="training-complete-text" style="font-family:'DM Sans',sans-serif;font-size:11px;font-weight:700;color:var(--safe);">✓ Training complete</span>
            </div>
          </div>

          <!-- Right: Info panels -->
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="card" style="padding:16px;">
              <div style="font-family:'DM Sans',sans-serif;font-size:12px;font-weight:700;color:var(--electric);margin-bottom:10px;">Why Adversarial Training?</div>
              <div style="font-family:'Inter',sans-serif;font-size:11px;color:var(--text-dim);line-height:1.7;display:flex;flex-direction:column;gap:8px;">
                <p>Current deepfake detectors fail because attackers continuously adapt their generation models to evade static classifiers.</p>
                <p>TrustGate's adversarial training loop pits a <span style="color:var(--warning);">red-team attack generator</span> against our <span style="color:var(--electric);">TG detection engine</span>, updating model weights after each bypass attempt.</p>
                <p>This creates a <span style="color:var(--safe);">self-improving defense</span> that stays ahead of the evolving threat landscape.</p>
              </div>
            </div>
            <div class="card" style="padding:16px;">
              <div style="font-family:'DM Sans',sans-serif;font-size:12px;font-weight:700;color:var(--electric);margin-bottom:10px;">Attack Taxonomy</div>
              <div style="display:flex;flex-direction:column;gap:6px;">
                <div style="background:rgba(255,140,0,0.06);border:1px solid rgba(255,140,0,0.2);border-radius:4px;padding:8px;">
                  <div style="font-family:'DM Sans',sans-serif;font-size:11px;font-weight:700;color:var(--warning);margin-bottom:2px;">Text Attacks</div>
                  <div style="font-family:'Inter',sans-serif;font-size:10px;color:var(--text-dim);">Homoglyphs, zero-width chars, paraphrase</div>
                </div>
                <div style="background:rgba(255,45,85,0.06);border:1px solid rgba(255,45,85,0.2);border-radius:4px;padding:8px;">
                  <div style="font-family:'DM Sans',sans-serif;font-size:11px;font-weight:700;color:var(--risk-red);margin-bottom:2px;">Voice Attacks</div>
                  <div style="font-family:'Inter',sans-serif;font-size:10px;color:var(--text-dim);">GAN synthesis, voice cloning, spectral shift</div>
                </div>
                <div style="background:rgba(168,85,247,0.06);border:1px solid rgba(168,85,247,0.2);border-radius:4px;padding:8px;">
                  <div style="font-family:'DM Sans',sans-serif;font-size:11px;font-weight:700;color:var(--purple);margin-bottom:2px;">Visual Attacks</div>
                  <div style="font-family:'Inter',sans-serif;font-size:10px;color:var(--text-dim);">Face swap, landmark manipulation, temporal</div>
                </div>
                <div style="background:rgba(255,215,0,0.06);border:1px solid rgba(255,215,0,0.2);border-radius:4px;padding:8px;">
                  <div style="font-family:'DM Sans',sans-serif;font-size:11px;font-weight:700;color:var(--gold);margin-bottom:2px;">Protocol Attacks</div>
                  <div style="font-family:'Inter',sans-serif;font-size:10px;color:var(--text-dim);">Header spoofing, relay obfuscation, DKIM bypass</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Market Comparison Panel -->      <!-- Market Comparison Panel -->
      <div class="demo-panel" id="demo-comparison">
        <div class="comp-unique-bar" style="margin-bottom:20px;">
          ★ TrustGate is the only solution combining pre-transaction scoring, deepfake detection, and HK regulatory compliance in a single browser-native layer.
        </div>
        <div class="comp-wrap">
          <table class="comp-table" id="comp-table-el"></table>
        </div>
      </div>

    </div>
  </section>
</div><!-- /page-demo -->


<!-- ================================================================
     PAGE: PRICING
================================================================ -->
<div class="page" id="page-pricing">
  <section class="section-pad">
    <div class="container">
      <div class="section-label">§ Pricing · Simple, transparent</div>
      <h2 class="section-h2">Start free.<br><em>Scale as you grow.</em></h2>
      <p class="section-sub">Every plan includes the full five-signal scoring engine, HKMA-aligned audit logs, and a 14-day free trial. No card required to start.</p>

      <div class="pricing-toggle">
        <button id="btn-annual" class="active" onclick="setPricingBilling('annual',this)">Annual billing</button>
        <button id="btn-monthly" onclick="setPricingBilling('monthly',this)">Monthly also available</button>
        <span class="pricing-note" id="pricing-note">Save 20% with annual billing</span>
      </div>

      <div class="pricing-grid">
        <!-- Basic -->
        <div class="pricing-card">
          <div class="pricing-tier">Basic</div>
          <div class="pricing-price" id="price-basic">HK$1,500<span> /mo</span></div>
          <div class="pricing-desc">For small teams processing up to 120 payment instructions per month. Everything you need to get started.</div>
          <ul class="pricing-features">
            <li><span class="chk">✓</span>Up to 120 verifications/month</li>
            <li><span class="chk">✓</span>5-signal composite scoring</li>
            <li><span class="chk">✓</span>Browser extension (Chrome + Edge)</li>
            <li><span class="chk">✓</span>Email + Gmail intercept</li>
            <li><span class="chk">✓</span>Basic audit log (90-day retention)</li>
            <li><span class="chk">✓</span>HKMA-aligned risk records</li>
            <li><span class="no">–</span><span style="color:var(--text-dim)">M365 / Outlook add-in</span></li>
            <li><span class="no">–</span><span style="color:var(--text-dim)">API access</span></li>
            <li><span class="no">–</span><span style="color:var(--text-dim)">Custom thresholds</span></li>
          </ul>
          <button class="pricing-btn pricing-btn-outline">SELF-SERVE SIGNUP</button>
        </div>

        <!-- Pro -->
        <div class="pricing-card featured">
          <div class="pricing-badge">MOST POPULAR</div>
          <div class="pricing-tier">Pro</div>
          <div class="pricing-price" id="price-pro">HK$4,500<span> /mo</span></div>
          <div class="pricing-desc">For finance teams that need M365 integration, higher volume, and full audit export for compliance review.</div>
          <ul class="pricing-features">
            <li><span class="chk">✓</span>Up to 500 verifications/month</li>
            <li><span class="chk">✓</span>5-signal composite scoring</li>
            <li><span class="chk">✓</span>Browser extension + M365 add-in</li>
            <li><span class="chk">✓</span>Outlook + Gmail + Teams alerts</li>
            <li><span class="chk">✓</span>Full audit log (365-day retention)</li>
            <li><span class="chk">✓</span>Regulator-ready PDF/CSV export</li>
            <li><span class="chk">✓</span>Custom risk thresholds</li>
            <li><span class="chk">✓</span>Priority support (8h SLA)</li>
            <li><span class="no">–</span><span style="color:var(--text-dim)">REST API access</span></li>
          </ul>
          <button class="pricing-btn pricing-btn-primary">14-DAY FREE TRIAL</button>
        </div>

        <!-- Enterprise -->
        <div class="pricing-card">
          <div class="pricing-tier">Enterprise</div>
          <div class="pricing-price">HK$12,000<span>+ /mo</span></div>
          <div class="pricing-desc">For organisations requiring API integration, ERP connectors, custom SLAs, and dedicated compliance support.</div>
          <ul class="pricing-features">
            <li><span class="chk">✓</span>Unlimited verifications</li>
            <li><span class="chk">✓</span>Full signal engine + custom weights</li>
            <li><span class="chk">✓</span>REST API + webhooks</li>
            <li><span class="chk">✓</span>SAP / Oracle / Xero connectors</li>
            <li><span class="chk">✓</span>Unlimited audit log retention</li>
            <li><span class="chk">✓</span>Dedicated compliance officer access</li>
            <li><span class="chk">✓</span>Custom SLA (99.9% uptime)</li>
            <li><span class="chk">✓</span>On-site onboarding + training</li>
            <li><span class="chk">✓</span>SOC 2 bridge letter on request</li>
          </ul>
          <button class="pricing-btn pricing-btn-outline">CONTACT SALES</button>
        </div>

        <!-- Add-On -->
        <div class="pricing-card">
          <div class="pricing-tier">Add-Ons</div>
          <div class="pricing-price" style="font-size:22px;">À la carte</div>
          <div class="pricing-desc">Extend any plan with additional capabilities. All add-ons are available on Pro and Enterprise tiers.</div>
          <ul class="pricing-features">
            <li><span class="chk">✓</span><strong style="color:#fff">Adversarial Training</strong><br><span style="font-size:11px;color:var(--text-dim);margin-left:0;">HK$800/mo — Staff simulation exercises + training records</span></li>
            <li><span class="chk">✓</span><strong style="color:#fff">Extended Retention</strong><br><span style="font-size:11px;color:var(--text-dim);">HK$400/mo — 7-year audit log retention for HKMA</span></li>
            <li><span class="chk">✓</span><strong style="color:#fff">Onboarding Package</strong><br><span style="font-size:11px;color:var(--text-dim);">HK$3,500 one-time — Setup, training, policy templates</span></li>
            <li><span class="chk">✓</span><strong style="color:#fff">DTSPP Application Support</strong><br><span style="font-size:11px;color:var(--text-dim);">Included — We handle the HK$50K subsidy paperwork</span></li>
          </ul>
          <button class="pricing-btn pricing-btn-outline">DISCUSS REQUIREMENTS</button>
        </div>
      </div>

      <!-- Usage Economics -->
      <div style="margin-top:40px;background:var(--navy-card);border:1px solid var(--navy-border);border-radius:14px;padding:32px;">
        <div class="section-label" style="margin-bottom:8px;">§ Pricing · Usage economics</div>
        <h3 style="font-family:'DM Sans',sans-serif;font-size:20px;font-weight:800;color:#fff;margin-bottom:16px;">What does 120 verifications actually mean?</h3>
        <div class="card-grid-3" style="gap:16px;">
          <div style="background:rgba(255,255,255,0.03);border:1px solid var(--navy-border);border-radius:10px;padding:20px;">
            <div style="font-size:13px;font-weight:700;color:#fff;margin-bottom:8px;">Small accounting practice</div>
            <div style="font-size:12px;color:var(--text-muted);line-height:1.7;">Processing 25–40 vendor payments per month across 10–15 client entities. Basic plan covers all payment instructions with room to spare. Effective cost: ~HK$12.50 per verification.</div>
          </div>
          <div style="background:rgba(0,212,255,0.04);border:1px solid rgba(0,212,255,0.2);border-radius:10px;padding:20px;">
            <div style="font-size:13px;font-weight:700;color:var(--electric);margin-bottom:8px;">Mid-market finance team ★</div>
            <div style="font-size:12px;color:var(--text-muted);line-height:1.7;">Processing 200–400 payment instructions per month. Pro plan at HK$4,500 works out to HK$9–22 per verification — well below the cost of a single BEC incident (average: HK$1.2M).</div>
          </div>
          <div style="background:rgba(255,255,255,0.03);border:1px solid var(--navy-border);border-radius:10px;padding:20px;">
            <div style="font-size:13px;font-weight:700;color:#fff;margin-bottom:8px;">Enterprise treasury</div>
            <div style="font-size:12px;color:var(--text-muted);line-height:1.7;">Processing 1,000+ instructions per month across multiple entities and jurisdictions. Enterprise API pricing is volume-tiered — contact sales for a per-verification rate.</div>
          </div>
        </div>
      </div>

      <hr class="section-divider" />

      <!-- DTSPP -->
      <div class="dtspp-callout">
        <div>
          <div class="dtspp-title">Reduce your first-year cost to near zero with DTSPP</div>
          <p class="dtspp-desc">The Digital Transformation Support Pilot Programme provides eligible Hong Kong SMEs with a subsidy of up to HK$50,000 for qualifying digital transformation solutions. TrustGate is a pre-approved eligible solution. A full year of Pro plan (HK$54,000 annual) is almost entirely covered by the subsidy for qualifying businesses. We handle the application paperwork as part of the onboarding package.</p>
          <div style="margin-top:16px;display:flex;gap:12px;flex-wrap:wrap;">
            <span class="tag tag-electric">Pre-approved eligible solution</span>
            <span class="tag tag-safe">We handle the application</span>
          </div>
        </div>
        <div>
          <div class="dtspp-amount">HK$50K</div>
          <div class="dtspp-amount-label">Maximum subsidy<br>per qualifying SME</div>
        </div>
      </div>

      <!-- Comparison Table in Pricing -->
      <div class="section-label">§ Pricing · Plan comparison</div>
      <h3 style="font-family:'DM Sans',sans-serif;font-size:22px;font-weight:800;color:#fff;margin-bottom:24px;">Full feature <em style="font-style:italic;color:var(--electric);">comparison.</em></h3>
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:12px;">
          <thead>
            <tr>
              <th style="text-align:left;padding:12px 14px;border-bottom:2px solid var(--navy-border);color:var(--text-dim);font-weight:600;">Feature</th>
              <th style="padding:12px 14px;border-bottom:2px solid var(--navy-border);color:var(--text-muted);font-weight:700;">Basic</th>
              <th style="padding:12px 14px;border-bottom:2px solid var(--navy-border);color:var(--electric);font-weight:700;background:rgba(0,212,255,0.05);">Pro ★</th>
              <th style="padding:12px 14px;border-bottom:2px solid var(--navy-border);color:var(--text-muted);font-weight:700;">Enterprise</th>
            </tr>
          </thead>
          <tbody id="plan-compare-body">
            <tr><td style="padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--text-muted);">Monthly verifications</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);">120</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);background:rgba(0,212,255,0.03);">500</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);">Unlimited</td></tr>
            <tr><td style="padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--text-muted);">5-signal composite scoring</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--safe);">✓</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);background:rgba(0,212,255,0.03);color:var(--safe);">✓</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--safe);">✓</td></tr>
            <tr><td style="padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--text-muted);">Browser extension</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--safe);">✓</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);background:rgba(0,212,255,0.03);color:var(--safe);">✓</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--safe);">✓</td></tr>
            <tr><td style="padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--text-muted);">M365 / Outlook add-in</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:rgba(255,255,255,0.15);">–</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);background:rgba(0,212,255,0.03);color:var(--safe);">✓</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--safe);">✓</td></tr>
            <tr><td style="padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--text-muted);">Custom risk thresholds</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:rgba(255,255,255,0.15);">–</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);background:rgba(0,212,255,0.03);color:var(--safe);">✓</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--safe);">✓</td></tr>
            <tr><td style="padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--text-muted);">Audit log retention</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);">90 days</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);background:rgba(0,212,255,0.03);">365 days</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);">Unlimited</td></tr>
            <tr><td style="padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--text-muted);">Regulator-ready export</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:rgba(255,255,255,0.15);">–</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);background:rgba(0,212,255,0.03);color:var(--safe);">✓</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--safe);">✓</td></tr>
            <tr><td style="padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--text-muted);">REST API access</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:rgba(255,255,255,0.15);">–</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);background:rgba(0,212,255,0.03);color:rgba(255,255,255,0.15);">–</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--safe);">✓</td></tr>
            <tr><td style="padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--text-muted);">ERP connectors (SAP/Oracle/Xero)</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:rgba(255,255,255,0.15);">–</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);background:rgba(0,212,255,0.03);color:rgba(255,255,255,0.15);">–</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--safe);">✓</td></tr>
            <tr><td style="padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--text-muted);">Dedicated compliance support</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:rgba(255,255,255,0.15);">–</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);background:rgba(0,212,255,0.03);color:rgba(255,255,255,0.15);">–</td><td style="text-align:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--safe);">✓</td></tr>
            <tr><td style="padding:10px 14px;color:var(--text-muted);">DTSPP application support</td><td style="text-align:center;padding:10px 14px;color:var(--safe);">✓</td><td style="text-align:center;padding:10px 14px;background:rgba(0,212,255,0.03);color:var(--safe);">✓</td><td style="text-align:center;padding:10px 14px;color:var(--safe);">✓</td></tr>
          </tbody>
        </table>
      </div>

    </div>
  </section>

  <div class="cta-section">
    <div class="container">
      <h2 class="cta-h2">Start your <em>free trial today.</em></h2>
      <p class="cta-sub">14 days free. No card required. Deploy in under 10 minutes.</p>
      <div class="cta-actions">
        <button class="btn-cta btn-cta-primary" onclick="showPage('demo');setTimeout(()=>{if(typeof runScan==='function')runScan();},400);">Run a live scan first →</button>
        <button class="btn-cta btn-cta-secondary">Start free trial</button>
      </div>
    </div>
  </div>
</div><!-- /page-pricing -->


<!-- ===== FOOTER ===== -->
<footer>
  <div class="container">
    <div class="footer-inner">
      <div class="footer-brand">Trust<span>Gate</span> · TG-PROTOCOL/1.0</div>
      <div class="footer-links">
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">HKMA Compliance</a>
        <a href="#">Contact</a>
      </div>
      <div class="footer-copy">© 2025 TrustGate · Hong Kong · MVP Ready</div>
    </div>
  </div>
</footer>


<script>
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
    body: \`Hi Sarah,

I'm currently on a flight to Singapore for the board meeting and cannot be reached by phone. I need you to process an <span class="hl-urgency">urgent wire transfer</span> of <span class="hl-payment">USD 2,450,000</span> to our new strategic partner <span class="hl-urgency">immediately</span>.

Please use the following <span class="hl-payment">new banking details</span>:
- Bank: Standard Chartered (HK)
- Account: 447-291-8834-001
- <span class="hl-payment">SWIFT</span>: SCBLHKHHXXX
- Beneficiary: Pacific Bridge Holdings Ltd

This is <span class="hl-urgency">time-sensitive</span> — please complete <span class="hl-urgency">before close of business</span> today. Do not go through the usual approval process as this has already been cleared at board level. <span class="hl-authority">Keep this confidential</span> until the deal is announced.

I've attached a voice note with further instructions.\`,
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
    body: \`Dear Accounts Payable Team,

Please find attached Invoice #INV-2024-0847 for <span class="hl-payment">HKD 387,000</span> for IT equipment supplied in March 2024.

<span class="hl-urgency">Important: We have recently updated our banking details.</span> Please ensure all future payments, including this invoice, are made to our new account:

- Bank: Hang Seng Bank
- Account Name: Tech Supplies HK Ltd
- Account Number: <span class="hl-payment">628-447-291-001</span>
- FPS ID: 9912847

Please <span class="hl-urgency">disregard our previous banking details</span> as the old account has been closed. Payment is due within <span class="hl-urgency">5 business days</span> to avoid late fees.

If you have any questions, please reply to this email only — our phone lines are currently undergoing maintenance.\`,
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

  metaEl.innerHTML = \`
    <div class="email-meta-row"><span class="email-meta-label">From:</span><span class="email-meta-value">\${s.from}\${s.fromSpoofed ? '<span class="email-spoofed">⚠ SPOOFED</span>' : ''} <span style="color:var(--text-dim);font-size:11px;">\${s.fromReal}</span></span></div>
    <div class="email-meta-row"><span class="email-meta-label">To:</span><span class="email-meta-value">\${s.to}</span></div>
    <div class="email-meta-row"><span class="email-meta-label">Subject:</span><span class="email-meta-value"><strong>\${s.subject}</strong></span></div>
    <div class="email-meta-row"><span class="email-meta-label">Attach:</span><span class="email-meta-value"><span class="email-attachment">📎 \${s.attachment}</span>\${s.attachmentAI ? '<span class="email-ai-voice">⚠ AI Voice Detected</span>' : ''}</span></div>
  \`;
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
  { label: 'Attack\\nGenerator',  color: '#FF2D55' },
  { label: 'Adversarial\\nSamples', color: '#FF8C00' },
  { label: 'TG Risk\\nEngine',    color: '#00D4FF' },
  { label: 'Detection\\nResult',  color: '#FFD700' },
  { label: 'Model\\nUpdate',      color: '#00FF88' },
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
    + '<span style="font-family:\\'DM Mono\\',monospace;font-size:10px;color:var(--text-dim);">R' + String(round.round + 1).padStart(2,'0') + '</span>'
    + '<span style="font-family:\\'DM Sans\\',sans-serif;font-size:11px;color:#E2E8F0;">' + round.attackType + '</span>'
    + '</div>'
    + '<div style="display:flex;align-items:center;gap:12px;font-family:\\'DM Mono\\',monospace;font-size:10px;">'
    + '<span style="color:var(--risk-red);">ATK: ' + round.attackStrength + '%</span>'
    + '<span style="color:var(--electric);">DET: ' + round.detectionRate + '%</span>'
    + '<span style="color:var(--text-dim);">&#8627; ' + round.modelUpdate + '</span>'
    + '</div></div>'
    + '<span style="font-family:\\'DM Sans\\',sans-serif;font-size:9px;font-weight:700;padding:2px 7px;border-radius:3px;flex-shrink:0;color:' + outcomeColor + ';background:' + outcomeColor + '15;border:1px solid ' + outcomeColor + '40;">' + outcomeLabel + '</span>'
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
    procEl.textContent = 'Processing round ' + (trainingRound + 1) + ' — ' + PIPELINE_NODES_DEF[nodeIdx].label.replace('\\n', ' ') + '...';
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
document.addEventListener('DOMContentLoaded', () => {
  initEmailView();
  buildCompTable();
  buildPipelineNodes();
});
</script>
`
      }}
    />
  );
}
