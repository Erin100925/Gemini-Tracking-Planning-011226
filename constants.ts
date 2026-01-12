import { PainterStyle, ProjectPlan, AgentProfile } from './types';

export const PAINTER_STYLES: PainterStyle[] = [
  {
    id: 'vangogh',
    name: 'Vincent van Gogh',
    palette: { primary: '#1d4e89', secondary: '#f7b731', accent: '#e17055', background: '#0b1e3b', surface: '#16325B', text: '#ffffff', border: '#f7b731' },
    font: 'serif',
    description: 'Starry Night Blues & Sunflowers'
  },
  {
    id: 'monet',
    name: 'Claude Monet',
    palette: { primary: '#6c5ce7', secondary: '#81ecec', accent: '#fd79a8', background: '#dfe6e9', surface: '#ffffff', text: '#2d3436', border: '#a29bfe' },
    font: 'sans',
    description: 'Impressionist Water Lilies'
  },
  {
    id: 'picasso',
    name: 'Pablo Picasso',
    palette: { primary: '#d63031', secondary: '#fdcb6e', accent: '#0984e3', background: '#f5f6fa', surface: '#ffffff', text: '#2d3436', border: '#2d3436' },
    font: 'mono',
    description: 'Cubist High Contrast'
  },
  {
    id: 'dali',
    name: 'Salvador Dali',
    palette: { primary: '#e17055', secondary: '#fab1a0', accent: '#6c5ce7', background: '#2d3436', surface: '#353b48', text: '#dfe6e9', border: '#fab1a0' },
    font: 'serif',
    description: 'Surrealist Dreams'
  },
  {
    id: 'warhol',
    name: 'Andy Warhol',
    palette: { primary: '#e84393', secondary: '#00cec9', accent: '#fdcb6e', background: '#ffffff', surface: '#ffeaa7', text: '#2d3436', border: '#e84393' },
    font: 'sans',
    description: 'Pop Art Explosion'
  },
  {
    id: 'rembrandt',
    name: 'Rembrandt',
    palette: { primary: '#634224', secondary: '#A07648', accent: '#D4AF37', background: '#1a1209', surface: '#2c1e10', text: '#f1e6d0', border: '#8b6b43' },
    font: 'serif',
    description: 'Baroque Chiaroscuro'
  },
  {
    id: 'mondrian',
    name: 'Piet Mondrian',
    palette: { primary: '#ff0000', secondary: '#0000ff', accent: '#ffff00', background: '#ffffff', surface: '#f0f0f0', text: '#000000', border: '#000000' },
    font: 'sans',
    description: 'Neoplasticism Grid'
  },
  {
    id: 'pollock',
    name: 'Jackson Pollock',
    palette: { primary: '#2d3436', secondary: '#dfe6e9', accent: '#ff7675', background: '#f5f6fa', surface: '#ffffff', text: '#2d3436', border: '#636e72' },
    font: 'mono',
    description: 'Abstract Expressionist Splatter'
  },
  {
    id: 'kahlo',
    name: 'Frida Kahlo',
    palette: { primary: '#009432', secondary: '#EA2027', accent: '#F79F1F', background: '#f7f1e3', surface: '#ffffff', text: '#2C3A47', border: '#006266' },
    font: 'serif',
    description: 'Mexican Folk Vibration'
  },
  {
    id: 'hokusai',
    name: 'Katsushika Hokusai',
    palette: { primary: '#0652DD', secondary: '#1289A7', accent: '#ffda79', background: '#dff9fb', surface: '#ffffff', text: '#130f40', border: '#1B1464' },
    font: 'serif',
    description: 'Great Wave Blues'
  },
  {
    id: 'matisse',
    name: 'Henri Matisse',
    palette: { primary: '#ED4C67', secondary: '#B53471', accent: '#12CBC4', background: '#fff0f3', surface: '#ffffff', text: '#2d3436', border: '#FDA7DF' },
    font: 'sans',
    description: 'Fauvist Cutouts'
  },
  {
    id: 'munch',
    name: 'Edvard Munch',
    palette: { primary: '#e67e22', secondary: '#c0392b', accent: '#2c3e50', background: '#341f97', surface: '#4b3b9b', text: '#ecf0f1', border: '#e67e22' },
    font: 'serif',
    description: 'Expressionist Scream'
  },
  {
    id: 'klimt',
    name: 'Gustav Klimt',
    palette: { primary: '#d4af37', secondary: '#cd6133', accent: '#218c74', background: '#1e272e', surface: '#2f3640', text: '#d4af37', border: '#d4af37' },
    font: 'serif',
    description: 'Golden Phase'
  },
  {
    id: 'okeeffe',
    name: 'Georgia O\'Keeffe',
    palette: { primary: '#ff9ff3', secondary: '#f368e0', accent: '#ffcccc', background: '#fff5f7', surface: '#ffffff', text: '#5f27cd', border: '#ff9ff3' },
    font: 'sans',
    description: 'Modernist Floral'
  },
  {
    id: 'basquiat',
    name: 'Jean-Michel Basquiat',
    palette: { primary: '#000000', secondary: '#e74c3c', accent: '#f1c40f', background: '#ecf0f1', surface: '#ffffff', text: '#000000', border: '#2c3e50' },
    font: 'mono',
    description: 'Neo-Expressionist Graffiti'
  },
  {
    id: 'hopper',
    name: 'Edward Hopper',
    palette: { primary: '#2c3e50', secondary: '#2980b9', accent: '#e67e22', background: '#ecf0f1', surface: '#bdc3c7', text: '#2c3e50', border: '#34495e' },
    font: 'sans',
    description: 'Realist Solitude'
  },
  {
    id: 'rothko',
    name: 'Mark Rothko',
    palette: { primary: '#c0392b', secondary: '#e74c3c', accent: '#d35400', background: '#7f8c8d', surface: '#95a5a6', text: '#ecf0f1', border: '#c0392b' },
    font: 'sans',
    description: 'Color Field'
  },
  {
    id: 'kandinsky',
    name: 'Wassily Kandinsky',
    palette: { primary: '#3498db', secondary: '#9b59b6', accent: '#f1c40f', background: '#ffffff', surface: '#f0f0f0', text: '#2c3e50', border: '#e74c3c' },
    font: 'sans',
    description: 'Abstract Geometrics'
  },
  {
    id: 'vermeer',
    name: 'Johannes Vermeer',
    palette: { primary: '#2980b9', secondary: '#f1c40f', accent: '#ecf0f1', background: '#2c3e50', surface: '#34495e', text: '#ecf0f1', border: '#2980b9' },
    font: 'serif',
    description: 'Dutch Golden Light'
  },
  {
    id: 'michelangelo',
    name: 'Michelangelo',
    palette: { primary: '#7f8c8d', secondary: '#95a5a6', accent: '#bdc3c7', background: '#ecf0f1', surface: '#ffffff', text: '#2c3e50', border: '#7f8c8d' },
    font: 'serif',
    description: 'High Renaissance Stone'
  }
];

