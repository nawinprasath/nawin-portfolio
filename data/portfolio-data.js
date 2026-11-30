/**
 * Portfolio Content Configuration — Nawin Prasath S
 * ---------------------------------------------------------------------------
 * Edit this file to update any text, skills, experience, projects, education,
 * certifications, or links across the portfolio and printable resume page.
 * All factual entries below are sourced directly from the attached resume.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Nawin Prasath S",
    shortName: "Nawin Prasath",
    initials: "NP",
    headline: "Aspiring Data Engineer & AI & ML Engineer",
    location: "Pattukottai, Thanjavur, Tamil Nadu",
    phone: "+91 8122451195",
    phoneHref: "tel:+918122451195",
    email: "nawinprasath2005@gmail.com",
    linkedinLabel: "linkedin.com/in/nawin-prasath-s",
    linkedinUrl: "https://www.linkedin.com/in/nawin-prasath-s",
    githubLabel: "github.com/nawinprasath",
    githubUrl: "https://github.com/nawinprasath",
    heroSummary:
      "Final-year B.Tech Artificial Intelligence & Data Science student with hands-on experience cleaning, transforming, and structuring large datasets using Python, Pandas, and SQL. Currently a Data Analyst Intern at VELoop Rewards working on data pipelines, data-quality reports, and dashboards.",
    careerObjective:
      "Final-year B.Tech Artificial Intelligence & Data Science student with hands-on experience cleaning, transforming and structuring large datasets using Python, Pandas and SQL. Remote Data Analyst Intern at VELoop Rewards working on data pipelines, data-quality reports and dashboards. Seeking an entry-level Data Engineer role to build reliable, scalable data pipelines.",
    snapshot: [
      {
        label: "Current Role",
        value: "Data Analyst Intern — VELoop Rewards (Remote)"
      },
      {
        label: "Education",
        value: "B.Tech, Artificial Intelligence & Data Science (CGPA: 7.77)"
      },
      {
        label: "Core Focus",
        value: "Data Pipelines, Data Quality, Feature Engineering & Machine Learning"
      }
    ],
    // To link a static PDF file instead of the printable resume view,
    // place your PDF inside assets/ (e.g. "assets/Nawin_Prasath_Resume.pdf")
    // and set resumePdfUrl to that relative path.
    resumePdfUrl: "resume.pdf",
    resumeFallbackUrl: "resume.html"
  },

  about: {
    heading: "Grounded in clean data, reliable pipelines, and practical ML.",
    paragraphs: [
      "I am a final-year B.Tech Artificial Intelligence & Data Science student at St. Joseph's College of Engineering and Technology, Thanjavur, with hands-on experience cleaning, transforming, and structuring large datasets using Python, Pandas, and SQL.",
      "As a remote Data Analyst Intern at VELoop Rewards, I build Python and Pandas pipelines that turn raw data into processed CSVs alongside data profiling, quality reporting, Excel product-area mapping, and a multi-page Streamlit dashboard.",
      "Across my engineering projects—PhishGuard and ResuMatch AI—I have built end-to-end feature extraction, document parsing, and evaluation workflows using Scikit-Learn, spaCy, and Flask. I am seeking an entry-level Data Engineer role to build reliable, scalable data pipelines."
    ],
    highlights: [
      {
        label: "Current Role",
        value: "Data Analyst Intern",
        detail: "VELoop Rewards (Remote)"
      },
      {
        label: "Degree",
        value: "B.Tech, AI & Data Science",
        detail: "St. Joseph's College of Engineering and Technology"
      },
      {
        label: "Target Role",
        value: "Entry-Level Data Engineer",
        detail: "Reliable, scalable data pipelines"
      }
    ]
  },

  skillGroups: [
    {
      category: "Programming",
      items: ["Python", "SQL", "HTML", "CSS"]
    },
    {
      category: "Data Engineering",
      items: [
        "Data Pipelines",
        "Data Cleaning & Preprocessing",
        "Data Profiling & Quality Checks",
        "Feature Engineering",
        "Exploratory Data Analysis"
      ]
    },
    {
      category: "AI & Data Science",
      items: ["Machine Learning", "Deep Learning", "Generative AI"]
    },
    {
      category: "Libraries & Frameworks",
      items: ["Pandas", "NumPy", "Scikit-Learn", "spaCy", "Flask", "Streamlit"]
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Excel"]
    },
    {
      category: "Soft Skills",
      items: [
        "Problem-Solving",
        "Analytical Thinking",
        "Teamwork",
        "Communication",
        "Time Management"
      ]
    },
    {
      category: "Languages",
      items: ["Tamil (Native)", "English (Professional Working Proficiency)"]
    }
  ],

  experience: [
    {
      role: "Data Analyst Intern",
      organization: "VELoop Rewards",
      workMode: "Remote",
      dates: "Nov 2026 – Present",
      responsibilities: [
        "Built a Python and Pandas data pipeline that cleans raw data into processed CSVs, with data profiling and data-quality reports and charts.",
        "Prepared a product-area mapping workbook in Excel to support analysis of user engagement and task performance.",
        "Designing a 5-page Streamlit dashboard (engagement, task performance, feature usage, data quality) on the processed data."
      ]
    }
  ],

  projects: [
    {
      title: "PhishGuard: URL Data Pipeline & Detection",
      subtitle: "End-to-end URL data cleaning, feature engineering, model evaluation, and Flask deployment",
      tools: ["Python", "Pandas", "Scikit-Learn", "Flask"],
      links: [
        {
          label: "Live Demo",
          url: "https://phishguard-ai-de8p.onrender.com"
        },
        {
          label: "GitHub",
          url: "https://github.com/nawinprasath/phishguard-ai"
        }
      ],
      bullets: [
        "Cleaned a 30 MB raw URL CSV (nulls, duplicates, binary labels) into a balanced 40,000-record dataset.",
        "Built a feature-extraction pipeline that converts raw URL strings into 13 structured features (length, special characters, raw-IP usage, HTTPS, subdomain depth, keywords) in a Pandas DataFrame.",
        "Trained and compared 3 models on a stratified 80/20 split; best model, Random Forest, reached 83.6% accuracy and 83.2% F1-score on 8,000 held-out URLs. Saved the model and metrics as reusable artifacts (joblib, JSON).",
        "Deployed the pipeline as a Flask web app with real-time prediction."
      ]
    },
    {
      title: "ResuMatch AI: Document Parsing & Matching Engine",
      subtitle: "Multi-format resume parser, skill taxonomy matcher, and automated reporting suite",
      tools: ["Python", "Flask", "spaCy", "Scikit-Learn"],
      links: [
        {
          label: "Live Demo",
          url: "https://resumatch-ai-intelligent-resume-analyzer.onrender.com/"
        },
        {
          label: "GitHub",
          url: "https://github.com/nawinprasath/-ResuMatch-AI---Intelligent-Resume-Analyzer-ATS-Optimizer"
        }
      ],
      bullets: [
        "Built a parser that extracts text from PDF, DOCX and TXT resumes (pdfplumber, python-docx) into skill data.",
        "Matched extracted skills against a 500+ skill taxonomy using spaCy and TF-IDF cosine similarity to produce a 0-100 match score with matched and missing skills.",
        "Added an automated test suite and PDF / Markdown report export."
      ]
    }
  ],

  education: [
    {
      degree: "B.Tech, Artificial Intelligence & Data Science",
      institution: "St. Joseph's College of Engineering and Technology, Thanjavur",
      detail: "2027  |  CGPA: 7.77"
    },
    {
      degree: "Higher Secondary (HSC)",
      institution: "Government Higher Secondary School, Kattumavadi",
      detail: ""
    }
  ],

  certifications: [
    {
      issuer: "IBM (CognitiveClass)",
      title: "SQL and Relational Databases 101; Python 101 for Data Science"
    },
    {
      issuer: "Infosys Springboard",
      title: "Big Data 101"
    },
    {
      issuer: "NASSCOM",
      title: "Exploratory Data Analysis"
    },
    {
      issuer: "IBM SkillsBuild",
      title: "AI Fundamentals"
    },
    {
      issuer: "Tata (Forage)",
      title: "GenAI-Powered Data Analytics"
    },
    {
      issuer: "SmartBridge",
      title: "Google Cloud GenAI Foundations Workshop"
    },
    {
      issuer: "Infosys Springboard",
      title: "Big Data 301"
    },
    {
      issuer: "Kodacy",
      title: "Generative AI Certification"
    },
    {
      issuer: "NoviTech",
      title: "Artificial Intelligence MasterClass; Dynamic Dashboards in Excel"
    }
  ]
};
