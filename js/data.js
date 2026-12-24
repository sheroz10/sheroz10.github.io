// Content for the portfolio. Every fact comes from Sheroz Shakir's DevOps CV or the previous version of this site.
window.PORTFOLIO = {
  name: "Sheroz Shakir",
  shortName: "sheroz",
  title: "Cloud DevOps Engineer",
  location: "Based in South Asia",
  email: "sherozshakir786@gmail.com",
  github: "https://github.com/sheroz10",
  linkedin: "https://linkedin.com/in/sheroz-shakir003",
  cv: "Sheroz_Shakir_DevOps_Resume.pdf",
  video: "intro.mp4",
  bio: "I build and run reliable delivery pipelines, Kubernetes platforms and GitOps workflows, and I write the backend services that ship through them. About 2 years of DevOps experience in a payments fintech, backed by a Python and Laravel development background.",

  heroChips: ["Kubernetes", "TeamCity", "Argo CD", "Docker", "OpenShift", "Helm", "Terraform", "Ansible", "GCP", "GitOps", "Prometheus", "Grafana", "Python", "FastAPI", "Laravel", "Vault"],
  coreStack: ["Kubernetes", "TeamCity", "Argo CD", "Docker", "Helm", "Terraform", "Ansible", "GCP", "Prometheus", "Grafana"],

  impact: [
    { value: "~2 yrs", short: "DevOps at i2c Inc.", long: "About 2 years at i2c Inc., a payments-processing fintech, running CI/CD, Kubernetes and GitOps for production-grade systems across Dev, QA, UAT, Staging, Performance and Production." },
    { value: "1000+", short: "CI/CD pipelines designed & maintained", long: "Designed and maintained 1000+ CI/CD pipelines with SonarQube, Nexus, Helm and Kustomize, and now own the self-hosted TeamCity CI/CD platform." },
    { value: "27+", short: "Scrum teams supported", long: "L1/L2 incident response and root cause analysis for 27+ scrum teams, later providing L3/L4 infrastructure support on the Core DevOps/Platform team." },
    { value: "300+", short: "Batch processes monitored", long: "Integrated Prometheus and Grafana, and monitored 300+ batch processes, 200+ applications and 100+ web services with Nagios, Xymon and Dynatrace." },
    { value: "GCP", short: "Associate Cloud Engineer certified", long: "Google Cloud Certified – Associate Cloud Engineer. Hands-on GCP work includes GKE, Compute Engine, Managed Instance Groups, Pub/Sub and Cloud Functions." }
  ],

  skills: [
    { title: "Cloud", items: "GCP (GKE, Compute Engine, Managed Instance Groups, Pub/Sub, Cloud Functions)" },
    { title: "Containers & orchestration", items: "Docker, Kubernetes, OpenShift, Helm, Kustomize, F5 NGINX Ingress, Cilium" },
    { title: "CI/CD & GitOps", items: "TeamCity (Kotlin DSL), Argo CD, Bitbucket, GitHub Actions, Git, SVN, SonarQube, Nexus" },
    { title: "IaC, scripting & frameworks", items: "Terraform, Ansible, Python, Bash, FastAPI, Flask, Laravel, PHP" },
    { title: "Security", items: "Vault, External Secrets Operator, Sealed Secrets, TLS/SSL, Trivy, SBOM, JWT" },
    { title: "Monitoring", items: "Prometheus, Grafana, ELK, Dynatrace, Nagios, Xymon" },
    { title: "Systems & databases", items: "RHEL 9/10, Linux, DNS, Load Balancing, Firewall Rules, MySQL, PostgreSQL" },
    { title: "Full stack", items: "Laravel Breeze, Blade, Tailwind, SQLAlchemy, Pydantic, HTML/CSS, SQL, Postman" }
  ],

  strengths: [
    "CI/CD platform ownership: a self-hosted TeamCity with 1000+ pipelines, moving to pipeline-as-code in Bitbucket.",
    "Kubernetes and GitOps operations with a central, Helm-managed Argo CD.",
    "Infrastructure as code and automation with Terraform, Ansible and shell scripts.",
    "Incident response and troubleshooting on Kubernetes, from Cilium conflicts to lost persistent volumes and broken TLS chains.",
    "Security hardening in a regulated environment: Vault, External Secrets Operator, Trivy scanning and SBOMs.",
    "Developer-friendly collaboration, backed by a Python and Laravel backend background."
  ],

  architecture: [
    "GitOps delivery across QA, UAT and Production with per-team RBAC in Argo CD.",
    "Multibranch Java batch deployments with promotion gating.",
    "TLS certificate management with Vault and External Secrets Operator.",
    "Centralised logging built from scratch with ELK, plus Prometheus and Grafana monitoring.",
    "Ingress with the F5 NGINX Ingress Controller, and rootless/non-root container hardening on RHEL 9.",
    "GCP infrastructure as code: a GKE cluster, managed instance groups and an event-driven Pub/Sub to Cloud Functions flow."
  ],

  values: [
    { emoji: "⚙️", title: "Automation", desc: "Pipelines and playbooks instead of manual steps." },
    { emoji: "🛡️", title: "Security", desc: "Hardening and secrets management built in." },
    { emoji: "📈", title: "Observability", desc: "Metrics and logs that make incidents clear." },
    { emoji: "🤝", title: "Developer focus", desc: "Platforms that are easy for developers to use." }
  ],

  experience: [
    {
      role: "Cloud DevOps Engineer (Automation)", company: "i2c Inc.", period: "Jan 2026 – Present",
      highlights: [
        "Own the self-hosted TeamCity CI/CD platform; scaled it horizontally with a dedicated server and build agents for AI/agentic workloads.",
        "Leading the move from hard-coded TeamCity pipelines to pipeline-as-code in Bitbucket with Trivy scanning and SBOMs; re-architected Java batch deployments to a multibranch model with promotion gating.",
        "Run a central, Helm-managed Argo CD; onboarded AI services declaratively across QA, UAT and Production with per-team RBAC.",
        "Upgraded the F5 NGINX Ingress Controller across Performance, UAT and Production clusters; driving rootless/non-root container hardening on RHEL 9.",
        "Resolved Kubernetes incidents including Cilium conflicts with endpoint-security agents, lost MySQL/Redis persistent volumes and broken TLS chains.",
        "Implemented TLS certificate management with Vault and External Secrets Operator, built ELK logging from scratch, and wrote Ansible provisioning playbooks."
      ],
      tags: ["TeamCity", "Argo CD", "Helm", "Bitbucket", "Trivy", "Vault", "Ansible", "Kubernetes"]
    },
    {
      role: "Associate Cloud DevOps Engineer (SRE & Release → Automation)", company: "i2c Inc.", period: "Feb 2025 – Jan 2026",
      highlights: [
        "Promoted from SRE & Release to the Core DevOps/Platform team in Jun 2025, providing L3/L4 infrastructure support.",
        "Built Kubernetes clusters and GitOps with Argo CD; designed and maintained 1000+ CI/CD pipelines with SonarQube, Nexus, Helm and Kustomize.",
        "Integrated Prometheus and Grafana; monitored 300+ batch processes, 200+ applications and 100+ web services with Nagios, Xymon and Dynatrace.",
        "L1/L2 incident response and RCA for 27+ scrum teams; automated RHEL operations with shell scripts."
      ],
      tags: ["Kubernetes", "Argo CD", "SonarQube", "Nexus", "Prometheus", "Grafana"]
    },
    {
      role: "Intern Laravel Developer", company: "Invictus Hub", period: "Dec 2024 – Feb 2025",
      highlights: ["Engineered a Jira-like task manager; optimised schemas for 50% more concurrent users."],
      tags: ["Laravel", "PHP", "MySQL"]
    },
    {
      role: "Intern Backend Developer", company: "Eamiq Logics", period: "Jun 2023 – Aug 2023",
      highlights: ["Developed a RESTful backend using Flask, contributing to a 30% reduction in server response times."],
      tags: ["Flask", "Python", "REST API"]
    }
  ],

  projects: [
    { kind: "GitOps", name: "Dify Helm Chart for Argo CD (QA)", description: "A pinned upstream Dify Helm chart (0.37.0) with locally owned QA values, rendered and deployed by Argo CD. GitHub Actions runs lint-and-render validation, and chart provenance (source tag, commit, checksums) is recorded.", tags: ["Argo CD", "Helm", "GitHub Actions", "Kubernetes"], url: "https://github.com/sheroz10/ArgoCd_helm_repo" },
    { kind: "Cloud IaC", name: "GCP Infrastructure with Terraform", description: "Provisioned a GKE cluster and managed instance groups entirely as code with Terraform, and built an event-driven flow with Pub/Sub triggering Cloud Functions.", tags: ["Terraform", "GKE", "Compute Engine", "Pub/Sub", "Cloud Functions"] },
    { kind: "Automation", name: "JDK/JRE & Apache Tomcat Upgrade Automation", description: "Built a TeamCity pipeline that upgrades JDK, JRE and Apache Tomcat server by server with zero downtime on Production. Each run logs versions and status to a database, surfaced in a portal I built for a fleet-wide view.", tags: ["TeamCity", "Shell", "Database", "Web Portal"] },
    { kind: "Desktop App", name: "DukaanOS", description: "A point of sale for small shops that works without an internet connection. This repository publishes the Windows installers (Windows 10 or 11), and the app can update itself from its Owner screen.", tags: ["Point of Sale", "Offline-first", "Windows"], url: "https://github.com/sheroz10/DukaanOS-releases" },
    { kind: "Backend", name: "ConnectSphere: Social Media Clone", description: "Designed and deployed a Dockerized FastAPI backend with a CI/CD pipeline, integrated PostgreSQL with indexing and query optimisation, and automated testing.", tags: ["FastAPI", "Docker", "CI/CD", "PostgreSQL"], url: "https://github.com/sheroz10/ConnectSphere" },
    { kind: "Final Year Project · AI", name: "FCIT Connect: E-Repository with Chatbot", description: "Led the design and implementation of a secure JWT authentication system and integrated an AI-powered chatbot using RAG with LangChain and the Pinecone vector database. Built the UI with ShadCN.", tags: ["JWT", "RAG", "LangChain", "Pinecone", "ShadCN"] },
    { kind: "Full Stack", name: "WorkManager: Smart Task Manager", description: "A Laravel 11 productivity app with Breeze authentication and Blade views. Users create, edit, categorise and complete assignments with deadlines, and filter them by category or search.", tags: ["Laravel 11", "Breeze", "Blade", "MySQL / SQLite"], url: "https://github.com/sheroz10/WorkManager" },
    { kind: "REST API", name: "URL Shortening Service", description: "A Laravel RESTful API with MySQL that shortens URLs and lets clients retrieve, update and delete short links and view access statistics.", tags: ["Laravel", "MySQL", "REST API"], url: "https://github.com/sheroz10/sheroz-innovaxel-shakir" },
    { kind: "Full Stack", name: "PixelPosition: Job Portal", description: "A job portal website built with the Laravel framework.", tags: ["Laravel", "PHP"], url: "https://github.com/sheroz10/PixelPosition" },
    { kind: "REST API", name: "TaskCascade: Task Management API", description: "A RESTful API in Laravel and MySQL for dynamic task management, with a task assignment and tracking system for team collaboration.", tags: ["Laravel", "MySQL", "Postman"] }
  ],

  education: [
    { title: "Bachelor in Computer Science", org: "Punjab University College of Information Technology (PUCIT)", meta: "Sep 2021 – May 2025 · CGPA 3.37/4.00" },
    { title: "Google Cloud Certified – Associate Cloud Engineer", org: "Google Cloud", meta: "" }
  ],

  bgIcons: [
    "googlecloud-plain", "kubernetes-plain", "docker-plain", "terraform-plain", "ansible-plain",
    "argocd-plain", "helm-original", "prometheus-original", "grafana-original", "nginx-original",
    "linux-plain", "git-plain", "github-original", "bash-plain", "python-plain",
    "laravel-original", "teamcity-original", "redhat-plain", "vault-original", "bitbucket-original"
  ]
};
