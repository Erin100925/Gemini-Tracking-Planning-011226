import React, { useState, useEffect, useRef } from 'react';
import { ProjectPlan, PainterStyle, Language, AgentProfile } from './types';
import { PAINTER_STYLES, DEMO_PROJECT_PLAN, I18N, AGENTS } from './constants';
import { generateProjectPlan } from './services/geminiService';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  ScatterChart, Scatter, ZAxis, Cell, CartesianGrid, Legend
} from 'recharts';
import * as d3 from 'd3';
import { 
  Palette, RefreshCw, Languages, Check, LayoutGrid, 
  List, Calendar, Users, AlertTriangle, GitMerge, Sun, Moon, Loader2
} from 'lucide-react';

// --- Sub-Components ---

// 1. Style Jackpot
const StyleJackpot: React.FC<{ 
  onSelect: (style: PainterStyle) => void, 
  currentStyle: PainterStyle,
  lang: Language 
}> = ({ onSelect, currentStyle, lang }) => {
  const [spinning, setSpinning] = useState(false);
  const [displayStyle, setDisplayStyle] = useState(currentStyle);

  const handleSpin = () => {
    setSpinning(true);
    let spins = 0;
    const maxSpins = 20;
    const interval = setInterval(() => {
      const randomStyle = PAINTER_STYLES[Math.floor(Math.random() * PAINTER_STYLES.length)];
      setDisplayStyle(randomStyle);
      spins++;
      if (spins >= maxSpins) {
        clearInterval(interval);
        setSpinning(false);
        onSelect(randomStyle);
      }
    }, 100);
  };

  return (
    <div className="flex items-center gap-4 p-4 rounded-xl glass-panel shadow-lg" style={{ borderColor: currentStyle.palette.border }}>
      <button 
        onClick={handleSpin} 
        disabled={spinning}
        className="flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 text-white shadow-md"
        style={{ backgroundColor: currentStyle.palette.accent }}
      >
        <RefreshCw className={spinning ? "animate-spin" : ""} />
        {I18N[lang].jackpot}
      </button>
      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-widest opacity-70" style={{ color: currentStyle.palette.text }}>Current Style</span>
        <span className="text-xl font-bold" style={{ color: currentStyle.palette.primary, fontFamily: currentStyle.font }}>
          {displayStyle.name}
        </span>
      </div>
    </div>
  );
};

// 2. Dashboard Views