export const DEMO_PROJECT_PLAN: ProjectPlan = {
  meta: {
    title: "Medical Device Source Tracking & UDI System Regulation",
    summary: "A comprehensive government initiative to regulate medical device tracking, enhance UDI data quality, and implement AI-driven monitoring systems.",
    domain: "Healthcare / Regulatory"
  },
  workItems: [
    { id: "1.1", title: "International Regulatory Research", sourceItem: "Item (一)", description: "Monitor IMDRF, GHWP, US, EU, KR, CN, SG for UDI regulations.", deliverable: "Comparative Analysis Report", assignedAgentId: "regulatory_expert", complexity: "High" },
    { id: "2.1", title: "Consultation Service Desk", sourceItem: "Item (二)", description: "Setup helpdesk for UDI inquiries. Maintain FAQ.", deliverable: "Monthly Logs & FAQ", assignedAgentId: "support_lead", complexity: "Low" },
    { id: "3.1", title: "UDI Data Quality Control", sourceItem: "Item (三)", description: "Analyze 500k+ UDI records. Detect errors.", deliverable: "Analysis Report", assignedAgentId: "data_analyst", complexity: "High" },
    { id: "3.2", title: "Vendor Correction Tracking", sourceItem: "Item (三)", description: "Contact vendors with error logs and verify fixes.", deliverable: "Correction Log", assignedAgentId: "support_lead", complexity: "Medium" },
    { id: "6.1", title: "Supply Chain Traceability", sourceItem: "Item (六)", description: "Analyze de-identified data for upstream/downstream flow.", deliverable: "Supply Chain Report", assignedAgentId: "data_analyst", complexity: "High" },
    { id: "7.1", title: "Smart Warning Strategy", sourceItem: "Item (七)", description: "Develop audit strategies for preservation of source/flow data.", deliverable: "Audit Strategy Doc", assignedAgentId: "tech_architect", complexity: "High" },
    { id: "10.1", title: "AI Feasibility Study", sourceItem: "Item (十)", description: "Research global AI use in MedTech (tracking/alerting).", deliverable: "Feasibility Report", assignedAgentId: "tech_architect", complexity: "High" }
  ],
  timeline: [
    { phaseName: "Phase 1: Research", startMonth: 0, durationMonths: 2, tasks: ["1.1", "2.1", "9.1"] },
    { phaseName: "Phase 2: Data Ops", startMonth: 2, durationMonths: 6, tasks: ["3.1", "6.1", "3.2"] },
    { phaseName: "Phase 3: Strategy", startMonth: 5, durationMonths: 6, tasks: ["7.1", "10.1", "8.1"] }
  ],
  risks: [
    { id: "r1", description: "Vendor non-compliance in correcting UDI errors", impact: 9, probability: 8, mitigationStrategy: "Automated email reminders and escalation to authority." },
    { id: "r2", description: "Incompatibility between local TUDID and WHO systems", impact: 8, probability: 5, mitigationStrategy: "Early API compatibility study (Phase 1)." },
    { id: "r3", description: "AI Feasibility study finds no viable cost-effective solution", impact: 5, probability: 3, mitigationStrategy: "Focus report on 'Future Trends' rather than immediate implementation." }
  ],
  dependencies: [
    { source: "3.1", target: "6.1", type: "Feeds Into" },
    { source: "1.1", target: "7.1", type: "Informational" },
    { source: "8.1", target: "9.1", type: "Blocking" }
  ],
  agentAllocations: [
    { agentId: "regulatory_expert", taskCategory: "Regulation", skillRequired: "Legal Analysis", rationale: "Requires interpreting complex legal texts across multiple countries." },
    { agentId: "data_analyst", taskCategory: "Data Ops", skillRequired: "Big Data Processing", rationale: "Requires handling 500k+ records and statistical analysis." },
    { agentId: "support_lead", taskCategory: "Support", skillRequired: "Communication", rationale: "Public-facing interaction and query summarization." },
    { agentId: "tech_architect", taskCategory: "Strategy & AI", skillRequired: "System Design", rationale: "Requires knowledge of Smart Warning systems and AI tech stacks." }
  ]
};

