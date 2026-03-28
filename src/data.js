export const roadmapData = {
  title: "🎯 UPSC Revised Master Plan",
  subtitle: "Starting 29 March 2026",
  status: "BTech 3rd year · Telugu · English medium · Maths Optional · 26 months to Prelims",
  metrics: [
    { label: "Start date", value: "29 Mar 2026" },
    { label: "Prelims", value: "May 2028" },
    { label: "Mains", value: "Nov 2028" },
    { label: "Months left", value: "26 months" }
  ],
  phases: [
    {
      id: "phase1",
      title: "Phase 1 — Emergency Foundation",
      range: "29 Mar – 31 May 2026",
      duration: "9 weeks",
      color: "coral",
      description: "⚡ This phase is compressed. You are doing in 9 weeks what the original plan gave 8 months for. Speed-read NCERTs for concepts.",
      weeks: [
        {
          id: "p1w1-2",
          title: "W1–2: Newspaper habit + NCERT History",
          range: "29 Mar – 12 Apr 2026",
          tasks: [
            "**Day 1 (29 March):** Download The Hindu app. Read it for 30 minutes.",
            "**Daily morning:** The Hindu — 30 minutes. Non-negotiable.",
            "**Evening 1.5 hrs:** NCERT History — read Class 6, 7, 8, 9 speed read.",
            "**Download today:** Go to ncert.nic.in and download History PDFs Class 6 to 12.",
            "**Sunday:** 2 hrs NCERT + 1 hr — watch Mrunal Thakur's 'How to prepare for UPSC' video."
          ],
          tip: "The newspaper habit is the single most important thing you build in Week 1."
        },
        {
          id: "p1w3-4",
          title: "W3–4: NCERT History 10–12 + Polity 6–10",
          range: "13 Apr – 26 Apr 2026",
          tasks: [
            "**History 10–12:** Class 10 India World, Class 12 Themes Parts 1, 2, 3.",
            "**Polity 6–10:** Social and Political Life Class 6-8, Democratic Politics Class 9-10.",
            "**Download syllabus:** Go to upsc.gov.in. Download full CSE syllabus PDF.",
            "**Maths Optional starts:** Sunday only — open Linear Algebra. Vector Spaces orientation.",
            "**Evening routine:** 30 min newspaper notes + 1 hr NCERT."
          ]
        },
        {
          id: "p1w5-6",
          title: "W5–6: NCERT Geography + Economics",
          range: "27 Apr – 10 May 2026",
          tasks: [
            "**Geography NCERTs:** Earth Our Habitat 6-8, Resources 10, Physical Geo 11, Economy 12.",
            "**Economics NCERTs:** Economics 9, 10, Micro + Macro Economics 11, 12.",
            "**Science 6–10:** Speed read/revise based on school knowledge.",
            "**Maths Sunday:** 2 hrs Linear Algebra problems (Eigenvalues, eigenvectors).",
            "**Note making:** Make 1-page summaries of key facts per subject."
          ],
          tip: "Geography NCERT Class 11 Physical Geography is the most important Geography book."
        },
        {
          id: "p1w7-9",
          title: "W7–9: NCERT Polity 11–12 + Env + Revision",
          range: "11 May – 31 May 2026",
          tasks: [
            "**Polity NCERT 11:** Indian Constitution at Work (very important).",
            "**Political Science 12:** World Politics + Politics in India since Independence.",
            "**Sociology 11–12:** Introducing Sociology + Social Change.",
            "**Shankar IAS Environment:** Read chapters 1–5 (ecosystems, biodiversity).",
            "**Phase 1 review:** Identify blank spots for Phase 2 priority.",
            "**Maths Sunday:** 2 hrs Calculus revision (Maxima-minima, integrals)."
          ],
          success: "By 31 May 2026: Hindu habit locked, NCERTs read, Maths started."
        }
      ]
    },
    {
      id: "phase2",
      title: "Phase 2 — Subject Mastery",
      range: "Jun – Dec 2026",
      duration: "7 months",
      color: "blue",
      description: "Building the actual knowledge base. Laxmikant, Bipin Chandra, and hard Maths topics.",
      months: [
        {
          id: "p2m1",
          title: "June 2026 · Laxmikant Polity + Abstract Algebra",
          tasks: [
            "**GS — Laxmikant:** Start Chapter 1. Target 60% by end of June.",
            "**Maths — Abstract Algebra:** I.N. Herstein — Groups, subgroups, Lagrange's theorem.",
            "**Current affairs:** Video IAS June monthly PDF summary.",
            "**Newspaper:** Start noting 1 key story per day.",
            "**BTech exams:** Reduce to newspaper only during exam weeks."
          ],
          warn: "Abstract Algebra will feel alien. Push through Week 1."
        },
        {
          id: "p2m2",
          title: "July 2026 · Laxmikant complete + Modern History",
          tasks: [
            "**GS — Laxmikant:** Finish remaining 40% + make summary notebook.",
            "**GS — Modern History:** Bipin Chandra — India's Struggle for Independence.",
            "**Maths — Abstract Algebra:** Normal subgroups, homomorphisms, Cayley's theorem.",
            "**Maths — Rings:** Start Ring theory, ideals, homomorphisms.",
            "**Answer writing:** 1 Polity answer per week (150 words)."
          ],
          tip: "Finishing Laxmikant is a major milestone."
        },
        {
          id: "p2m3",
          title: "August 2026 · Modern History + Real Analysis",
          tasks: [
            "**GS — Bipin Chandra:** Key chapters on British rule, 1857, Gandhi's movements.",
            "**Maths — Real Analysis:** S.C. Malik — sequences, Cauchy sequences, completeness.",
            "**Maths — ODEs:** Start M.D. Raisinghania ODEs in parallel.",
            "**GS — Economy:** Mrunal Thakur YouTube videos (GDP, inflation, policy).",
            "**Current affairs:** Daily news diary maintenance."
          ],
          warn: "Real Analysis is hard. Write every proof by hand."
        },
        {
          id: "p2m4",
          title: "September 2026 · History complete + Complex Analysis",
          tasks: [
            "**GS — History complete:** Finish Bipin Chandra + 5-page summary.",
            "**GS — Art and Culture:** Nitin Singhania — dances, architecture, traditions.",
            "**Maths — Complex Analysis:** J.N. Sharma — Analytic functions, residues.",
            "**Maths — PDEs:** Raisinghania — wave/heat equations.",
            "**Answer writing:** 2 answers per week (1 History + 1 Polity)."
          ]
        },
        {
          id: "p2m5",
          title: "October 2026 · Geography standard + Dynamics/Statics",
          tasks: [
            "**GS — Geography:** G.C. Leong — Physical Geo + maps.",
            "**GS — Economy:** Mrunal YouTube + Macro Economics NCERT.",
            "**Maths — Dynamics and Statics:** S.L. Loney — projectile, SHM.",
            "**Maths — Real Analysis:** Series convergence, Riemann integral.",
            "**BTech 4th year:** Maintain min 1.5 hrs even on heavy days."
          ]
        },
        {
          id: "p2m6",
          title: "November 2026 · Environment + Ethics + Mechanics",
          tasks: [
            "**GS — Environment:** Finish Shankar IAS completely + 10-page summary.",
            "**GS — Ethics:** Lexicon for Ethics — moral theories, own definitions.",
            "**Maths — Mechanics:** Raisinghania — Lagrange's, Hamilton's equations.",
            "**Maths — Complex Analysis:** Residue theorem, contour integration.",
            "**Answer writing:** 3 answers per week rotation."
          ]
        },
        {
          id: "p2m7",
          title: "December 2026 · Phase 2 Complete + Maths Revision",
          tasks: [
            "**GS — International Relations:** MEA website + Hindu IR coverage.",
            "**GS — Internal Security:** Naxalism, cyber threats, border issues.",
            "**Maths — Paper 1 revision:** Full rotation based on formula notebook.",
            "**Answer writing goal:** 50+ Mains answers total."
          ],
          success: "31 Dec 2026: GS books done, Maths covered once, 50+ answers written."
        }
      ]
    },
    {
      id: "phase3",
      title: "Phase 3 — Revision + Answer Writing",
      range: "Jan – Dec 2027",
      duration: "12 months",
      color: "green",
      description: "Exam is won here. 70% revision, 30% new. daily answer writing.",
      quarters: [
        {
          id: "p3q1",
          title: "Q1: GS Revision 1 + Maths Paper 1 Mastery",
          tasks: [
            "**Jan:** Laxmikant revision + 20 Polity PYQs.",
            "**Feb:** Modern History revision + 15 History PYQs.",
            "**Mar:** Geography revision + Map practice.",
            "**Maths daily:** 1 hr rotating Paper 1 topics.",
            "**Prelims MCQ:** 10 daily from drishtiias.com."
          ]
        },
        {
          id: "p3q2",
          title: "Q2: GS Paper 2, 3, 4 + Maths Paper 2 Mastery",
          tasks: [
            "**Apr:** GS2 revision + 10 GS2 answers.",
            "**May:** GS3 revision + tech-governance template answers.",
            "**Jun:** Ethics revision + 20 case studies.",
            "**Maths Paper 2:** Abstract Algebra + Real Analysis 2nd deep read.",
            "**Essay:** 1 full essay every 2 weeks."
          ],
          tip: "Prepare 12 technology-governance answers (AI, Cybersecurity, etc)."
        },
        {
          id: "p3q3",
          title: "Q3: Full Mocks + Integrated Revision",
          tasks: [
            "**July:** First full Prelims mock test.",
            "**August:** First full Maths Paper 1 mock exam.",
            "**September:** Paper 2 Maths mock + 2nd Prelims mock.",
            "**Daily answers:** 2 per day (1 GS + 1 Maths).",
            "**Weak topics:** Spend 1 week on each weakest topic."
          ]
        },
        {
          id: "p3q4",
          title: "Q4: Third Revision + Presentation Polish",
          tasks: [
            "**Oct:** Third GS revision from own notes (fast).",
            "**Nov:** Third Maths revision + presentation polish.",
            "**Dec:** Full integrated mock week.",
            "**Count goal:** 200+ GS answers + 100+ Maths PYQs."
          ]
        }
      ]
    },
    {
      id: "phase4",
      title: "Phase 4 — Full Time Preparation",
      range: "Jan – Nov 2028",
      duration: "11 months",
      color: "purple",
      description: "Post graduation. 8 hours/day fixed focus.",
      blocks: [
        {
          id: "p4b1",
          title: "Jan–Feb: Final GS Revision + Prelims Sprint",
          tasks: [
            "Final revision of all GS from notes.",
            "5 full Prelims mocks (target 120+).",
            "CSAT — 1 week dedicated practice.",
            "Maths — Final Paper 1 full revision."
          ]
        },
        {
          id: "p4b2",
          title: "Mar–Apr: Prelims Sprint + Maths Paper 2",
          tasks: [
            "30 Prelims MCQs every morning timed.",
            "Last 10 years Prelims papers solve.",
            "Maths Paper 2 final revision.",
            "Current affairs MCQs daily."
          ]
        },
        {
          id: "p4b3",
          title: "May 2028: PRELIMS EXAM",
          tasks: [
            "Last 2 weeks: No new topics, only revision.",
            "Day before: Formula notebook review, early sleep.",
            "Exam day: GS Paper 1 then CSAT.",
            "Next day: Start Mains prep immediately."
          ]
        },
        {
          id: "p4b4",
          title: "Jun–Oct: Mains Full Intensity",
          tasks: [
            "3–4 GS Mains answers daily with feedback.",
            "2 complete Maths mock exams.",
            "Essay bank building (20 essays).",
            "Telugu Paper A (October only)."
          ]
        },
        {
          id: "p4b5",
          title: "Nov 2028: MAINS EXAM",
          tasks: [
            "9 papers over 5-6 days.",
            "Use essay bank.",
            "Maths — write every step for partial marks.",
            "After: Start interview prep immediately."
          ]
        }
      ]
    }
  ],
  schedules: [
    {
      id: "p1",
      title: "Phase 1: Emergency Foundation",
      subtitle: "29 March to 31 May 2026 (BTech 3rd year)",
      sections: [
        {
          label: "Weekdays",
          items: [
            { time: "6:00–6:30 AM", task: "The Hindu — 30 minutes. Build the habit.", color: "teal" },
            { time: "7:30–8:30 PM", task: "NCERT reading — 1 chapter. History → Geo → Polity.", color: "blue" }
          ]
        },
        {
          label: "Sundays",
          items: [
            { time: "9:00–11:00 AM", task: "Maths Optional — Linear Algebra or Calculus.", color: "amber" },
            { time: "11:30–12:30 PM", task: "Weekly newspaper review.", color: "amber" }
          ]
        }
      ]
    },
    {
      id: "p2",
      title: "Phase 2: Subject Mastery",
      subtitle: "June to December 2026",
      sections: [
        {
          label: "Weekdays",
          items: [
            { time: "6:00–6:30 AM", task: "The Hindu + Diary notes.", color: "teal" },
            { time: "7:00–8:00 PM", task: "GS Standard book — Laxmikant/Bipin Chandra.", color: "blue" },
            { time: "8:00–9:00 PM", task: "Maths Optional — Abstract Algebra/Real Analysis.", color: "purple" }
          ]
        }
      ]
    }
  ]
};