const WorkTableView: React.FC<{ plan: ProjectPlan, style: PainterStyle }> = ({ plan, style }) => (
  <div className="overflow-x-auto rounded-lg shadow-xl" style={{ backgroundColor: style.palette.surface }}>
    <table className="w-full text-left border-collapse">
      <thead>
        <tr style={{ backgroundColor: style.palette.primary, color: '#fff' }}>
          <th className="p-4">ID</th>
          <th className="p-4">Task</th>
          <th className="p-4">Agent</th>
          <th className="p-4">Complexity</th>
          <th className="p-4">Deliverable</th>
        </tr>
      </thead>
      <tbody style={{ color: style.palette.text }}>
        {plan.workItems.map((item, idx) => (
          <tr key={item.id} className="border-b transition-colors hover:bg-black/5" style={{ borderColor: style.palette.border }}>
            <td className="p-4 font-mono text-sm opacity-70">{item.id}</td>
            <td className="p-4 font-bold">{item.title}</td>
            <td className="p-4">
              <span className="px-2 py-1 rounded-full text-xs font-bold bg-opacity-20" style={{ backgroundColor: style.palette.secondary, color: style.palette.text }}>
                {AGENTS.find(a => a.id === item.assignedAgentId)?.avatar || '🤖'} {item.assignedAgentId}
              </span>
            </td>
            <td className="p-4">
              <span className={`px-2 py-1 rounded text-xs ${item.complexity === 'High' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                {item.complexity}
              </span>
            </td>
            <td className="p-4 text-sm">{item.deliverable}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const TimelineView: React.FC<{ plan: ProjectPlan, style: PainterStyle }> = ({ plan, style }) => {
  const data = plan.timeline.map(t => ({
    name: t.phaseName,
    start: t.startMonth,
    duration: t.durationMonths,
    end: t.startMonth + t.durationMonths
  }));

  return (
    <div className="h-96 p-4 rounded-lg shadow-xl" style={{ backgroundColor: style.palette.surface }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          barSize={40}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <XAxis type="number" hide />
          <YAxis dataKey="name" type="category" width={150} tick={{ fill: style.palette.text, fontSize: 12 }} />
          <Tooltip 
            contentStyle={{ backgroundColor: style.palette.background, borderColor: style.palette.border, color: style.palette.text }}
          />
          {/* Invisible bar for offset */}
          <Bar dataKey="start" stackId="a" fill="transparent" />
          {/* Visible bar for duration */}
          <Bar dataKey="duration" stackId="a" fill={style.palette.secondary} radius={[0, 10, 10, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

const AgentMatrixView: React.FC<{ plan: ProjectPlan, style: PainterStyle }> = ({ plan, style }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    {plan.agentAllocations.map((alloc, idx) => {
      const agent = AGENTS.find(a => a.id === alloc.agentId);
      return (
        <div 
          key={idx} 
          className="p-6 rounded-xl shadow-lg transform transition-all hover:-translate-y-2"
          style={{ backgroundColor: style.palette.surface, borderTop: `4px solid ${style.palette.accent}` }}
        >
          <div className="text-4xl mb-4">{agent?.avatar}</div>
          <h3 className="text-lg font-bold mb-1" style={{ color: style.palette.primary }}>{agent?.name}</h3>
          <p className="text-sm font-mono opacity-60 mb-4" style={{ color: style.palette.text }}>{alloc.taskCategory}</p>
          <div className="p-3 rounded bg-black/5 mb-2">
            <div className="text-xs uppercase font-bold mb-1 opacity-50">Skill Required</div>
            <div className="text-sm" style={{ color: style.palette.text }}>{alloc.skillRequired}</div>
          </div>
          <p className="text-xs italic opacity-70" style={{ color: style.palette.text }}>"{alloc.rationale}"</p>
        </div>
      );
    })}
  </div>
);

const RiskHeatmapView: React.FC<{ plan: ProjectPlan, style: PainterStyle }> = ({ plan, style }) => {
  const data = plan.risks.map(r => ({
    x: r.probability,
    y: r.impact,
    z: 100, // Size
    name: r.description,
    mitigation: r.mitigationStrategy
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="p-3 shadow-lg rounded border max-w-xs z-50" style={{ backgroundColor: style.palette.background, borderColor: style.palette.border }}>
          <p className="font-bold mb-2" style={{ color: style.palette.primary }}>{data.name}</p>
          <p className="text-xs mb-1">Impact: {data.y}, Prob: {data.x}</p>
          <p className="text-xs italic" style={{ color: style.palette.secondary }}>{data.mitigation}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-96 p-4 rounded-lg shadow-xl" style={{ backgroundColor: style.palette.surface }}>
       <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={style.palette.border} />
          <XAxis type="number" dataKey="x" name="Probability" unit="/10" domain={[0, 10]} stroke={style.palette.text} label={{ value: 'Probability', position: 'bottom', fill: style.palette.text }} />
          <YAxis type="number" dataKey="y" name="Impact" unit="/10" domain={[0, 10]} stroke={style.palette.text} label={{ value: 'Impact', angle: -90, position: 'insideLeft', fill: style.palette.text }} />
          <ZAxis type="number" dataKey="z" range={[100, 500]} />
          <Tooltip content={<CustomTooltip />} />
          <Scatter name="Risks" data={data} fill={style.palette.accent}>
             {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.y > 7 && entry.x > 7 ? '#ef4444' : style.palette.accent} />
              ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

const DependencyGraphView: React.FC<{ plan: ProjectPlan, style: PainterStyle }> = ({ plan, style }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous

    const width = svgRef.current.clientWidth;
    const height = 500;

    const nodes = plan.workItems.map(w => ({ id: w.id, group: 1, title: w.title }));
    const links = plan.dependencies.map(d => ({ source: d.source, target: d.target, type: d.type }));

    // Safety check for links
    const nodeIds = new Set(nodes.map(n => n.id));
    const validLinks = links.filter(l => nodeIds.has(l.source) && nodeIds.has(l.target));

    const simulation = d3.forceSimulation(nodes as any)
      .force("link", d3.forceLink(validLinks).id((d: any) => d.id).distance(150))
      .force("charge", d3.forceManyBody().strength(-400))
      .force("center", d3.forceCenter(width / 2, height / 2));

    // Arrowhead
    svg.append("defs").selectAll("marker")
      .data(["end"])
      .enter().append("marker")
      .attr("id", "arrow")
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 25)
      .attr("refY", 0)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-5L10,0L0,5")
      .attr("fill", style.palette.text);

    const link = svg.append("g")
      .selectAll("line")
      .data(validLinks)
      .enter().append("line")
      .attr("stroke-width", 2)
      .attr("stroke", style.palette.border)
      .attr("marker-end", "url(#arrow)");

    const node = svg.append("g")
      .selectAll("circle")
      .data(nodes)
      .enter().append("g")
      .call(d3.drag()
          .on("start", (event, d: any) => {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on("drag", (event, d: any) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on("end", (event, d: any) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          }) as any);

    node.append("circle")
      .attr("r", 20)
      .attr("fill", style.palette.primary)
      .attr("stroke", "#fff")
      .attr("stroke-width", 2);

    node.append("text")
      .text(d => d.id)
      .attr("x", 0)
      .attr("y", 5)
      .attr("text-anchor", "middle")
      .attr("fill", "#fff")
      .attr("font-size", "10px")
      .attr("font-family", "sans-serif");
      
    // Tooltip simulation
    node.append("title")
      .text(d => d.title);

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node
        .attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

  }, [plan, style]);

  return (
    <div className="rounded-lg shadow-xl overflow-hidden" style={{ backgroundColor: style.palette.surface }}>
      <svg ref={svgRef} className="w-full h-[500px]" />
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [style, setStyle] = useState<PainterStyle>(PAINTER_STYLES[0]);
  const [darkMode, setDarkMode] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<ProjectPlan | null>(null);
  const [activeTab, setActiveTab] = useState<'work' | 'timeline' | 'matrix' | 'risks' | 'deps'>('work');

  // Load API Key from env if present (for real usage), though we use demo mostly here
  const API_KEY = process.env.API_KEY || '';

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setIsLoading(true);
    
    // Check for "Demo Mode" trigger or if API Key is missing, default to Demo
    if (!API_KEY) {
        // Simulate loading time
        setTimeout(() => {
            setPlan(DEMO_PROJECT_PLAN);
            setIsLoading(false);
        }, 2000);
        return;
    }

    try {
      const generated = await generateProjectPlan(API_KEY, input);
      setPlan(generated);
    } catch (e) {
      console.error(e);
      alert("Error generating plan. Please ensure API Key is valid or use Demo.");
      // Fallback to demo on error for user experience in this context
      setPlan(DEMO_PROJECT_PLAN); 
    } finally {
      setIsLoading(false);
    }
  };

  const loadDemo = () => {
    setIsLoading(true);
    setTimeout(() => {
        setPlan(DEMO_PROJECT_PLAN);
        setIsLoading(false);
    }, 1500);
  };

  // Dynamic Styles
  const appStyle = {
    backgroundColor: style.palette.background,
    color: style.palette.text,
    fontFamily: style.font === 'serif' ? 'Merriweather, serif' : style.font === 'mono' ? 'Fira Code, monospace' : 'Inter, sans-serif',
    transition: 'all 0.5s ease'
  };

  return (
    <div className={`min-h-screen w-full transition-colors duration-500 ${darkMode ? 'dark' : ''}`} style={appStyle}>
      
      {/* Header */}
      <header className="sticky top-0 z-50 glass-panel border-b shadow-sm" style={{ borderColor: style.palette.border }}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: style.palette.primary }}>
               <LayoutGrid className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">{I18N[lang].title}</h1>
          </div>
          
          <div className="flex items-center gap-4">
             {/* Lang Toggle */}
            <button 
              onClick={() => setLang(l => l === 'en' ? 'tc' : 'en')}
              className="p-2 rounded-full hover:bg-black/10 transition-colors"
              title="Switch Language"
            >
              <Languages className="w-5 h-5" />
            </button>

            {/* Dark/Light Toggle - note: painter styles override this mostly, but useful for base resets */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-black/10 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        
        {/* Top Controls: Jackpot */}
        <div className="mb-12 flex flex-col md:flex-row justify-between items-end md:items-center gap-6">
          <div>
             <h2 className="text-4xl font-extrabold mb-2" style={{ color: style.palette.primary }}>
               {plan ? plan.meta.title : I18N[lang].subtitle}
             </h2>
             <p className="opacity-70 max-w-2xl text-lg">
                {plan ? plan.meta.summary : "Experience AI project management through the lens of history's greatest artists."}
             </p>
          </div>
          <StyleJackpot onSelect={setStyle} currentStyle={style} lang={lang} />
        </div>

        {!plan ? (
          /* Input Phase */
          <div className="max-w-4xl mx-auto mt-12 animate-fade-in-up">
            <div className="glass-panel p-8 rounded-2xl shadow-2xl" style={{ borderColor: style.palette.border }}>
              <textarea 
                className="w-full h-64 p-6 rounded-xl text-lg focus:outline-none focus:ring-2 resize-none bg-opacity-50"
                style={{ 
                    backgroundColor: style.palette.surface, 
                    color: style.palette.text,
                    ringColor: style.palette.accent 
                }}
                placeholder={I18N[lang].inputPlaceholder}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              
              <div className="mt-6 flex gap-4 justify-end">
                <button 
                   onClick={loadDemo}
                   className="px-6 py-3 rounded-lg font-medium opacity-70 hover:opacity-100 transition-opacity flex items-center gap-2"
                   style={{ color: style.palette.text }}
                >
                   {I18N[lang].demo}
                </button>
                <button 
                  onClick={handleGenerate}
                  disabled={isLoading}
                  className="px-8 py-3 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center gap-2"
                  style={{ backgroundColor: style.palette.primary, color: '#fff' }}
                >
                  {isLoading ? <Loader2 className="animate-spin" /> : null}
                  {isLoading ? I18N[lang].analyzing : I18N[lang].generate}
                </button>
              </div>
            </div>
            
            {/* Features Teaser */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 opacity-60">
               <div className="text-center">
                  <GitMerge className="w-8 h-8 mx-auto mb-2" />
                  <h3 className="font-bold">Automated Work Breakdown</h3>
               </div>
               <div className="text-center">
                  <Calendar className="w-8 h-8 mx-auto mb-2" />
                  <h3 className="font-bold">Smart Timeline Scheduling</h3>
               </div>
               <div className="text-center">
                  <Users className="w-8 h-8 mx-auto mb-2" />
                  <h3 className="font-bold">Agentic Resource Matching</h3>
               </div>
            </div>
          </div>
        ) : (
          /* Dashboard Phase */
          <div className="animate-fade-in">
             {/* Navigation Tabs */}
             <div className="flex flex-wrap gap-2 mb-8 p-2 rounded-xl glass-panel w-fit mx-auto" style={{ borderColor: style.palette.border }}>
               {[
                 { id: 'work', icon: List, label: I18N[lang].tabs.work },
                 { id: 'timeline', icon: Calendar, label: I18N[lang].tabs.timeline },
                 { id: 'matrix', icon: Users, label: I18N[lang].tabs.matrix },
                 { id: 'risks', icon: AlertTriangle, label: I18N[lang].tabs.risks },
                 { id: 'deps', icon: GitMerge, label: I18N[lang].tabs.deps }
               ].map((tab) => (
                 <button
                   key={tab.id}
                   onClick={() => setActiveTab(tab.id as any)}
                   className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${activeTab === tab.id ? 'shadow-md scale-105' : 'opacity-60 hover:opacity-100'}`}
                   style={{ 
                     backgroundColor: activeTab === tab.id ? style.palette.primary : 'transparent',
                     color: activeTab === tab.id ? '#fff' : style.palette.text 
                   }}
                 >
                   <tab.icon className="w-4 h-4" />
                   {tab.label}
                 </button>
               ))}
             </div>

             {/* Main Content Area */}
             <div className="min-h-[500px]">
                {activeTab === 'work' && <WorkTableView plan={plan} style={style} />}
                {activeTab === 'timeline' && <TimelineView plan={plan} style={style} />}
                {activeTab === 'matrix' && <AgentMatrixView plan={plan} style={style} />}
                {activeTab === 'risks' && <RiskHeatmapView plan={plan} style={style} />}
                {activeTab === 'deps' && <DependencyGraphView plan={plan} style={style} />}
             </div>
             
             <div className="mt-12 text-center opacity-50 text-sm">
                Generated by Gemini Agentic Orchestrator • Style: {style.name}
             </div>
          </div>
        )}

      </main>
    </div>
  );
}
