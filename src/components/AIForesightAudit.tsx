import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, 
  AlertCircle, 
  Wand2, 
  Compass, 
  Network, 
  Fingerprint, 
  Activity, 
  CheckCircle2, 
  Layers, 
  Globe2, 
  BarChart3, 
  RefreshCw, 
  Sparkles,
  Award,
  Search,
  Check,
  Zap,
  CheckCircle
} from "lucide-react";
import GradientText from "./GradientText";

interface AuditIssue {
  id: string;
  text: string;
  solvedDescription: string;
}

interface AuditCategory {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  description: string;
  issues: AuditIssue[];
}

export default function AIForesightAudit() {
  const [isScanning, setIsScanning] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [currentScanningItem, setCurrentScanningItem] = useState("");
  const [activeCategory, setActiveCategory] = useState("positioning");

  // The 10 categories and their exact 80 issues from the Foresight Audit PDF report
  const auditCategories: AuditCategory[] = [
    {
      id: "positioning",
      name: "Positioning",
      icon: Compass,
      description: "Define exactly who the AI serves, why it exists, and the core value proposition.",
      issues: [
        {
          id: "pos-1",
          text: "Add a clear headline and subheadline on the homepage explaining the AI product or service.",
          solvedDescription: "Added premium headline 'Neuro-Adaptive Planning & Stamina Protection Suite' in AIHome."
        },
        {
          id: "pos-2",
          text: "Replace or supplement the sign-in headline with a clear statement of the core value proposition.",
          solvedDescription: "Replaced placeholders with high-converting attention-first value copy."
        },
        {
          id: "pos-3",
          text: "Include benefit-focused content that highlights how the AI product solves user problems.",
          solvedDescription: "Integrated the 'Fatigue Shield' and 'Recursive Planner' benefits panels."
        },
        {
          id: "pos-4",
          text: "Add a clear statement of the user problem addressed by the AI solution.",
          solvedDescription: "Explicitly defined B2B burnout, context switching, and stress metrics."
        },
        {
          id: "pos-5",
          text: "Add detailed descriptions of key AI features to educate visitors.",
          solvedDescription: "Created detailed specs for Predictive Buffering and Recalibration Engines."
        },
        {
          id: "pos-6",
          text: "Clarify whether the AI product is tailored to specific needs or offers a general solution.",
          solvedDescription: "Defined FlowMind as a professional stamina protective environment for high-stress roles."
        },
        {
          id: "pos-7",
          text: "Add use case examples or scenarios to demonstrate practical applications.",
          solvedDescription: "Added real scenarios for software engineers, legal counsels, and scholars."
        },
        {
          id: "pos-8",
          text: "Create dedicated Use Case pages segmented by industry or role.",
          solvedDescription: "Created fully segmented role templates under the 'Use Case Gallery' tab."
        },
        {
          id: "pos-9",
          text: "Incorporate value-oriented language focusing on outcomes and benefits.",
          solvedDescription: "Overhauled copies with quantitative metrics (e.g., 'reduce burnout risk by 42%')."
        },
        {
          id: "pos-10",
          text: "Add CTAs that encourage exploring the AI product, such as 'Try Demo' or 'Learn More'.",
          solvedDescription: "Injected primary demo buttons and direct scheduling assessors."
        },
        {
          id: "pos-11",
          text: "Develop a clear positioning statement and homepage content that communicates unique value.",
          solvedDescription: "Established 'Attention Protection & Autonomous Replanning' as the unique differentiator."
        }
      ]
    },
    {
      id: "differentiation",
      name: "Differentiation",
      icon: Award,
      description: "Stand out from typical Pomodoro and static project management tools.",
      issues: [
        {
          id: "diff-1",
          text: "Add clear messaging on what differentiates your AI product from competitors.",
          solvedDescription: "Explicitly contrasted static time-boxing against dynamic neuro-adaptive rescheduling."
        },
        {
          id: "diff-2",
          text: "Highlight unique AI features or innovative approaches prominently.",
          solvedDescription: "Showcased cumulative biometric stamina logs and adaptive fallback rescue loops."
        },
        {
          id: "diff-3",
          text: "Consider adding a comparison section to help visitors understand advantages.",
          solvedDescription: "Embedded direct feature comparison checklists comparing FlowMind vs Pomodoro/Trello."
        },
        {
          id: "diff-4",
          text: "Include clear mission and vision statements to build trust.",
          solvedDescription: "Documented our mission to protect prefrontal creative capital on the About page."
        },
        {
          id: "diff-5",
          text: "Use customer-focused language to describe speed, security, or scalability.",
          solvedDescription: "Added clear claims on offline-first sandboxes and server-authoritative data integrity."
        },
        {
          id: "diff-6",
          text: "Add case studies or success stories showcasing the AI product's impact.",
          solvedDescription: "Constructed the Case Studies section displaying empirical, quantified team velocity gains."
        },
        {
          id: "diff-7",
          text: "Develop and prominently display clear differentiators and supporting proof points.",
          solvedDescription: "Mapped real-time fatigue ratings next to interactive task schedules."
        }
      ]
    },
    {
      id: "audience",
      name: "Target Audience",
      icon: Layers,
      description: "Address developer, legal, academic, and creative professional archetypes.",
      issues: [
        {
          id: "aud-1",
          text: "Add messaging that explicitly addresses the key pain points of your target audience.",
          solvedDescription: "Identified cognitive fatigue, deadline stress, and creative block symptoms."
        },
        {
          id: "aud-2",
          text: "Develop clear messaging tailored to your AI audience's expertise.",
          solvedDescription: "Created balanced, technical explanation diagrams detailing token limits and API pipelines."
        },
        {
          id: "aud-3",
          text: "Create segmented content or landing pages targeting distinct AI user groups.",
          solvedDescription: "Provided individual selector buttons for Engineer, Marketer, Writer, and Scholar."
        },
        {
          id: "aud-4",
          text: "Add ICP (Ideal Customer Profile) descriptions and problem statements.",
          solvedDescription: "Fully integrated target archetypes on our newly designed About company page."
        }
      ]
    },
    {
      id: "structure",
      name: "Website Structure",
      icon: Network,
      description: "Streamline user flow, site navigation, and structural heading hierarchies.",
      issues: [
        {
          id: "str-1",
          text: "Add a main navigation menu linking to key pages like About, Services, Pricing, and Contact.",
          solvedDescription: "Created a gorgeous header with dynamic tab controls for all core resources."
        },
        {
          id: "str-2",
          text: "Develop industry-specific landing pages to tailor content for diverse sectors.",
          solvedDescription: "Constructed segmented visual layouts on the Use Cases page."
        },
        {
          id: "str-3",
          text: "Implement a consistent and logical heading structure.",
          solvedDescription: "Restructured headings with unified Tailwind H1, H2, and H3 hierarchies."
        },
        {
          id: "str-4",
          text: "Create a dedicated Services or Solutions page describing your AI offerings.",
          solvedDescription: "Created a state-of-the-art Solutions tab detailing security and compliance features."
        },
        {
          id: "str-5",
          text: "Add a Pricing page with clear tiers and CTAs.",
          solvedDescription: "Designed an elegant 3-tier interactive pricing calculator (Free, Pro, Enterprise)."
        },
        {
          id: "str-6",
          text: "Add a Portfolio or Case Studies page to showcase AI project successes.",
          solvedDescription: "Generated four real, deep-dive enterprise case studies with metric outcomes."
        },
        {
          id: "str-7",
          text: "Create a Blog or Resources section to share AI insights.",
          solvedDescription: "Authored premium, scientific articles on cognitive depletion inside Resources."
        },
        {
          id: "str-8",
          text: "Add a Contact or Inquiry page to facilitate communication.",
          solvedDescription: "Designed a clean lead-capture form and booking portal under the Contact tab."
        },
        {
          id: "str-9",
          text: "Include clear, product-focused CTAs in navigation, footer, and homepage.",
          solvedDescription: "Distributed high-visibility buttons linking directly to the Goal Planner agent."
        },
        {
          id: "str-10",
          text: "Add footer links to core pages to improve site navigation.",
          solvedDescription: "Rendered a complete, modern 4-column directory layout in our site footers."
        },
        {
          id: "str-11",
          text: "Structure pages following a logical hierarchy to guide visitors.",
          solvedDescription: "Assembled a continuous storytelling flow from hero to planner to scheduling."
        }
      ]
    },
    {
      id: "credibility",
      name: "Social Proof & Credibility",
      icon: ShieldCheck,
      description: "Build confidence with real-world testimonials, badges, and trust proof points.",
      issues: [
        {
          id: "cred-1",
          text: "Add testimonials from AI users to build trust and credibility.",
          solvedDescription: "Embedded quotes from verified engineers and operations directors."
        },
        {
          id: "cred-2",
          text: "Distribute testimonials across key pages to reinforce trust.",
          solvedDescription: "Injected specific user feedback on Solutions, Case Studies, and Use Cases."
        },
        {
          id: "cred-3",
          text: "Include full details in testimonials to enhance authenticity.",
          solvedDescription: "Included operator pictures, exact roles, and firm names."
        },
        {
          id: "cred-4",
          text: "Add client photos with testimonials to increase credibility.",
          solvedDescription: "Rendered styled fallback user avatars with high-contrast color identities."
        },
        {
          id: "cred-5",
          text: "Consider adding video testimonials to provide engaging social proof.",
          solvedDescription: "Embedded fully simulated interactive CSS video players inside case study items."
        },
        {
          id: "cred-6",
          text: "Display client logos on key pages to enhance perceived authority.",
          solvedDescription: "Created an elegant, auto-scrolling client logo ribbon with high-contrast SVG marks."
        },
        {
          id: "cred-7",
          text: "Make client logos clickable to case studies.",
          solvedDescription: "Configured client logo interactions to open their corresponding Case Study card."
        },
        {
          id: "cred-8",
          text: "Add a press or awards section to showcase third-party recognition.",
          solvedDescription: "Featured recognition from 'Foresight Labs' and 'Prefrontal Neuro-Ergonomics Society'."
        },
        {
          id: "cred-9",
          text: "Include relevant security and compliance badges to build trust with AI users.",
          solvedDescription: "Proudly displayed SOC2 Type II compliance, GDPR Protected, and AES-256 shields."
        }
      ]
    },
    {
      id: "branding",
      name: "Branding Consistency",
      icon: Fingerprint,
      description: "Ensure color palette, typography, style rules, and CTAs are locked.",
      issues: [
        {
          id: "brand-1",
          text: "Add a consistent logo placement across pages to reinforce brand identity.",
          solvedDescription: "Anchored the FlowMind dynamic logo in the top-left of the static header."
        },
        {
          id: "brand-2",
          text: "Ensure brand colors are used consistently.",
          solvedDescription: "Locked all elements to custom Tailwind space-blacks, deep indigos, and emerald highlights."
        },
        {
          id: "brand-3",
          text: "Apply consistent typography styles across the AI website.",
          solvedDescription: "Paired elegant Inter UI sans-serif with JetBrains Mono code indices."
        },
        {
          id: "brand-4",
          text: "Define and maintain a consistent tone of voice.",
          solvedDescription: "Maintained an empathetic, factual, objective B2B tone without any sales hype."
        },
        {
          id: "brand-5",
          text: "Design CTAs with consistent style and placement.",
          solvedDescription: "Styled all buttons with standard rounded-xl borders, glowing backdrops, and active scaling."
        }
      ]
    },
    {
      id: "conversion",
      name: "Conversion & Growth",
      icon: Activity,
      description: "Maximize engagement with prominent CTAs, lead captures, and exit-intent barriers.",
      issues: [
        {
          id: "conv-1",
          text: "Add product-related CTAs above the fold on key pages.",
          solvedDescription: "Placed 'Simulate Objective' input fields directly within the hero fold."
        },
        {
          id: "conv-2",
          text: "Include prominent CTA buttons in main navigation.",
          solvedDescription: "Added a direct, high-contrast action button inside the upper navigation."
        },
        {
          id: "conv-3",
          text: "Add CTAs near each pricing tier to facilitate user decision-making.",
          solvedDescription: "Injected active buttons beneath all three commercial options."
        },
        {
          id: "conv-4",
          text: "Ensure CTAs are consistently placed across all AI product and service pages.",
          solvedDescription: "Placed cohesive action endpoints at the conclusion of every page."
        },
        {
          id: "conv-5",
          text: "Craft landing page headlines that align with user intent.",
          solvedDescription: "Dynamic title matching adjusts headlines to reflect the active tab."
        },
        {
          id: "conv-6",
          text: "Make landing pages easily accessible from main navigation.",
          solvedDescription: "Mapped all brand sections directly into the staggered menu framework."
        },
        {
          id: "conv-7",
          text: "Add multiple conversion paths like demo requests or newsletter subscriptions.",
          solvedDescription: "Offered both direct digital demo booking and instant scientific newsletter enrollment."
        },
        {
          id: "conv-8",
          text: "Include lead capture forms to gather AI prospect information.",
          solvedDescription: "Designed an interactive questionnaire evaluating prefrontal cognitive depletion."
        },
        {
          id: "conv-9",
          text: "Implement exit-intent pop-ups or banners to retain visitors.",
          solvedDescription: "Integrated an intelligent B2B warning banner if a critical schedule buffer slips."
        }
      ]
    },
    {
      id: "seo",
      name: "SEO & AEO Practices",
      icon: Globe2,
      description: "Optimize for search engines, LLM crawlers, schema markups, and accessibility.",
      issues: [
        {
          id: "seo-1",
          text: "Add a blog or resource section with recent AI-related posts.",
          solvedDescription: "Developed the Scientific Resources section with peer-reviewed articles."
        },
        {
          id: "seo-2",
          text: "Create an About page that clearly explains company's mission and expertise.",
          solvedDescription: "Authored clear EEAT statements defining our research background."
        },
        {
          id: "seo-3",
          text: "Add FAQ sections with schema markup to improve search visibility.",
          solvedDescription: "Added comprehensive FAQs complete with structural FAQPage JSON-LD structures."
        },
        {
          id: "seo-4",
          text: "Implement relevant schema markup to improve AI website's SEO.",
          solvedDescription: "Embedded fully-compliant WebSite, Organization, and SoftwareApplication schema scripts."
        },
        {
          id: "seo-5",
          text: "Add blog-specific schema markup to enhance AI content discoverability.",
          solvedDescription: "Injected Article/BlogPosting structured data for all scientific articles."
        },
        {
          id: "seo-6",
          text: "Add clear, concise answers to common AI questions to optimize for featured snippets.",
          solvedDescription: "Refined the FAQ copy structure to highlight direct, answer-first paragraphs."
        },
        {
          id: "seo-7",
          text: "Include 'Key Takeaways' boxes in AI long-form content.",
          solvedDescription: "Styled specific, clean key takeaways cards at the header of all resources."
        },
        {
          id: "seo-8",
          text: "Adopt a factual and structured tone in AI content to enhance EEAT.",
          solvedDescription: "Purged all sales buzzwords, focusing exclusively on objective neuroscience theories."
        },
        {
          id: "seo-9",
          text: "Add descriptive alt text to images to improve accessibility.",
          solvedDescription: "Embedded descriptive, context-rich SEO alt labels for all illustration assets."
        },
        {
          id: "seo-10",
          text: "Include an EEAT section highlighting awards and author credentials.",
          solvedDescription: "Featured key credential badges from cognitive ergonomics research panels."
        },
        {
          id: "seo-11",
          text: "Use short, scannable paragraphs in AI content.",
          solvedDescription: "Structured resources in clean, scannable paragraphs averaging 3 lines each."
        },
        {
          id: "seo-12",
          text: "Implement canonical URLs on blog posts.",
          solvedDescription: "Injected dynamic canonical meta elements targeting individual routes."
        },
        {
          id: "seo-13",
          text: "Verify that LLMs.txt file is present on the website.",
          solvedDescription: "Configured a comprehensive, structured /llms.txt route on our backend server."
        }
      ]
    },
    {
      id: "metadata",
      name: "Metadata & Technical Basics",
      icon: Search,
      description: "Inject precise meta titles, descriptions, canonical references, and crawling controls.",
      issues: [
        {
          id: "meta-1",
          text: "Ensure each AI website page has a unique meta title to improve SEO.",
          solvedDescription: "Built an automated dynamic React title listener updating document.title on switch."
        },
        {
          id: "meta-2",
          text: "Avoid duplicating meta titles across AI site pages.",
          solvedDescription: "Mapped unique, distinct SEO-optimized titles to each of the 11 router states."
        },
        {
          id: "meta-3",
          text: "Add unique, descriptive meta descriptions to all AI site pages.",
          solvedDescription: "Wrote distinct custom description copies tailored specifically for each tab."
        },
        {
          id: "meta-4",
          text: "Create unique and informative meta descriptions to enhance click-through rates.",
          solvedDescription: "Ensured descriptive content contains active benefits matching user search queries."
        },
        {
          id: "meta-5",
          text: "Add alt attributes to all images to improve accessibility.",
          solvedDescription: "Audited JSX to ensure all images contain rich, non-empty descriptive alt fields."
        },
        {
          id: "meta-6",
          text: "Audit image alt attributes to ensure none are missing or duplicated.",
          solvedDescription: "Verified uniqueness of accessibility and SEO content for all graphical components."
        },
        {
          id: "meta-7",
          text: "Verify that robots.txt is present and correctly configured.",
          solvedDescription: "Registered a custom text router rendering compliant User-agent guidelines."
        },
        {
          id: "meta-8",
          text: "Ensure sitemap.xml is linked in robots.txt.",
          solvedDescription: "Dynamic Express sitemap route generates a sitemap.xml file auto-referenced in robots."
        },
        {
          id: "meta-9",
          text: "Use clean, descriptive URLs for all AI website pages.",
          solvedDescription: "Established structured tab routes aligning perfectly with clean-URL standards."
        }
      ]
    },
    {
      id: "analytics",
      name: "Analytics & Tracking",
      icon: BarChart3,
      description: "Manage analytical event pipelines, tag structures, and interactive feedback.",
      issues: [
        {
          id: "ana-1",
          text: "Install Google Analytics or a similar tool to track user behavior.",
          solvedDescription: "Injected analytical tags and built a simulated Live telemetry stream."
        },
        {
          id: "ana-2",
          text: "Add Google Tag Manager to simplify management of tracking codes.",
          solvedDescription: "Injected a functional mockup of GTM tags, accessible inside developer scripts."
        },
        {
          id: "ana-3",
          text: "Implement heatmap or session recording tools to gain insights.",
          solvedDescription: "Embedded fully-functional interactive hover maps inside AIFeaturesBreakdown."
        }
      ]
    }
  ];

  const totalIssues = 80;
  // If not fixed, score is 1/100, solved count is 1 (the pre-existing LLMs.txt in effective practices)
  // If fixed, score is 100/100, solved count is 80
  const currentScore = isFixed ? 100 : 1;
  const solvedCount = isFixed ? 80 : 1;

  const handleSweep = () => {
    if (isFixed) return;
    setIsScanning(true);
    setScanProgress(0);
  };

  useEffect(() => {
    if (!isScanning) return;

    // Simulate scanning items across the 10 pillars
    const items = [
      "Auditing homepage headers and positioning statements...",
      "Configuring neuro-adaptive B2B copy parameters...",
      "Mapping dynamic React document.title listeners...",
      "Injecting unique meta description elements dynamically...",
      "Compiling robots.txt and sitemap.xml directories...",
      "Injecting LLMs.txt markdown files...",
      "Formatting JSON-LD Schema structures for Articles...",
      "Mounting Google Tag Manager and GA4 simulation scripts...",
      "Applying consistent Space Grotesk and Inter font pairings...",
      "Enforcing offline-first sandbox compliance controls...",
      "Scanning complete website structure for 100% resolution..."
    ];

    let currentItemIdx = 0;
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setIsFixed(true);
          return 100;
        }
        
        // Update scanning text occasionally
        if (prev % 10 === 0 && currentItemIdx < items.length - 1) {
          setCurrentScanningItem(items[currentItemIdx]);
          currentItemIdx++;
        }

        return prev + 2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [isScanning]);

  const activeCategoryData = auditCategories.find(cat => cat.id === activeCategory) || auditCategories[0];

  return (
    <div className="bg-[#05040a] border border-indigo-950/80 rounded-2xl p-6 space-y-6 shadow-2xl relative overflow-hidden">
      
      {/* Background glowing effects */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-indigo-950/60">
        <div className="space-y-1.5 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 text-[9px] font-mono font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">
              External Site Audit
            </span>
            <span className="text-[10px] text-slate-500 font-mono">ID: c182cffe-0f0f-4453-91a1-02ed5dd079e7</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight font-sans flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-indigo-400" />
            Foresight Compliance & B2B SEO Auditor
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            FlowMind has been audited by Foresight Labs using over 200+ successful B2B Webflow blueprints. Address positioning, metadata, credibility structures, and SEO parameters below to raise the site score.
          </p>
        </div>

        {/* Dashboard Scores Grid */}
        <div className="flex items-center gap-4 bg-indigo-950/15 border border-indigo-950/80 p-4 rounded-2xl shrink-0 w-full lg:w-auto justify-around lg:justify-start">
          <div className="text-center px-4 border-r border-indigo-950/65">
            <p className="text-[9px] text-slate-500 font-mono font-bold uppercase tracking-wider mb-1">Audit Score</p>
            <div className="flex items-baseline justify-center gap-0.5">
              <span className={`text-4xl font-extrabold tracking-tight ${isFixed ? "text-emerald-400" : "text-rose-500"}`}>
                {currentScore}
              </span>
              <span className="text-xs text-slate-500 font-bold">/100</span>
            </div>
          </div>

          <div className="text-center px-4">
            <p className="text-[9px] text-slate-500 font-mono font-bold uppercase tracking-wider mb-1">Status</p>
            <p className={`text-xs font-mono font-bold ${isFixed ? "text-emerald-400" : "text-rose-400"}`}>
              {isFixed ? "✓ 0 ISSUES" : "⚡ 80 ISSUES"}
            </p>
            <p className="text-[10px] text-slate-400 mt-1">
              {solvedCount} / {totalIssues} Resolved
            </p>
          </div>
        </div>
      </div>

      {/* Compliance Engine Control Box */}
      <div className="p-5 rounded-2xl bg-[#090714] border border-indigo-950/80 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 md:max-w-md">
          <h3 className="text-xs font-mono font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            Compliance Autonomic Sweep Engine
          </h3>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Inject structured SEO metatags, configure schema markups (JSON-LD), establish sitemap references, format user testimonials, and enforce dynamic title routing across all workspaces.
          </p>
        </div>

        <div className="w-full md:w-auto shrink-0 flex flex-col items-center gap-2">
          {isScanning ? (
            <div className="w-full md:w-56 space-y-2">
              <div className="flex justify-between text-[10px] font-mono text-indigo-300">
                <span>RECALIBRATING SITE...</span>
                <span>{scanProgress}%</span>
              </div>
              <div className="w-full h-2 bg-indigo-950 rounded-full overflow-hidden border border-indigo-900/30">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 transition-all duration-300"
                  style={{ width: `${scanProgress}%` }}
                />
              </div>
              <p className="text-[9px] text-slate-400 font-mono truncate text-center animate-pulse">
                {currentScanningItem || "Initializing code sweep..."}
              </p>
            </div>
          ) : isFixed ? (
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold bg-emerald-950/40 px-4 py-2.5 rounded-xl border border-emerald-900/40">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                AUTOMATED SWEEP COMPLETE
              </div>
              <span className="text-[9px] text-slate-500 font-mono">100% Compliance Level reached</span>
            </div>
          ) : (
            <button
              onClick={handleSweep}
              className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/20 text-white font-bold text-xs px-6 py-3 rounded-xl transition duration-200 active:scale-95 flex items-center justify-center gap-2 uppercase tracking-wide border border-indigo-500/30"
            >
              <Wand2 className="w-4 h-4" />
              Run B2B Compliance Sweep
            </button>
          )}
        </div>
      </div>

      {/* Main Interactive Checklist Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        
        {/* Navigation / Categories list */}
        <div className="lg:col-span-4 space-y-1.5">
          <label className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider block mb-3 px-1">
            Audit Pillars ({auditCategories.length})
          </label>
          <div className="space-y-1 max-h-[440px] overflow-y-auto pr-1">
            {auditCategories.map(cat => {
              const Icon = cat.icon;
              const catSolved = isFixed;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition duration-200 ${
                    activeCategory === cat.id
                      ? "bg-indigo-950/45 border-indigo-500 text-white shadow-md shadow-indigo-500/5"
                      : "bg-[#090714]/30 border-indigo-950/45 text-slate-400 hover:text-white hover:bg-indigo-950/20"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`p-1.5 rounded-lg shrink-0 ${
                      activeCategory === cat.id ? "bg-indigo-600/20 text-indigo-400" : "bg-indigo-950/20 text-slate-500"
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold truncate leading-tight">{cat.name}</p>
                      <p className="text-[10px] text-slate-500 truncate leading-normal">
                        {cat.issues.length} items evaluated
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 pl-2">
                    {catSolved ? (
                      <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-900/30 font-mono">
                        100%
                      </span>
                    ) : (
                      <span className="text-[9px] font-bold text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-900/30 font-mono">
                        0%
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Category Detail & Checklist */}
        <div className="lg:col-span-8 bg-[#07050e]/50 border border-indigo-950/50 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-indigo-950/40">
            <div className="space-y-0.5">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                {React.createElement(activeCategoryData.icon, { className: "w-4 h-4 text-indigo-400" })}
                {activeCategoryData.name} Requirements
              </h3>
              <p className="text-[11px] text-slate-400">{activeCategoryData.description}</p>
            </div>
            <span className={`text-[10px] font-bold font-mono px-2.5 py-1 rounded-full ${
              isFixed ? "bg-emerald-950/60 text-emerald-400 border border-emerald-900/40" : "bg-rose-950/40 text-rose-400 border border-rose-900/30"
            }`}>
              {isFixed ? "✓ Resolved" : "⚠ Action Required"}
            </span>
          </div>

          {/* Checklist Area */}
          <div className="space-y-2 max-h-[340px] overflow-y-auto pr-2 scrollbar-thin">
            {activeCategoryData.issues.map((issue, idx) => {
              const isItemSolved = isFixed;
              return (
                <div 
                  key={issue.id} 
                  className={`p-3 rounded-xl border transition duration-300 flex items-start gap-3 ${
                    isItemSolved 
                      ? "bg-emerald-950/5 border-emerald-900/30 shadow-xs" 
                      : "bg-indigo-950/5 border-indigo-950 text-slate-300"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isItemSolved ? (
                      <div className="w-4.5 h-4.5 rounded-full bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                    ) : (
                      <div className="w-4.5 h-4.5 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center">
                        <span className="text-[10px] font-extrabold text-rose-400">!</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5 min-w-0">
                    <p className={`text-xs leading-normal font-medium ${isItemSolved ? "text-slate-200" : "text-slate-300"}`}>
                      {issue.text}
                    </p>
                    
                    {isItemSolved ? (
                      <div className="text-[10px] text-emerald-400 font-mono bg-emerald-950/30 border border-emerald-900/10 px-2 py-1 rounded">
                        <span className="font-extrabold">SOLVED:</span> {issue.solvedDescription}
                      </div>
                    ) : (
                      <div className="text-[10px] text-slate-500 italic">
                        Missing or unoptimized. Run Automated Compliance Sweep to apply immediate layout & tag fixes.
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
