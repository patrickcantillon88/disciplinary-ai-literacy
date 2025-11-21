import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, 
  Users, 
  Sparkles, 
  BookOpen, 
  GraduationCap, 
  ArrowRight, 
  Bot, 
  CheckCircle2,
  AlertCircle,
  Lightbulb
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Card = ({ className, children }: { className?: string, children: React.ReactNode }) => (
  <div className={cn("glass-card rounded-xl p-6 transition-all duration-300 hover:bg-white/80 hover:shadow-2xl", className)}>
    {children}
  </div>
);

const Badge = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <span className={cn("px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20", className)}>
    {children}
  </span>
);

// --- Data ---

const CORE_CONCEPTS = [
  {
    title: "Disciplinary Integration",
    icon: <BookOpen className="w-6 h-6 text-teal-700" />,
    description: "AI literacy isn't a generic skill. It must be embedded within specific subjects—teaching how AI impacts history, science, or math differently.",
    color: "from-teal-500/10 to-teal-600/5"
  },
  {
    title: "Student Expertise",
    icon: <GraduationCap className="w-6 h-6 text-slate-600" />,
    description: "Knowledge matters. Experts can critique AI; novices might passively accept it. We must build foundational knowledge to enable critical AI use.",
    color: "from-slate-500/10 to-slate-600/5"
  },
  {
    title: "Collaboration vs. Automation",
    icon: <Users className="w-6 h-6 text-orange-600" />,
    description: "AI is a partner, not a replacement. The goal is to extend thinking, not outsource it. Students should analyze and critique, not just receive answers.",
    color: "from-orange-500/10 to-orange-600/5"
  },
  {
    title: "Role of the Teacher",
    icon: <Sparkles className="w-6 h-6 text-indigo-600" />,
    description: "Teachers are mediators. They guide students to use AI in context, helping them navigate biases and use tools as intellectual collaborators.",
    color: "from-indigo-500/10 to-indigo-600/5"
  },
  {
    title: "Frameworks & Implementation",
    icon: <Brain className="w-6 h-6 text-rose-600" />,
    description: "Schools need specific frameworks that map disciplinary knowledge to AI capabilities, addressing ethics, bias, and critical thinking in every field.",
    color: "from-rose-500/10 to-rose-600/5"
  }
];

// --- Interactive Lab Component ---