export const AGENTS: AgentProfile[] = [
  { id: "regulatory_expert", name: "Regulatory Specialist", role: "Legal", avatar: "⚖️", capabilities: ["Analysis", "Compliance"] },
  { id: "data_analyst", name: "Data Scientist", role: "Analytics", avatar: "📊", capabilities: ["Mining", "Python"] },
  { id: "support_lead", name: "Support Lead", role: "Ops", avatar: "🎧", capabilities: ["Communication", "CRM"] },
  { id: "tech_architect", name: "Tech Architect", role: "Engineering", avatar: "💻", capabilities: ["System Design", "AI"] },
];

export const I18N = {
  en: {
    title: "Agentic Orchestrator",
    subtitle: "Transforming chaos into structure with AI",
    inputPlaceholder: "Paste your project description here...",
    generate: "Generate Plan",
    demo: "Load Medical Demo",
    analyzing: "AI Agents are analyzing...",
    tabs: {
      work: "Work Breakdown",
      timeline: "Timeline",
      matrix: "Agent Matrix",
      risks: "Risk Heatmap",
      deps: "Dependencies"
    },
    jackpot: "Spin for Style",
    edit: "Edit Plan",
    save: "Save Changes",
    download: "Download Report",
    editMode: "Editing Mode Active"
  },
  tc: {
    title: "AI 代理協調器",
    subtitle: "利用 AI 將混亂轉化為結構",
    inputPlaceholder: "在此貼上您的專案描述...",
    generate: "生成計畫",
    demo: "載入醫療範例",
    analyzing: "AI 代理正在分析...",
    tabs: {
      work: "工作細分",
      timeline: "時間軸",
      matrix: "代理矩陣",
      risks: "風險熱圖",
      deps: "依賴關係"
    },
    jackpot: "旋轉風格",
    edit: "編輯計畫",
    save: "儲存變更",
    download: "下載報告",
    editMode: "編輯模式已開啟"
  }
};
