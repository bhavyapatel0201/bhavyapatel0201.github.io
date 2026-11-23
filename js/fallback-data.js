/**
 * GENERATED from data/content.json; do not edit by hand.
 * Used only when the page is opened straight from disk (file://), where fetch() is blocked.
 * Regenerate after editing content.json:  node tools/build-fallback.js
 */
window.DEFAULT_CONTENT_FALLBACK = {
  "profile": {
    "name": "Bhavya Patel",
    "firstName": "Bhavya",
    "title": "Master of Applied Computing Student",
    "university": "University of Windsor",
    "avatar": "assets/images/bhavya-patel.jpg",
    "specializationBadge": "AI/ML • Data Engineering • Systems & Automation",
    "tagline": "Master of Applied Computing student at the University of Windsor, looking for a 4–8 month co-op from January 2027. I build NLP extraction tools, forecasting models and PostgreSQL warehouses.",
    "bio": "I'm a Master of Applied Computing student at the University of Windsor. Before that I studied Computer Engineering at CHARUSAT in Gujarat (GPA 3.45/4.0) and worked four internships in AI/ML and software development.",
    "location": "Windsor, ON, Canada",
    "phone": "",
    "availabilityStatus": "Open to a 4–8 month co-op from January 2027",
    "resumeUrl": "assets/Bhavya_Patel_Master_Resume.pdf",
    "socials": {
      "github": "https://github.com/bhavyapatel0201",
      "linkedin": "https://www.linkedin.com/in/bhavya-patel-data",
      "email": "patel61d@uwindsor.ca"
    },
    "bio2": "At Digikentro I built an NLP system that parsed nearly 200 resumes in real time. At Agevole I built a SARIMAX model that forecast stock prices for 10 companies, with a Streamlit dashboard that cut insight-extraction time by about 40%.",
    "facts": [
      {
        "label": "Based in",
        "value": "Windsor, Ontario"
      },
      {
        "label": "Studying",
        "value": "Master of Applied Computing, since Jan 2026"
      },
      {
        "label": "Internships",
        "value": "4, from 2023 to 2025"
      }
    ]
  },
  "stats": [
    {
      "label": "Plant disease CNN accuracy",
      "value": "96.58%"
    },
    {
      "label": "Lower query latency (warehouse)",
      "value": "30–60%"
    },
    {
      "label": "Internships, 2023–2025",
      "value": "4"
    },
    {
      "label": "Resumes parsed in real time",
      "value": "~200"
    }
  ],
  "now": [
    {
      "label": "Studying",
      "text": "Master of Applied Computing at the University of Windsor"
    },
    {
      "label": "Recently earned",
      "text": "Introduction to Data Security & Data Management Concepts (DataCamp, Jul 2026)"
    },
    {
      "label": "Looking for",
      "text": "A 4–8 month co-op starting January 2027"
    },
    {
      "label": "Building",
      "text": "A dbt and DuckDB retail analytics platform, and an AI-assisted astrology engine that keeps the LLM to computed facts"
    }
  ],
  "nowUpdated": "Nov 2026",
  "analytics": {
    "goatcounter": ""
  },
  "specializations": [
    {
      "id": "aiml",
      "title": "AI/ML & Data Science",
      "subtitle": "PyTorch • TensorFlow • NLP • Computer Vision",
      "description": "Training and evaluating deep learning architectures (CNNs, VGG19, DenseNet), NLP document parsing, classical stereo vision (OpenCV, SIFT), and SARIMAX time-series forecasting.",
      "icon": "brain",
      "accentColor": "#6366f1"
    },
    {
      "id": "data",
      "title": "Databases & Data Engineering",
      "subtitle": "PostgreSQL • MySQL • Docker • ETL • Star-Schema",
      "description": "Architecting workload-aware star-schema relational data models, benchmarking query performance cuts (30–60%), data-quality checks, and automated ETL pipelines.",
      "icon": "database",
      "accentColor": "#06b6d4"
    },
    {
      "id": "systems",
      "title": "Systems & Automation",
      "subtitle": "Linux Systems • Shell Scripting • Socket • n8n",
      "description": "Unix/Linux systems programming, process management, socket programming, full-lifecycle REST API development, and automated workflow orchestrations using n8n.",
      "icon": "cpu",
      "accentColor": "#10b981"
    }
  ],
  "experience": [
    {
      "id": "digikentro",
      "role": "AI/ML & Software Development Intern",
      "company": "Digikentro",
      "location": "Vadodara, India",
      "period": "Aug 2025 – Nov 2025",
      "skills": [
        "NLP",
        "Python",
        "n8n",
        "REST APIs"
      ],
      "highlights": [
        "Built and validated an NLP resume-parsing system that processed nearly 200 resumes in real time against expected results.",
        "Built n8n workflows to automate repetitive steps in a data-processing pipeline.",
        "Debugged issues through root-cause analysis, mostly on my own, and documented the findings for the team."
      ]
    },
    {
      "id": "kintu",
      "role": "AI/ML Intern",
      "company": "Kintu Designs Pvt. Ltd.",
      "location": "Surat, India",
      "period": "Dec 2024 – Apr 2025",
      "skills": [
        "Python",
        "Statistical testing",
        "Cross-validation"
      ],
      "highlights": [
        "Analyzed multi-source datasets, using cross-validation and statistical tests to confirm data quality before reporting.",
        "Traced data-integrity issues to their root cause and documented assumptions, limits and next steps.",
        "Presented findings to non-technical stakeholders and business partners."
      ]
    },
    {
      "id": "agevole",
      "role": "AI/ML Intern",
      "company": "Agevole Innovation Pvt. Ltd.",
      "location": "Surat, India",
      "period": "May 2024 – June 2024",
      "skills": [
        "Python",
        "SARIMAX",
        "Streamlit",
        "pandas"
      ],
      "highlights": [
        "Built a SARIMAX model that forecast stock prices for 10 major companies, using real-time company news as a signal.",
        "Built a Streamlit dashboard for the forecasts that cut insight-extraction time by about 40%."
      ]
    },
    {
      "id": "uniteit",
      "role": "Software Development Intern",
      "company": "UniteIT",
      "location": "Ahmedabad, India",
      "period": "May 2023 – June 2023",
      "skills": [
        "Node.js",
        "JavaScript",
        "REST APIs",
        "Git"
      ],
      "highlights": [
        "Shipped Node.js REST API changes from requirements through implementation, testing and release.",
        "Wrote unit and integration tests before deployment and fixed integration defects across layers.",
        "Worked through Git and peer code review in an engineering team."
      ]
    }
  ],
  "projects": [
    {
      "id": "f1-race-dashboard",
      "title": "F1 Race Data Dashboard & Winner Predictor",
      "category": "aiml",
      "tags": [
        "Python",
        "Streamlit",
        "Plotly",
        "LightGBM"
      ],
      "summary": "Interactive dashboard on real Formula 1 data, plus a race-winner model evaluated with leak-free features, walk-forward validation and a held-out test season.",
      "links": {
        "github": "https://github.com/bhavyapatel0201/f1-race-dashboard",
        "demo": ""
      },
      "details": {
        "highlights": [
          "Built a Streamlit dashboard on the Jolpica-F1 API with results, race trace, driver gap, pit strategy, stint pace and track evolution views.",
          "Built a race-winner predictor (logistic regression and LightGBM) on rolling form, Elo-style driver and team ratings and circuit history.",
          "Wrote tests that change a race's result and assert none of that race's own features move, to catch data leakage.",
          "Evaluated by season only: walk-forward on 2020 to 2025, then one run on a held-out 2026 season.",
          "Reported the result honestly: the starting grid carried most of the signal, and the chosen model did not beat the pole sitter at picking winners on the 20-race test."
        ]
      },
      "metrics": "27 tests • walk-forward 2020–2025 • held-out 2026 season"
    },
    {
      "id": "retail-analytics-platform",
      "title": "Retail Analytics Platform (dbt + DuckDB)",
      "category": "data",
      "tags": [
        "dbt",
        "DuckDB",
        "SQL",
        "Python"
      ],
      "summary": "dbt analytics project on the Olist Brazilian e-commerce dataset: raw loader and tested staging layer done, marts in progress.",
      "links": {
        "github": "https://github.com/bhavyapatel0201/retail-analytics-platform",
        "demo": ""
      },
      "details": {
        "highlights": [
          "Loaded the nine Olist CSVs into DuckDB as raw text so every cleaning step lives in tested, version-controlled dbt models.",
          "Built nine staging views that rename, cast and trim, with source tests on the keys (9 views and 8 source tests passing).",
          "Profiled the raw data first and recorded what it showed: customer_id is per order, so the real key is customer_unique_id, and geolocation collapses from about 1,000,000 rows to one row per zip prefix.",
          "Chose DuckDB over Snowflake, BigQuery and PostgreSQL in a written decision record: free, reproducible and one local file."
        ]
      },
      "metrics": "9 staging views • 8 source tests passing"
    },
    {
      "id": "kitsune-nids",
      "title": "Kitsune NIDS: Network Intrusion Detector",
      "category": "aiml",
      "tags": [
        "Python",
        "Autoencoders",
        "Network security",
        "pytest"
      ],
      "summary": "Team project: an online network intrusion detector that scores each packet with an autoencoder ensemble over damped per-host statistics, our own implementation of Kitsune (NDSS 2018).",
      "links": {
        "github": "https://github.com/bhavyapatel0201/kitsune-nids",
        "demo": ""
      },
      "details": {
        "highlights": [
          "Part of a five-person University of Windsor team building an online detector from packets to alerts: 115 damped statistics per packet feed an autoencoder ensemble.",
          "Owned the lab: virtual machine setup, benign traffic generation and the attack scripts used to evaluate the detector.",
          "Built a timed attack scenario runner with a dry-run mode and validation.",
          "Worked through branches, pull requests, peer review and CI on every change."
        ]
      }
    },
    {
      "id": "ketana-drishti",
      "title": "Ketana Drishti: AI-Assisted Vedic Astrology",
      "category": "aiml",
      "tags": [
        "Python",
        "LLM",
        "Testing"
      ],
      "summary": "Computes first, interprets second: an ephemeris engine builds the chart, a rules layer derives facts, and an LLM is limited to explaining the facts it is given.",
      "links": {
        "github": "https://github.com/bhavyapatel0201/ketana-drishti",
        "demo": ""
      },
      "details": {
        "highlights": [
          "Separated calculation from interpretation: the chart engine and rules layer compute, and each fact carries an id and the path it came from.",
          "Computed the Vimshottari dasha from the Moon's longitude and documented the choice in an architecture decision record.",
          "Shipped tagged releases (v0.1.0 chart engine, v0.2.0 rules layer) with a changelog and a large automated test suite.",
          "Added a web interface with language switching, and states plainly that astrology has no validated predictive evidence."
        ]
      }
    },
    {
      "id": "sales-data-warehouse",
      "title": "Adaptive Sales Data Warehouse",
      "category": "data",
      "tags": [
        "PostgreSQL",
        "SQL",
        "Docker",
        "ETL"
      ],
      "summary": "Star-schema sales warehouse in PostgreSQL with workload-aware indexing. Benchmarks across 12 configurations showed 30–60% lower query latency.",
      "links": {
        "github": "https://github.com/bhavyapatel0201/adaptive-warehouse",
        "demo": ""
      },
      "details": {
        "highlights": [
          "Designed a star-schema data model in PostgreSQL with workload-aware indexing for analytics and reporting on a full sales dataset.",
          "Benchmarked queries across a 12-configuration matrix to confirm which changes cut latency by 30–60%.",
          "Ran the database in Docker so development and benchmark runs were reproducible.",
          "Documented the schema and configuration method so other developers can maintain it."
        ]
      },
      "metrics": "30–60% lower query latency • 12 configurations tested"
    },
    {
      "id": "ai-resume-extractor",
      "title": "AI Resume Extractor & Pipeline",
      "category": "aiml",
      "tags": [
        "Python",
        "n8n",
        "REST/JSON",
        "Generative AI"
      ],
      "summary": "A workflow that sends resumes from an intake form to a generative AI model over a REST API and writes candidate reports with python-docx.",
      "links": {
        "github": "https://github.com/bhavyapatel0201/ResumeExtractor",
        "demo": ""
      },
      "details": {
        "highlights": [
          "Mapped a front-end intake process to a back-end pipeline that calls a generative AI model over REST.",
          "Tested the prompt design and automation logic across several configurations to find the most reliable setup.",
          "Generated formatted candidate reports with python-docx and documented the workflow for handoff."
        ]
      }
    },
    {
      "id": "plant-disease-detection",
      "title": "Plant Leaf Disease Detection CNN",
      "category": "aiml",
      "tags": [
        "Python",
        "TensorFlow",
        "CNN"
      ],
      "summary": "A TensorFlow CNN that classifies plant leaf images by disease, reaching 96.58% accuracy.",
      "links": {
        "github": "",
        "demo": ""
      },
      "details": {
        "highlights": [
          "Trained a convolutional neural network to classify leaf images by disease type, reaching 96.58% accuracy.",
          "Preprocessed and augmented the images to generalize across lighting and leaf conditions.",
          "Evaluated with precision, recall and confusion matrices per class, then iterated on the architecture."
        ]
      },
      "metrics": "96.58% accuracy"
    },
    {
      "id": "stock-market-forecasting",
      "title": "Stock Market Analysis & Prediction",
      "category": "aiml",
      "tags": [
        "Python",
        "SARIMAX",
        "pandas",
        "Streamlit"
      ],
      "summary": "SARIMAX forecasting on historical stock data, with a Streamlit dashboard that presents the results.",
      "links": {
        "github": "",
        "demo": ""
      },
      "details": {
        "highlights": [
          "Built a Python pipeline to clean and structure historical time-series data.",
          "Developed a SARIMAX forecasting model and validated it against historical data.",
          "Built a Streamlit dashboard so non-technical readers can review forecasts and trends.",
          "Compared forecast accuracy across parameters and input features before settling on a setup."
        ]
      }
    },
    {
      "id": "stereo-image-matching",
      "title": "Stereo Image Matching & Epipolar Geometry",
      "category": "aiml",
      "tags": [
        "OpenCV",
        "SIFT",
        "RANSAC",
        "MAGSAC++"
      ],
      "summary": "Stereo image matching with SIFT features and epipolar geometry, comparing RANSAC and MAGSAC++.",
      "links": {
        "github": "https://github.com/bhavyapatel0201/Stereo-Image-Matching-and-Epipolar-Geometry",
        "demo": ""
      },
      "details": {
        "highlights": [
          "Matched stereo images using SIFT feature detection and epipolar geometry constraints.",
          "Estimated fundamental and essential matrices with RANSAC and MAGSAC++ on outlier-heavy image pairs.",
          "Drew matched keypoints and epipolar lines in OpenCV to check the geometry."
        ]
      }
    },
    {
      "id": "transfer-learning-classification",
      "title": "Transfer Learning for Object Classification",
      "category": "aiml",
      "tags": [
        "PyTorch",
        "VGG19",
        "DenseNet121"
      ],
      "summary": "Image classification in PyTorch with transfer learning, comparing VGG19 and DenseNet121.",
      "links": {
        "github": "https://github.com/bhavyapatel0201/Transfer-Learning-Object-Classification",
        "demo": ""
      },
      "details": {
        "highlights": [
          "Built an image classification pipeline in PyTorch using transfer learning on VGG19 and DenseNet121.",
          "Ran a hyperparameter search across model configurations to find the strongest setup.",
          "Preprocessed and augmented the dataset, then compared both architectures on validation accuracy."
        ]
      }
    },
    {
      "id": "credit-card-analysis",
      "title": "Credit Card Comparison & Web Search Engine",
      "category": "data",
      "tags": [
        "Java",
        "Spring Boot",
        "React",
        "Selenium"
      ],
      "summary": "University group project: a Spring Boot web app that crawls bank credit card pages with Selenium, counts keyword frequency, tracks search history and shows results in a React dashboard.",
      "links": {
        "github": "https://github.com/bhavyapatel0201/Credit-Card-Comparison-Analysis",
        "demo": ""
      },
      "details": {
        "highlights": [
          "Crawls bank credit card pages with Selenium and ChromeDriver.",
          "Counts keyword frequency across crawled pages and records search history.",
          "React and Vite dashboard connected to a Spring Boot REST API."
        ]
      },
      "metrics": "University group project"
    },
    {
      "id": "expense-tracker-android",
      "title": "Expense Tracker Android App",
      "category": "systems",
      "tags": [
        "Java",
        "Android Studio",
        "Gradle"
      ],
      "summary": "An Android expense tracker in Java, with unit tests for its calculation logic.",
      "links": {
        "github": "",
        "demo": ""
      },
      "details": {
        "highlights": [
          "Built the core UI and data-entry flows in Java from a specification.",
          "Wrote unit tests for the calculation and data-handling logic before adding features.",
          "Managed the build and dependencies with Gradle."
        ]
      }
    },
    {
      "id": "solar-unit-calculator",
      "title": "Solar Unit Calculator",
      "category": "web",
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "summary": "A browser calculator that estimates solar panel output and savings from energy-usage inputs.",
      "links": {
        "github": "",
        "demo": ""
      },
      "details": {
        "highlights": [
          "Wrote the calculation logic and a responsive layout in plain HTML, CSS and JavaScript.",
          "Validated inputs so invalid or out-of-range entries never reach the calculation."
        ]
      }
    }
  ],
  "skills": {
    "Programming languages": [
      "Python",
      "Java",
      "JavaScript",
      "C",
      "SQL"
    ],
    "Databases and data engineering": [
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Docker",
      "ETL pipeline design",
      "Star-schema modeling"
    ],
    "Machine learning and data science": [
      "PyTorch",
      "TensorFlow",
      "SARIMAX forecasting",
      "NLP",
      "Computer vision (OpenCV)",
      "Power BI",
      "Streamlit"
    ],
    "Systems and automation": [
      "Unix/Linux systems programming",
      "Shell scripting",
      "Process management",
      "Socket programming",
      "n8n automation"
    ],
    "Tools and practices": [
      "Git/GitHub",
      "REST APIs",
      "Unit and integration testing",
      "GitHub Copilot",
      "Claude Code"
    ]
  },
  "certifications": [
    {
      "id": "aws-cloud",
      "name": "AWS Academy Graduate – Cloud Foundations",
      "issuer": "Amazon Web Services (AWS)",
      "badge": "AWS",
      "badgeClass": "badge-aws",
      "date": "Mar 31, 2026",
      "hours": "20 Hours",
      "credentialId": "LPwNXqTq",
      "credentialUrl": "https://www.credly.com/go/LPwNXqTq",
      "status": "Verified Credential",
      "topics": [
        "Cloud Architecture",
        "EC2 & S3",
        "IAM Security",
        "VPC & Networking"
      ],
      "certificateFile": "assets/certificates/aws-cloud-foundations.pdf"
    },
    {
      "id": "aws-genai",
      "name": "AWS Academy Graduate – Generative AI Foundations",
      "issuer": "Amazon Web Services (AWS)",
      "badge": "GenAI",
      "badgeClass": "badge-genai",
      "date": "Jul 05, 2026",
      "hours": "12 Hours",
      "credentialId": "c5a241b0-e329-456f-a9ab-365575f3ccc0",
      "credentialUrl": "https://www.credly.com/badges/c5a241b0-e329-456f-a9ab-365575f3ccc0",
      "status": "Verified Credential",
      "topics": [
        "Foundation Models",
        "Prompt Engineering",
        "Fine-Tuning",
        "Responsible AI"
      ],
      "certificateFile": "assets/certificates/aws-generative-ai-foundations.pdf"
    },
    {
      "id": "dc-sql-perf",
      "name": "Improving Query Performance in SQL Server",
      "issuer": "DataCamp",
      "badge": "DataCamp",
      "badgeClass": "badge-datacamp",
      "date": "Jun 28, 2026",
      "hours": "4 Hours",
      "credentialId": "#48,571,620",
      "credentialUrl": "",
      "status": "Statement of Accomplishment",
      "topics": [
        "Execution Plans",
        "Index Optimization",
        "Query Tuning",
        "Latency Reduction"
      ],
      "certificateFile": "assets/certificates/datacamp-improving-query-performance-sql-server.pdf"
    },
    {
      "id": "dc-sql-trans",
      "name": "Transactions and Error Handling in SQL Server",
      "issuer": "DataCamp",
      "badge": "DataCamp",
      "badgeClass": "badge-datacamp",
      "date": "Jul 01, 2026",
      "hours": "4 Hours",
      "credentialId": "#48,615,551",
      "credentialUrl": "",
      "status": "Statement of Accomplishment",
      "topics": [
        "ACID Transactions",
        "Concurrency & Locks",
        "TRY...CATCH",
        "Savepoints"
      ],
      "certificateFile": "assets/certificates/datacamp-transactions-error-handling-sql-server.pdf"
    },
    {
      "id": "dc-db-design",
      "name": "Database Design",
      "issuer": "DataCamp",
      "badge": "DataCamp",
      "badgeClass": "badge-datacamp",
      "date": "May 10, 2026",
      "hours": "4 Hours",
      "credentialId": "#47,592,809",
      "credentialUrl": "",
      "status": "Statement of Accomplishment",
      "topics": [
        "Dimensional Modeling",
        "Star Schema",
        "Normalization",
        "OLAP vs OLTP"
      ],
      "certificateFile": "assets/certificates/datacamp-database-design.pdf"
    },
    {
      "id": "dc-snowflake",
      "name": "Introduction to Snowflake",
      "issuer": "DataCamp",
      "badge": "DataCamp",
      "badgeClass": "badge-datacamp",
      "date": "May 25, 2026",
      "hours": "2 Hours",
      "credentialId": "#47,908,471",
      "credentialUrl": "",
      "status": "Statement of Accomplishment",
      "topics": [
        "Cloud Data Warehouse",
        "Virtual Warehouses",
        "Data Sharing",
        "Scaling Compute"
      ],
      "certificateFile": "assets/certificates/datacamp-introduction-to-snowflake.pdf"
    },
    {
      "id": "dc-data-mgmt",
      "name": "Data Management Concepts",
      "issuer": "DataCamp",
      "badge": "DataCamp",
      "badgeClass": "badge-datacamp",
      "date": "Jul 21, 2026",
      "hours": "2 Hours",
      "credentialId": "#48,894,668",
      "credentialUrl": "",
      "status": "Statement of Accomplishment",
      "topics": [
        "Data Governance",
        "Master Data Management",
        "Data Architecture",
        "Storage Types"
      ],
      "certificateFile": "assets/certificates/datacamp-data-management-concepts.pdf"
    },
    {
      "id": "dc-data-sec",
      "name": "Introduction to Data Security",
      "issuer": "DataCamp",
      "badge": "DataCamp",
      "badgeClass": "badge-datacamp",
      "date": "Jul 21, 2026",
      "hours": "2 Hours",
      "credentialId": "#48,912,994",
      "credentialUrl": "",
      "status": "Statement of Accomplishment",
      "topics": [
        "Access Control",
        "Data Encryption",
        "Compliance & Privacy",
        "Threat Vectors"
      ],
      "certificateFile": "assets/certificates/datacamp-introduction-to-data-security.pdf"
    },
    {
      "id": "sterling-cyber",
      "name": "Sterling Cybersecurity Workshop",
      "issuer": "Sterling Information Technologies Inc.",
      "badge": "Cyber",
      "badgeClass": "badge-sec",
      "date": "Apr 01, 2026",
      "hours": "Workshop",
      "credentialUrl": "",
      "status": "Certificate of Completion",
      "topics": [
        "Ethical Hacking",
        "Network Defense",
        "Digital Forensics",
        "Threat Mitigation"
      ],
      "certificateFile": "assets/certificates/sterling-cybersecurity-workshop.pdf",
      "partners": "In partnership with University of Windsor & EC-Council"
    }
  ],
  "education": [
    {
      "degree": "Master of Applied Computing",
      "institution": "University of Windsor",
      "location": "Windsor, ON, Canada",
      "period": "Jan 2026 – Present",
      "coopStatus": "Open to a 4–8 month Co-Op commencing in Jan 2027",
      "highlights": [
        "Advanced graduate studies in computing systems, AI/ML, and software architecture",
        "Actively seeking 4–8 month Co-Op placement beginning January 2027"
      ]
    },
    {
      "degree": "Bachelor of Technology, Computer Engineering",
      "institution": "Charotar University of Science and Technology (CHARUSAT)",
      "location": "Anand, Gujarat, India",
      "period": "Sept 2021 – May 2025",
      "gpa": "3.45 / 4.0",
      "highlights": [
        "Rigorous coursework in Operating Systems, Database Systems, Computer Architecture, Data Structures, and Software Engineering",
        "Graduated with 3.45 / 4.0 GPA"
      ]
    }
  ],
  "contact": {
    "heading": "Get in touch",
    "subheading": "Email is the quickest way to reach me. I'm in Windsor, Ontario, and open to a 4–8 month co-op from January 2027.",
    "email": "patel61d@uwindsor.ca",
    "phone": "",
    "location": "Windsor, ON, Canada",
    "formEndpoint": "https://formsubmit.co/ajax/patel61d@uwindsor.ca",
    "socialLinks": [
      {
        "platform": "Email",
        "url": "mailto:patel61d@uwindsor.ca",
        "handle": "patel61d@uwindsor.ca"
      },
      {
        "platform": "LinkedIn",
        "url": "https://www.linkedin.com/in/bhavya-patel-data",
        "handle": "Bhavya Patel"
      },
      {
        "platform": "GitHub",
        "url": "https://github.com/bhavyapatel0201",
        "handle": "Bhavya Patel"
      }
    ]
  }
};