const InteractiveLab = () => {
  const [subject, setSubject] = useState<string>("");
  const [topic, setTopic] = useState<string>("");
  const [expertise, setExpertise] = useState<"novice" | "expert">("novice");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const generateStrategy = async () => {
    if (!subject || !topic) return;
    setLoading(true);
    
    // Simulating AI generation for the MVP/Prototype
    setTimeout(() => {
      const strategies = {
        novice: `
### Strategy for Novices: Scaffolding Understanding
**Subject:** ${subject} | **Topic:** ${topic}

1. **Concept Visualization**: Use AI to generate simple analogies or visual diagrams explaining ${topic}.
2. **Guided Inquiry**: Don't ask "What is the answer?". Ask AI "What are three key questions I should ask to understand ${topic}?"
3. **Verification**: Have students verify one AI-generated fact using their textbook.

*Goal: Build confidence and foundational vocabulary without over-reliance.*
        `,
        expert: `
### Strategy for Experts: Critical Expansion
**Subject:** ${subject} | **Topic:** ${topic}

1. **Gap Analysis**: Ask AI to explain ${topic}, then have the student identify what the AI missed or oversimplified based on their deep knowledge.
2. **Counter-Argument**: Challenge the student to debate the AI. "The AI claims X about ${topic}. Use your knowledge of primary sources to argue Y."
3. **Synthesis**: Use AI to process large datasets related to ${topic}, then have the student interpret the patterns using disciplinary frameworks.

*Goal: Use AI to accelerate analysis and challenge assumptions.*
        `
      };
      
      setResult(strategies[expertise]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-16">
      <div className="glass-card border-teal-900/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-600 via-slate-500 to-orange-500" />
        
        <div className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <Bot className="w-8 h-8 text-primary" />
            <h2 className="text-2xl font-bold">Disciplinary Literacy Lab</h2>
          </div>
          
          <p className="text-muted-foreground mb-8">
            See how teaching strategies change based on the subject and student expertise level.
            Experience the difference between "using AI" and "Disciplinary AI Literacy".
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Subject</label>
              <select 
                className="w-full bg-white border border-black/10 rounded-lg p-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option value="">Select Subject</option>
                <option value="History">History</option>
                <option value="Science">Science</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Literature">Literature</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Topic</label>
              <input 
                type="text" 
                placeholder="e.g. The Cold War, Photosynthesis"
                className="w-full bg-white border border-black/10 rounded-lg p-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Student Expertise</label>
              <div className="flex bg-secondary/30 rounded-lg p-1 border border-black/5">
                <button 
                  className={cn(
                    "flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all",
                    expertise === 'novice' ? "bg-primary text-primary-foreground shadow-lg" : "text-muted-foreground hover:text-foreground"
                  )}
                  onClick={() => setExpertise('novice')}
                >
                  Novice
                </button>
                <button 
                  className={cn(
                    "flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all",
                    expertise === 'expert' ? "bg-primary text-primary-foreground shadow-lg" : "text-muted-foreground hover:text-foreground"
                  )}
                  onClick={() => setExpertise('expert')}
                >
                  Expert
                </button>
              </div>
            </div>
          </div>

          <button 
            onClick={generateStrategy}
            disabled={!subject || !topic || loading}
            className="w-full py-4 bg-gradient-to-r from-teal-700 to-slate-700 hover:from-teal-600 hover:to-slate-600 text-white rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-teal-900/10"
          >
            {loading ? (
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-5 h-5" />
              </motion.div>
            ) : (
              <>
                <Lightbulb className="w-5 h-5" />
                Generate Strategy
              </>
            )}
          </button>

          <AnimatePresence>
            {result && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mt-8 p-6 bg-white/50 rounded-xl border border-black/5"
              >
                <div className="prose prose-invert max-w-none">
                  <div className="whitespace-pre-line leading-relaxed">
                    {result.split('\n').map((line, i) => {
                      if (line.startsWith('###')) return <h3 key={i} className="text-xl font-bold text-primary mb-4">{line.replace('###', '')}</h3>;
                      if (line.startsWith('**Subject:**')) return <div key={i} className="text-sm text-muted-foreground mb-6 p-2 bg-primary/5 rounded-lg inline-block">{line.replace(/\*\*/g, '')}</div>;
                      if (line.match(/^\d\./)) return <div key={i} className="flex gap-3 mb-3"><span className="font-bold text-primary">{line.split('.')[0]}.</span><span>{line.split('.').slice(1).join('.').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</span></div>;
                      if (line.startsWith('*Goal:')) return <div key={i} className="mt-6 pt-4 border-t border-black/10 text-teal-700 italic flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> {line.replace(/\*/g, '').replace('Goal:', '').trim()}</div>;
                      return <p key={i} className="mb-2">{line}</p>;
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg tracking-tight">AI Literacy <span className="text-muted-foreground font-normal">Research</span></span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#research" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Research</a>
            <a href="#lab" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Interactive Lab</a>
            <button className="px-4 py-2 bg-black/5 hover:bg-black/10 rounded-full text-sm font-medium transition-colors border border-black/5">
              Download PDF
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6">
        {/* Hero Section */}
        <section className="max-w-5xl mx-auto text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-6">New Research 2025</Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight text-black">
              Not What We Learn, <br />
              But How.
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
              The future of education isn't about automating answers. It's about <span className="text-foreground font-medium">disciplinary integration</span>—teaching students to use AI as a partner for critical engagement, not a substitute for thinking.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#lab" className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
                Try the Lab <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#research" className="px-8 py-4 bg-secondary hover:bg-secondary/80 rounded-full font-semibold transition-colors">
                Read the Core Thesis
              </a>
            </div>
          </motion.div>
        </section>

        {/* Core Concepts Grid */}
        <section id="research" className="max-w-7xl mx-auto mb-32">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-black/10" />
            <h2 className="text-2xl font-semibold text-muted-foreground">Core Research Findings</h2>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-black/10" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_CONCEPTS.map((concept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={cn(index === 0 || index === 1 ? "lg:col-span-2" : "")}
              >
                <Card className="h-full relative overflow-hidden group">
                  <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500", concept.color)} />
                  <div className="relative z-10">
                    <div className="mb-4 p-3 bg-primary/5 rounded-lg w-fit">
                      {concept.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{concept.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {concept.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* In Essence Section */}
        <section className="max-w-4xl mx-auto mb-32">
          <div className="glass-card border-l-4 border-l-teal-600 p-10 relative overflow-hidden bg-teal-50/50">
            <div className="absolute top-0 right-0 p-32 bg-emerald-500/10 blur-3xl rounded-full -mr-16 -mt-16" />
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-teal-600" />
              In Essence
            </h3>
            <p className="text-xl leading-relaxed text-teal-900/90">
              "The trend is toward <span className="text-teal-950 font-bold">disciplinary integration</span>: teaching students how AI works within their subject, enabling critical engagement, context-aware use, and deeper collaboration rather than dependency—preparing them for a future where AI is a tool, not a tutor."
            </p>
          </div>
        </section>

        {/* Interactive Lab */}
        <section id="lab" className="scroll-mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Put Theory Into Practice</h2>
            <p className="text-muted-foreground">Explore how AI strategies adapt to different subjects and expertise levels.</p>
          </div>
          <InteractiveLab />
        </section>
      </main>

      <footer className="border-t border-black/5 py-12 text-center text-muted-foreground text-sm">
        <p>© 2025 Disciplinary AI Literacy Research. Built with React & Tailwind.</p>
      </footer>
    </div>
  );
}

export default App;
