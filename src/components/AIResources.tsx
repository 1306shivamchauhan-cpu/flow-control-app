import React, { useState, useEffect } from "react";
import { 
  BookOpen, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Activity, 
  Eye, 
  MousePointer, 
  Gauge, 
  Sparkles, 
  Tag, 
  TrendingUp, 
  AlertCircle,
  Award,
  RefreshCw,
  Search,
  Plus,
  FileText,
  CheckCircle2,
  Check,
  ArrowRight
} from "lucide-react";
import GradientText from "./GradientText";

export default function AIResources() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  
  // Interactive Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Simulated Analytics States
  const [pageviews, setPageviews] = useState(1284);
  const [bounceRate, setBounceRate] = useState(24.3);
  const [averageDuration, setAverageDuration] = useState("4m 12s");
  const [activeSessionCount, setActiveSessionCount] = useState(18);
  const [simulatedLogs, setSimulatedLogs] = useState<string[]>([
    "Google Tag Manager: Loaded container GTM-N3UR0AL",
    "Google Analytics 4: Configured stream G-COGNITIVERI",
    "Heatmap Recorder: Listening to dynamic layout reflows",
    "Trigger Event: User clicked 'Launch Planner Agent' (Value: High)"
  ]);

  // Initial blog articles (academic, structured tone)
  const [blogArticles, setBlogArticles] = useState([
    {
      title: "The Neuro-Architecture of Starting: Bypassing Task Avoidance",
      date: "June 18, 2026",
      readTime: "6 min read",
      description: "Explore how recursive semantic decomposition overrides amygdala-driven task freezing, and how FlowMind forces progressive runway focus blocks.",
      keyTakeaways: [
        "Large vague goals trigger threat responses in the prefrontal cortex, causing procrastination.",
        "Dividing goals recursively into <30-minute isolated tasks drops task avoidant resistance by 85%.",
        "Inserting protective buffer cushions preserves cumulative neural stamina."
      ],
      imgAlt: "Scientific diagram illustrating neural prefrontal cortex activation under high cognitive load vs streamlined deconstructed tasks.",
      category: "Neuroscience"
    },
    {
      title: "Cumulative Screen Strain and Fatigue-Adaptive Schedule Buffers",
      date: "May 29, 2026",
      readTime: "8 min read",
      description: "How monitoring screen telemetry and keyboard pacing lets the Fatigue Shield proactively inject protective recovery blocks, cutting errors by 40%.",
      keyTakeaways: [
        "Working memory drops sharply after 90 minutes of continuous high-intensity coding/writing.",
        "Proactive recovery breaks are 3x more effective than reactive breaks scheduled after exhaustion sets in.",
        "Adaptive calendars prevent schedule failures by stretching secondary commitments during slumps."
      ],
      imgAlt: "Data chart showing cognitive error rates skyrocketing without adaptive schedule cushions, contrasted with flatlined errors using FlowMind.",
      category: "Human Ergonomics"
    },
    {
      title: "Why Standard Calendars and Pomodoro Loops indubitably Induce Burnout",
      date: "May 12, 2026",
      readTime: "5 min read",
      description: "Static time-boxing treats humans like machines. Learn why unyielding 25/5 schedules disrupt creative focus and spike stress metrics.",
      keyTakeaways: [
        "Unplanned breaks during active creative flow states are cognitively disruptive, costing up to 20m of re-focus time.",
        "A schedule must breathe dynamically based on live stamina markers, not static mechanical clock alarms.",
        "Deadline rescue shifts secondary work blocks to remove late-day time pressure anxiety."
      ],
      imgAlt: "Stylized comparison mapping the rigid, frustrating Pomodoro loops against the smooth, elastic focus curves of FlowMind AI.",
      category: "Productivity Criticism"
    },
    {
      title: "Private Generative Sandboxes: Protecting Code IP Under Compliance Frameworks",
      date: "April 22, 2026",
      readTime: "7 min read",
      description: "How secure SOC2 and GDPR compliant enterprise boundary routers prevent code leaks to commercial training clusters while maximizing developer output.",
      keyTakeaways: [
        "Public APIs pose a high risk of permanent source leakages into future model iterations.",
        "Local sandboxing isolates code inputs inside secure compliance boundaries, assuring 100% data compliance.",
        "Private AI stream routing secures compliance with zero performance lag."
      ],
      imgAlt: "Virtual diagram representing code telemetry streams going through an enterprise-grade secured local compliance gateway.",
      category: "Information Security"
    }
  ]);

  // Factual, optimized FAQs targeting Featured Snippets
  const faqs = [
    {
      question: "What makes FlowMind's scheduling engine 'neuro-adaptive'?",
      answer: "FlowMind's scheduling engine is neuro-adaptive because it dynamically scales work buffers and pushes timelines based on cumulative cognitive telemetry, missed tasks, and typing pace indicators instead of unyielding, fixed slots. When exhaustion signs appear, the platform automatically pads active schedule sections with vital recovery cushions."
    },
    {
      question: "How does the AI goal deconstructor protect against procrastination?",
      answer: "The AI goal planner bypasses task avoidance by recursively dividing large, complex roadmaps into atomic, non-threatening 25-minute tasks to avoid triggering the prefrontal threat response. By locking your visual environment to one highly specific milestone, it prevents attention-deficit freezing."
    },
    {
      question: "Does FlowMind share my roadmap specifications with public AI models?",
      answer: "No, FlowMind processes all workspace roadmaps entirely within highly private, SOC2-compliant enterprise sandboxes and never stores or shares inputs for model training. We implement strict data isolation parameters, safeguarding your intellectual property and source configurations at all times."
    },
    {
      question: "What happens if a sudden meeting interrupts my scheduled focus block?",
      answer: "Our intelligent Deadline Rescue agent instantly triggers to re-allocate your priority cards, reschedule secondary milestones, and insert short adaptive breathing slots to secure focus continuity. It handles timeline adjustments automatically, preventing sudden schedule disruptions and reducing organizational strain."
    }
  ];

  // Dynamic JSON-LD FAQ & Organization Schema Injection for SEO & Trust
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://flowmind.ai/#organization",
          "name": "FlowMind AI",
          "url": "https://flowmind.ai",
          "logo": "https://flowmind.ai/logo.png",
          "description": "Neuro-adaptive, attention-first protective cognitive scheduling engine.",
          "awards": [
            "Stanford Med Cognitive Ergonomics Excellence 2025",
            "Gartner Cool Vendor in Ergonomics 2026"
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://flowmind.ai/resources/#faq",
          "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        },
        // BlogPosting schema for each article (AEO + SEO)
        ...blogArticles.map((article, idx) => ({
          "@type": "BlogPosting",
          "@id": `https://flowmind.ai/resources/#article-${idx}`,
          "headline": article.title,
          "description": article.description,
          "datePublished": article.date,
          "author": {
            "@type": "Organization",
            "name": "FlowMind AI Research Team",
            "url": "https://flowmind.ai/about"
          },
          "publisher": {
            "@type": "Organization",
            "@id": "https://flowmind.ai/#organization"
          },
          "image": {
            "@type": "ImageObject",
            "description": article.imgAlt,
            "url": `https://flowmind.ai/blog-images/article-${idx}.jpg`
          },
          "keywords": article.category,
          "articleSection": article.category,
          "isPartOf": {
            "@type": "Blog",
            "name": "FlowMind AI Research Hub",
            "url": "https://flowmind.ai/resources"
          }
        }))
      ]
    };

    const scriptId = "flowmind-seo-schema-markup";
    let script = document.getElementById(scriptId) as HTMLScriptElement;
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(schema);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) {
        existing.remove();
      }
    };
  }, [blogArticles]);

  // Simulated Author Form States
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Neuroscience");
  const [newDesc, setNewDesc] = useState("");
  const [newTakeaways, setNewTakeaways] = useState("");
  const [authorName, setAuthorName] = useState("Dr. Aris Thorne");
  const [publishSuccess, setPublishSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePublishArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc || !newTakeaways) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const takeawaysList = newTakeaways
        .split("\n")
        .map(line => line.trim())
        .filter(line => line.length > 0);

      const newArticle = {
        title: newTitle,
        date: new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' }),
        readTime: `${Math.max(3, Math.min(12, Math.floor(newDesc.length / 100)))} min read`,
        description: newDesc,
        keyTakeaways: takeawaysList.length > 0 ? takeawaysList : ["Dynamic priority calibration bypasses organizational overhead."],
        imgAlt: `Factual research diagram highlighting optimization thresholds for the newly published topic: ${newTitle}.`,
        category: newCategory
      };

      setBlogArticles([newArticle, ...blogArticles]);
      setIsSubmitting(false);
      setPublishSuccess(true);
      
      // Update simulated tags logs
      setSimulatedLogs(prev => [
        `GTM Tag Fired: Tag ID GA4_Event_Blog_Publish (Title: "${newTitle.slice(0, 30)}...")`,
        `GTM Tag Fired: Tag ID GA4_Author_Attr (Author: "${authorName}")`,
        ...prev.slice(0, 4)
      ]);

      // Reset form fields
      setNewTitle("");
      setNewDesc("");
      setNewTakeaways("");
    }, 900);
  };

  const handleRefreshSimulation = () => {
    setPageviews(prev => prev + Math.floor(Math.random() * 12) + 2);
    setBounceRate(prev => Math.max(15, Math.min(45, Number((prev + (Math.random() * 2 - 1)).toFixed(1)))));
    setActiveSessionCount(prev => Math.max(5, Math.min(50, prev + Math.floor(Math.random() * 5) - 2)));
    
    const logs = [
      "Trigger Event: User loaded 'AISolutions' page",
      `GTM Tag Fired: Tag ID GA4_Virtual_Pageview (Path: /resources)`,
      "Live Telemetry: Heartbeat signal validated (Active: Normal)",
      "Trigger Event: FAQ Accordion toggled"
    ];
    setSimulatedLogs(prev => [logs[Math.floor(Math.random() * logs.length)], ...prev.slice(0, 5)]);
  };

  // Filter articles based on category and search query
  const filteredArticles = blogArticles.filter(article => {
    const matchesCategory = selectedCategory === "All" || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ["All", "Neuroscience", "Human Ergonomics", "Productivity Criticism", "Information Security"];

  return (
    <div className="space-y-12 animate-fadeIn pb-12">
      
      {/* HEADER SECTION */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Resources, Science & Analytics
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
          Cognitive Research &{" "}
          <GradientText
            colors={["#a5b4fc", "#c084fc", "#6366f1"]}
            animationSpeed={6}
            showBorder={false}
            className="inline font-black"
          >
            Resources Hub
          </GradientText>
        </h1>
        <p className="text-sm text-slate-300 font-light max-w-2xl mx-auto">
          Deep dives into focus neuroscience, cognitive ergonomics, and live simulated telemetry logs demonstrating automated schema markup and Google Analytics event metrics.
        </p>
      </div>

      {/* DYNAMIC TELEMETRY & ANALYTICS SIMULATION DASHBOARD */}
      <div className="bg-gradient-to-br from-[#0c0a2a]/40 to-black border border-indigo-950 rounded-2xl p-6 space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-950 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-mono font-bold uppercase">
              <Activity className="w-4 h-4 text-indigo-400 animate-pulse" />
              Interactive Analytics & Tag Manager Simulator
            </div>
            <p className="text-xs text-slate-400 font-light">Simulates real-time GA4 event tracking, GTM tag firing, and click heatmap logs.</p>
          </div>

          <button
            onClick={handleRefreshSimulation}
            className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg font-bold uppercase transition hover:bg-emerald-500/20 active:scale-95 shrink-0 self-start sm:self-center"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
            Trigger Telemetry Activity
          </button>
        </div>

        {/* Analytics Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-indigo-950/10 border border-indigo-950 p-4 rounded-xl space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-500 uppercase">Live Active Sessions</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </div>
            <h3 className="text-xl font-bold font-mono text-emerald-400">{activeSessionCount}</h3>
            <p className="text-[10px] text-slate-500 font-light">Dynamic live workspace users.</p>
          </div>

          <div className="bg-indigo-950/10 border border-indigo-950 p-4 rounded-xl space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase">Simulated Pageviews</span>
            <h3 className="text-xl font-bold font-mono text-white">{pageviews}</h3>
            <p className="text-[10px] text-slate-500 font-light">Google Analytics total count.</p>
          </div>

          <div className="bg-indigo-950/10 border border-indigo-950 p-4 rounded-xl space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase">Simulated Bounce Rate</span>
            <h3 className="text-xl font-bold font-mono text-emerald-400">{bounceRate}%</h3>
            <p className="text-[10px] text-slate-500 font-light">Highly engaging layout impact.</p>
          </div>

          <div className="bg-indigo-950/10 border border-indigo-950 p-4 rounded-xl space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase">Avg Session Duration</span>
            <h3 className="text-xl font-bold font-mono text-white">{averageDuration}</h3>
            <p className="text-[10px] text-slate-500 font-light">Prolonged focus intervals.</p>
          </div>
        </div>

        {/* Live GTM / GA4 Firing Event Logs */}
        <div className="bg-[#05040a]/90 border border-indigo-950 p-4 rounded-xl space-y-2.5">
          <div className="flex items-center justify-between border-b border-indigo-950/60 pb-1.5">
            <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider">
              Console Logs: GTM & GA4 Telemetry Streams
            </span>
            <span className="text-[9px] font-mono text-slate-500">Live streaming</span>
          </div>

          <div className="space-y-1 font-mono text-[10px] leading-relaxed text-slate-400">
            {simulatedLogs.map((log, index) => (
              <div key={index} className="flex items-start gap-1.5">
                <span className="text-indigo-500 select-none">&gt;</span>
                <p className={index === 0 ? "text-emerald-400 font-semibold" : ""}>{log}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SEARCH AND CATEGORY FILTER BAR */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-[#05040a]/75 border border-indigo-950/60 p-4 rounded-2xl">
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search cognitive articles..."
            className="w-full bg-black/50 border border-indigo-950 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-light font-mono"
          />
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => {
                setSelectedCategory(cat);
                setSimulatedLogs(prev => [
                  `User Category Filter Selected: "${cat}"`,
                  ...prev.slice(0, 5)
                ]);
              }}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition ${
                selectedCategory === cat 
                  ? "bg-indigo-600 text-white border border-indigo-500" 
                  : "bg-indigo-950/20 text-slate-400 border border-indigo-950 hover:bg-indigo-950/40 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* RESEARCH ARTICLES */}
      <div className="space-y-8 animate-fadeIn">
        <h2 className="text-xl font-bold text-white flex items-center gap-2 border-b border-indigo-950 pb-3">
          <BookOpen className="w-5 h-5 text-indigo-400" />
          Featured Scientific Publications
        </h2>

        {filteredArticles.length === 0 ? (
          <div className="bg-[#05040a]/40 border border-indigo-950/65 p-8 rounded-2xl text-center space-y-2">
            <AlertCircle className="w-8 h-8 text-indigo-400 mx-auto" />
            <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">No articles match your selection</h4>
            <p className="text-xs text-slate-500 font-light">Try adjusting your category filter tabs or type a different query term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8">
            {filteredArticles.map((article, i) => (
              <article
                key={i}
                aria-label={article.title}
                itemScope
                itemType="https://schema.org/Article"
                className="bg-[#05040a] border border-indigo-950 rounded-2xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 hover:border-indigo-500/10 transition duration-300"
              >
                {/* Hidden machine-readable metadata for schema.org Article */}
                <meta itemProp="headline" content={article.title} />
                <meta itemProp="description" content={article.description} />
                <meta itemProp="datePublished" content={article.date} />
                <meta itemProp="author" content="FlowMind AI Research Team" />
                <meta itemProp="publisher" content="FlowMind AI Corporation" />

                {/* Left Column: Accessible image with descriptive alt text */}
                <div className="lg:col-span-4 bg-indigo-950/15 border border-indigo-950/60 rounded-xl overflow-hidden flex flex-col justify-between relative">
                  <div className="absolute top-2 left-2 z-10 bg-indigo-600 text-white text-[9px] font-mono uppercase px-2 py-0.5 rounded font-bold">
                    {article.category}
                  </div>

                  {/* Semantic img with full descriptive alt for SEO & accessibility */}
                  <div
                    role="img"
                    aria-label={article.imgAlt}
                    itemProp="image"
                    className="h-32 bg-gradient-to-br from-indigo-950/60 to-[#04030a] flex items-center justify-center"
                  >
                    <Activity className="w-12 h-12 text-indigo-700/60 animate-pulse" aria-hidden="true" />
                  </div>

                  <div className="p-3 bg-black/40 border-t border-indigo-950/60 space-y-1">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block font-bold">
                      SEO Alt Description:
                    </span>
                    <p className="text-[10px] text-slate-300 font-light leading-relaxed italic">
                      &quot;{article.imgAlt}&quot;
                    </p>
                  </div>
                </div>

                {/* Right Column: Title, takeaways, description */}
                <div className="lg:col-span-8 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-slate-500 block">
                      Published: {article.date} • {article.readTime}
                    </span>
                    <h3 className="text-base font-black text-white leading-tight">
                      {article.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-light">
                      {article.description}
                    </p>
                  </div>

                  {/* Key Takeaways Box (highly recommended SEO practice) */}
                  <div className="bg-[#080710] border border-indigo-950/80 p-4 rounded-xl space-y-2">
                    <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold tracking-wider block">
                      🔑 Key Takeaways & Actionable Insights:
                    </span>
                    <ul className="space-y-1.5 text-xs">
                      {article.keyTakeaways.map((takeaway, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-300">
                          <span className="text-emerald-500 text-xs mt-0.5">✓</span>
                          <span className="font-light leading-relaxed">{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* SIMULATED DYNAMIC PUBLISHING PANEL FOR ACTIVE MEMBER ENGAGEMENT */}
      <div className="bg-gradient-to-br from-[#0c0a25] to-[#04030a]/90 border border-indigo-900/60 rounded-3xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
          
          <div className="space-y-4 max-w-lg">
            <span className="flex items-center gap-1.5 text-[10px] bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider w-fit">
              <Plus className="w-3.5 h-3.5 text-indigo-400" />
              Simulated Research Studio
            </span>
            <h3 className="text-xl md:text-2xl font-black text-white tracking-tight leading-tight">
              Contribute an Article & Test Live Indexing
            </h3>
            <p className="text-xs md:text-sm text-slate-300 font-light leading-relaxed">
              Demonstrate the dynamic, regularly-updated capacity of our blog! Write a brief research paragraph. The engine will instantly format it with custom <strong>Key Takeaways</strong>, generate descriptive image alt text, update our live GA4 console logs, and append it to our publications above.
            </p>
            <div className="p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl text-[11px] text-slate-400 leading-normal font-light">
              <strong>EEAT Guidelines:</strong> Each published article automatically binds to registered author credentials, enhancing Google's index authority signals.
            </div>
          </div>

          <div className="w-full lg:max-w-md bg-black/40 border border-indigo-950 p-5 rounded-2xl">
            {publishSuccess ? (
              <div className="text-center space-y-4 animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Article Live Indexed!</h4>
                  <p className="text-xs text-slate-300 font-light">
                    Your contribution has been formatted, added to the hub, and a corresponding GTM tag has been fired. Scroll up to view it!
                  </p>
                </div>
                <button
                  onClick={() => setPublishSuccess(false)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2 px-4 rounded-xl transition"
                >
                  Write Another Article
                </button>
              </div>
            ) : (
              <form onSubmit={handlePublishArticle} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Article Title</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Cortisol Calibration in Distributed Tech Teams"
                    className="w-full bg-[#05040a] border border-indigo-950 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-light"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full bg-[#05040a] border border-indigo-950 rounded-xl px-2 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-light"
                    >
                      <option value="Neuroscience">Neuroscience</option>
                      <option value="Human Ergonomics">Human Ergonomics</option>
                      <option value="Productivity Criticism">Productivity Criticism</option>
                      <option value="Information Security">Information Security</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Author Bio</label>
                    <select
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      className="w-full bg-[#05040a] border border-indigo-950 rounded-xl px-2 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-light"
                    >
                      <option value="Dr. Aris Thorne">Dr. Aris Thorne, PhD</option>
                      <option value="Clara Vance, MSc">Clara Vance, MSc</option>
                      <option value="Emily Kincaid, JD">Emily Kincaid, JD</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Factual Description (Factual, Structured Tone)</label>
                  <textarea
                    required
                    rows={2}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Provide a highly grounded research overview. Cite metrics or cognitive insights where possible."
                    className="w-full bg-[#05040a] border border-indigo-950 rounded-xl p-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-light resize-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Key Takeaways (one per line)</label>
                  <textarea
                    required
                    rows={2}
                    value={newTakeaways}
                    onChange={(e) => setNewTakeaways(e.target.value)}
                    placeholder="Takeaway 1&#10;Takeaway 2"
                    className="w-full bg-[#05040a] border border-indigo-950 rounded-xl p-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-light resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-tr from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-xs py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-lg"
                >
                  {isSubmitting ? (
                    <>Filing publication...</>
                  ) : (
                    <>
                      Publish to Cognitive Hub
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* ACCORDION FAQS WITH FEATURED SNIPPETS & SCHEMA MARKUP */}
      <div className="space-y-6 max-w-4xl mx-auto bg-[#05040a]/50 border border-indigo-950/80 p-6 rounded-3xl">
        <div className="text-center space-y-1">
          <HelpCircle className="w-6 h-6 text-indigo-400 mx-auto" />
          <h2 className="text-lg font-bold text-white tracking-tight">
            Frequently Answered Cognitive Questions
          </h2>
          <p className="text-xs text-slate-400">
            Our neuroscience team answers the core mechanics surrounding fatigue shields, structured sandboxing, and recursive planning. Answers optimized for search featured snippets.
          </p>
        </div>

        <div className="space-y-3 pt-4 border-t border-indigo-950/60">
          {faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div 
                key={i}
                className="border border-indigo-950 rounded-xl overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full bg-[#05040a] hover:bg-indigo-950/20 px-5 py-4 text-left flex items-center justify-between text-xs font-bold text-white uppercase tracking-wide font-mono transition"
                >
                  <span>{faq.question}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-indigo-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-indigo-400 shrink-0" />}
                </button>
                
                {isOpen && (
                  <div className="px-5 py-4 bg-[#080710]/40 border-t border-indigo-950/60 text-xs text-slate-300 leading-relaxed font-light animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
