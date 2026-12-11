export function EnterpriseSchematic() {
  return (
    <svg
      viewBox="0 0 420 220"
      fill="none"
      xmlns="http://w3.org"
      className="h-auto w-full rounded-xl border border-slate-800 bg-slate-950/90 p-3"
      role="img"
      aria-label="Generic Enterprise Printing Fleet Architecture Diagram"
    >
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.75" />
        </pattern>
      </defs>
      <rect width="420" height="220" rx="8" fill="url(#grid)" />

      {/* Central Multifunction Device Schematic */}
      <rect x="145" y="42" width="130" height="96" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="1.75" />
      <rect x="165" y="28" width="90" height="14" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
      <rect x="162" y="58" width="96" height="26" rx="4" fill="#1e293b" stroke="#334155" strokeWidth="1" />
      <circle cx="246" cy="71" r="4" fill="#10b981" />
      <line x1="172" y1="67" x2="218" y2="67" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <line x1="172" y1="75" x2="202" y2="75" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      <rect x="165" y="96" width="90" height="28" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
      <line x1="178" y1="110" x2="242" y2="110" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Left Node: Corporate Procurement */}
      <rect x="20" y="65" width="88" height="52" rx="8" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
      <text x="64" y="88" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="700">OFFICE FLEET</text>
      <text x="64" y="102" textAnchor="middle" fill="#94a3b8" fontSize="8">RFQ &amp; SLA Control</text>
      <line x1="108" y1="91" x2="145" y2="91" stroke="#10b981" strokeWidth="1.5" />

      {/* Right Node: Verified Vendors */}
      <rect x="312" y="65" width="88" height="52" rx="8" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
      <text x="356" y="88" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="700">VENDOR GRID</text>
      <text x="356" y="102" textAnchor="middle" fill="#94a3b8" fontSize="8">AMC &amp; Bulk Supply</text>
      <line x1="275" y1="91" x2="312" y2="91" stroke="#10b981" strokeWidth="1.5" />

      {/* Bottom Governance Bar */}
      <rect x="55" y="162" width="310" height="36" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1.2" />
      <text x="210" y="184" textAnchor="middle" fill="#34d399" fontSize="9" fontWeight="600">
        BRAND-NEUTRAL TAXONOMY • POLICY #5 REMOTE AUTH • AUDIT LOGGED
      </text>
      <line x1="210" y1="138" x2="210" y2="162" stroke="#475569" strokeWidth="1.5" />
    </svg>
  );
}
