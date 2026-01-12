export type Language = 'en' | 'tc';

export interface ProjectPlan {
  meta: {
    title: string;
    summary: string;
    domain: string;
  };
  workItems: WorkItem[];
  timeline: TimelinePhase[];
  risks: Risk[];
  dependencies: Dependency[];
  agentAllocations: AgentAllocation[];
}

export interface WorkItem {
  id: string;
  title: string;
  sourceItem: string;
  description: string;
  deliverable: string;
  assignedAgentId: string;
  complexity: 'Low' | 'Medium' | 'High';
}

export interface TimelinePhase {
  phaseName: string;
  startMonth: number;
  durationMonths: number;
  tasks: string[]; // Task IDs
}

export interface Risk {
  id: string;
  description: string;
  impact: number; // 1-10
  probability: number; // 1-10
  mitigationStrategy: string;
}

export interface Dependency {
  source: string;
  target: string;
  type: 'Blocking' | 'Informational' | 'Feeds Into';
}

export interface AgentAllocation {
  agentId: string;
  taskCategory: string;
  skillRequired: string;
  rationale: string;
}

export interface AgentProfile {
  id: string;
  name: string;
  role: string;
  avatar: string; // Emoji or URL
  capabilities: string[];
}

export interface PainterStyle {
  id: string;
  name: string;
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    border: string;
  };
  font: string;
  description: string;
}
