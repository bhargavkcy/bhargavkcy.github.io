import { siteConfig } from "../config";
export const resume = {
  education: [
    {
      period: "Jul 2020 – May 2024",
      institution: "National Institute of Technology, Nagpur",
      degree: "Bachelor of Technology, Electrical and Electronics Engineering",
      details: "I also studied economics, psychology and human resource management.",
    },
  ],
  experience: [
    {
      period: "Jun 2026 – Present",
      role: siteConfig.role,
      organization: "Quantum Integrated Machines",
      url: "https://qimlabs.com/",
      summary:
        "I led a three-person team (a chemist, an engineer and me) exploring the business case for quantum computing in drug repurposing. We simulated molecules using up to 36 qubits and submitted our results to the Fujitsu Quantum Simulator Challenge.",
      result:
        "Our findings led to the Unified Drug Discovery Platform project. I led user research, defined the product requirements and built two prototypes.",
      detailLabel: "Research, interviews and prototypes",
      bullets: [
        "Evaluated four quantum computing and AI applications in life sciences against user needs, market size and technical feasibility. Selected one for further research with industry and academic experts.",
        "Interviewed five or six computational scientists. Some needed five to seven tools for a single task. I mapped their workflows and identified three core requirements for a unified platform.",
        "Compared competing products and presented a SWOT analysis to our CEO. Given the licensing barriers and integration costs, I suggested stopping development. The team agreed, saving an estimated six weeks of engineering time.",
        "Implemented three hybrid quantum-classical algorithms, including VQE and SQD, across at least five molecules. Benchmarked speed and accuracy against DMRG, CCSD(T) and DFT.",
      ],
    },
    {
      period: "Mar 2026 – May 2026",
      role: "Intern",
      organization: "Quantum Integrated Machines",
      url: "https://qimlabs.com/",
      summary:
        "I contributed to research projects combining AI and quantum computing while helping launch the company’s education academy.",
      result:
        "I managed marketing, the landing page, payments and student support. Between 40 and 50 people joined our first webinar. When the cohort didn’t go ahead, I called each student and handled the refunds.",
      detailLabel: "Technical and design work",
      bullets: [
        "Implemented FMO-VQE and classical shadow tomography as part of the research team.",
        "Collaborated with the design team on the company’s positioning and visual identity.",
      ],
    },
    {
      period: "Oct 2024 – Jan 2026",
      role: "Associate – Risk Consulting",
      organization: "PwC India",
      summary:
        "I triaged more than 60 security alerts a day across a client environment with over 20 critical systems.",
      result:
        "Our team reduced both incident response and resolution times by 30%, met 99% of service targets and maintained continuous monitoring.",
      detailLabel: "Tools and client reports",
      bullets: [
        "Triaged alerts and analysed security logs in Chronicle and ArcSight as part of a 24/7 security operations team.",
        "Prepared client reports outlining the impact of each incident and the steps required to resolve it.",
      ],
    },
  ],
  leadership: [
    {
      period: "Jan 2024 – May 2024",
      role: "Lead Drafter",
      organization: "Student Governance Reform Initiative, NIT Nagpur",
      bullets: [
        "I led the drafting of the student constitution and election commission framework. I presented the proposal, which ran to more than 20 pages, to three deans.",
        "Following consultations with student representatives, I proposed three new council roles to improve representation for over 3,500 students.",
        "Elections returned the year after I graduated, with online voting. I also proposed a student-run placement model, which was accepted in part. Each department now elects a student to bring in recruiters.",
      ],
    },
    {
      period: "2023 – May 2024",
      role: "Co-Founder",
      organization: "Telugu student community (VNIT_TSS), NIT Nagpur",
      bullets: [
        "I co-founded a cultural community representing more than 800 Telugu students. We raised about $12,000 from students, sponsors and alumni.",
        "I directed four events, including Sankranti and Ugadi. Three drew more than 1,200 people each, and the fourth drew between 800 and 1,000.",
      ],
    },
    {
      period: "Aug 2022 – May 2024",
      role: "Student Mentor",
      organization: "NIT Nagpur",
      bullets: [
        "I mentored 15 first-year students over two years through NIT Nagpur’s Student Mentorship Program.",
        "I advised students on academic planning and personal concerns, involving faculty and counsellors when appropriate.",
      ],
    },
  ],
  skills: [
    {
      group: "Product",
      items: [
        "Product Discovery",
        "User Research",
        "Requirements Definition",
        "Competitive Analysis",
        "Market Sizing",
        "Prototyping",
        "Go-to-Market",
      ],
    },
    {
      group: "Technical",
      items: [
        "Python",
        "Qiskit",
        "Quantum Algorithms (VQE, SQD)",
        "AI/ML",
        "SIEM/SOAR (Chronicle, ArcSight)",
      ],
    },
    {
      group: "Professional",
      items: [
        "Stakeholder Management",
        "Cross-Functional Collaboration",
        "Communication Strategy (PwC)",
      ],
    },
  ],
  volunteering: "I volunteered with Prayaas, the social service club at NIT Nagpur.",
} as const;
