import type { ProjectCaseStudy } from '../data/portfolio';

interface ArchitectureDiagramProps {
  projectId: ProjectCaseStudy['id'];
}

export function ArchitectureDiagram({ projectId }: ArchitectureDiagramProps) {
  if (projectId === 'deepfake') {
    return (
      <svg
        viewBox="0 0 760 230"
        role="img"
        aria-label="Architecture diagram for Multimodal Deepfake Detection"
        className="h-auto w-full"
      >
        <defs>
          <marker id="arrow-df" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Input */}
        <rect x="12" y="75" width="128" height="78" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="76" y="106" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">Media Upload</text>
        <text x="76" y="126" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Image / Video / Audio</text>
        <text x="76" y="140" textAnchor="middle" fill="var(--text-muted)" fontSize="10">+ Text Caption</text>

        {/* Arrows to 3 encoders */}
        <path d="M 140 114 L 188 46" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-df)" />
        <path d="M 140 114 L 188 114" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-df)" />
        <path d="M 140 114 L 188 182" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-df)" />

        {/* Encoders */}
        <rect x="194" y="18" width="160" height="54" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
        <text x="274" y="42" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="600">ResNet18</text>
        <text x="274" y="59" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Visual Feature Extraction</text>

        <rect x="194" y="87" width="160" height="54" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
        <text x="274" y="111" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="600">BERT</text>
        <text x="274" y="128" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Textual Representation</text>

        <rect x="194" y="156" width="160" height="54" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
        <text x="274" y="180" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="600">PANNs</text>
        <text x="274" y="197" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Audio Feature Extraction</text>

        {/* Arrows to Fusion */}
        <path d="M 354 45 L 408 104" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-df)" />
        <path d="M 354 114 L 408 114" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-df)" />
        <path d="M 354 183 L 408 124" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-df)" />

        {/* Fusion & Inference */}
        <rect x="414" y="75" width="144" height="78" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="486" y="106" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">Multimodal Fusion</text>
        <text x="486" y="124" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Classification Pipeline</text>
        <text x="486" y="139" textAnchor="middle" fill="var(--accent)" fontSize="10">FastAPI Backend</text>

        {/* Arrow to Verdict */}
        <path d="M 558 114 L 602 114" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-df)" />

        {/* Output */}
        <rect x="608" y="75" width="140" height="78" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" />
        <text x="678" y="106" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">Pre-Upload Gate</text>
        <text x="678" y="125" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Real vs. Fake Verdict</text>
        <text x="678" y="140" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Social Platform UI</text>
      </svg>
    );
  }

  if (projectId === 'physiovision') {
    return (
      <svg
        viewBox="0 0 760 210"
        role="img"
        aria-label="Architecture diagram for PhysioVision"
        className="h-auto w-full"
      >
        <defs>
          <marker id="arrow-pv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        <rect x="12" y="65" width="130" height="76" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="77" y="96" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">Camera Feed</text>
        <text x="77" y="115" textAnchor="middle" fill="var(--text-muted)" fontSize="10">OpenCV Frame</text>
        <text x="77" y="129" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Capture</text>

        <path d="M 142 103 L 182 103" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-pv)" />

        <rect x="188" y="65" width="152" height="76" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
        <text x="264" y="94" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="600">MediaPipe Pose</text>
        <text x="264" y="113" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Joint Coordinates &amp; ROM</text>
        <text x="264" y="128" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Posture Verification</text>

        <path d="M 340 103 L 380 103" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-pv)" />

        <rect x="386" y="65" width="144" height="76" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="458" y="95" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">FastAPI + SQLite</text>
        <text x="458" y="114" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Session &amp; Rep Logs</text>
        <text x="458" y="129" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Adherence Storage</text>

        <path d="M 530 103 L 574 58" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-pv)" />
        <path d="M 530 103 L 574 148" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-pv)" />

        <rect x="580" y="24" width="168" height="64" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" />
        <text x="664" y="51" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">Patient Dashboard</text>
        <text x="664" y="69" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">React • Live Feedback</text>

        <rect x="580" y="118" width="168" height="64" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" />
        <text x="664" y="145" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">Therapist Dashboard</text>
        <text x="664" y="163" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">React • Progress &amp; History</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 760 225"
      role="img"
      aria-label="Architecture diagram for Web Vulnerability Scanner"
      className="h-auto w-full"
    >
      <defs>
        <marker id="arrow-vs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="74" width="136" height="76" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="80" y="105" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">React Frontend</text>
      <text x="80" y="123" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Target URL &amp; Scan</text>
      <text x="80" y="137" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Configuration UI</text>

      <path d="M 148 112 L 188 112" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-vs)" />

      <rect x="194" y="74" width="142" height="76" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="265" y="104" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="600">Flask Backend</text>
      <text x="265" y="122" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Docker Containerized</text>
      <text x="265" y="137" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Scan Orchestrator</text>

      <path d="M 336 112 L 382 44" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-vs)" />
      <path d="M 336 112 L 382 112" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-vs)" />
      <path d="M 336 112 L 382 180" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-vs)" />

      <rect x="388" y="18" width="146" height="50" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="461" y="40" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">Nmap</text>
      <text x="461" y="56" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Port &amp; Service Recon</text>

      <rect x="388" y="87" width="146" height="50" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="461" y="109" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">Nikto</text>
      <text x="461" y="125" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Web Server Audit</text>

      <rect x="388" y="156" width="146" height="50" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="461" y="178" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">SQLMap</text>
      <text x="461" y="194" textAnchor="middle" fill="var(--text-muted)" fontSize="10">SQLi Testing</text>

      <path d="M 534 43 L 584 102" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-vs)" />
      <path d="M 534 112 L 584 112" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-vs)" />
      <path d="M 534 181 L 584 122" stroke="var(--accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-vs)" />

      <rect x="590" y="70" width="158" height="84" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="669" y="100" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">SQLite &amp; Reports</text>
      <text x="669" y="119" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">CVSS Assessment</text>
      <text x="669" y="135" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">HTML / PDF / JSON / CSV</text>
    </svg>
  );
}
