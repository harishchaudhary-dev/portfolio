"""Single source of truth for portfolio content. Projects are pulled live from GitHub (see github.py);
this file only holds the profile, skills, focus areas and per-repo curation (titles, summaries, stack)."""

GITHUB_USER = "harishchaudhary-dev"

PROFILE = {
    "name": "Harishchandra Chaudhary",
    "title": "AI Engineer",
    "tagline": "I build LLM applications end to end: RAG pipelines, tool-using agents, MCP servers and the evaluation harnesses that keep them reliable.",
    "location": "India · Open to remote",
    "email": "harishchaudhary.dev@gmail.com",
    "links": {
        "github": f"https://github.com/{GITHUB_USER}",
        "linkedin": "https://www.linkedin.com/in/harishchaudhary-dev/",
    },
    "about": (
        "AI engineer focused on taking LLM systems from prototype to something measurable. "
        "My work centres on retrieval, agents and evaluation: typed APIs, reproducible pipelines "
        "and tests that show whether a change made the system better or worse."
    ),
}

SKILLS = {
    "LLMs & Agents": ["OpenAI API", "Anthropic API", "LangChain", "Tool calling", "MCP (FastMCP)", "Structured outputs"],
    "RAG & Retrieval": ["Embeddings", "Semantic search", "Agentic RAG", "Document ingestion", "Citations"],
    "Evaluation": ["DeepEval", "LLM-as-judge", "Agent trajectory evals", "Regression tracking"],
    "ML & Serving": ["PyTorch / Transformers", "scikit-learn", "TensorFlow / Keras", "ONNX Runtime", "Fine-tuning"],
    "Backend": ["Python", "FastAPI", "Django", "Flask", "Pydantic", "SQLite / PostgreSQL"],
    "Tooling & Delivery": ["Streamlit", "React", "Playwright", "Docker", "Git / GitHub", "Vercel"],
}

# What I work on (grounded in the repositories below).
FOCUS = [
    {
        "title": "Retrieval-augmented generation",
        "text": "Document Q&A where retrieval is exposed as an agent tool, so the model decides when to look things up and answers from the retrieved text.",
        "tags": ["LangChain", "Embeddings", "Streamlit"],
    },
    {
        "title": "Agents & tool use",
        "text": "Agents with typed tool schemas, forced tool-calling for structured extraction, MCP servers, and loops that turn failures into guardrails.",
        "tags": ["MCP", "Pydantic", "Playwright"],
    },
    {
        "title": "Evaluation & quality",
        "text": "Scored runs, saved results and side-by-side comparison for RAG pipelines and agents, covering correctness, efficiency, planning and tool use.",
        "tags": ["DeepEval", "LLM-as-judge", "Dashboards"],
    },
    {
        "title": "Model serving",
        "text": "Fine-tuned classifiers exported to ONNX with INT8 quantisation and served behind FastAPI for low-latency inference.",
        "tags": ["DistilBERT", "ONNX", "FastAPI"],
    },
]

# Curated repositories (key = GitHub repo name). Live data (language, stars, last push, demo URL) is merged in.
# Repos not listed here are ignored. Order = display order within a category.
PROJECT_META = {
    "Llm_Evaluation_system": {
        "name": "LLM Evaluation System",
        "category": "Evaluation",
        "summary": "Evaluation lab for a RAG pipeline: asks questions over a PDF, scores answers with DeepEval and compares saved runs in a Streamlit dashboard.",
        "stack": ["Python", "DeepEval", "LangChain", "OpenAI", "Streamlit"],
        "featured": True,
    },
    "LangChain_Agent_Evaluation_System": {
        "name": "LangChain Agent Evaluation System",
        "category": "Evaluation",
        "summary": "Framework for measuring the correctness, efficiency, planning quality and tool-use behaviour of LangChain agents.",
        "stack": ["Python", "LangChain", "DeepEval", "OpenAI"],
        "featured": True,
    },
    "ACL_RAG_langchain": {
        "name": "Agentic RAG Document Assistant",
        "category": "RAG",
        "summary": "Upload PDF, Markdown or text files and chat with them. Builds an ephemeral semantic index and exposes retrieval to the agent as a tool.",
        "stack": ["Python", "LangChain", "OpenAI", "Streamlit", "uv"],
        "featured": True,
    },
    "self-improving-agent": {
        "name": "Self-Improving Scheduling Agent",
        "category": "Agents",
        "summary": "Patient-scheduling agent with an eval harness and an improvement loop that converts failures into guardrail rules, then reports score deltas and regressions.",
        "stack": ["Python", "Anthropic SDK", "Eval harness"],
        "featured": True,
    },
    "fine-tuning-turn-detection-model": {
        "name": "End-of-Turn Detector",
        "category": "ML & Serving",
        "summary": "Production-oriented end-of-turn detection for voice agents: fine-tuned DistilBERT, ONNX INT8 inference and a FastAPI service.",
        "stack": ["Python", "Transformers", "ONNX Runtime", "FastAPI"],
        "featured": True,
    },
    "mcp-task-management-server": {
        "name": "MCP Task Management Server",
        "category": "Agents",
        "summary": "Model Context Protocol server that lets AI assistants create, update and query tasks through typed tools backed by SQLite.",
        "stack": ["Python", "FastMCP", "SQLite"],
    },
    "Autonomous-lead-enrichment-agent": {
        "name": "Lead Enrichment Agent",
        "category": "Agents",
        "summary": "Crawls company sites and extracts structured intelligence with an LLM using forced tool-calling and Pydantic-validated output.",
        "stack": ["Python", "Playwright", "Pydantic", "LLM tool-calling"],
    },
    "local-document-intelligence-rag": {
        "name": "Local Document Intelligence (RAG)",
        "category": "RAG",
        "summary": "Retrieval-augmented question answering over local documents.",
        "stack": ["RAG"],
    },
    "enterprise-text2sql-agent": {
        "name": "Enterprise Text-to-SQL Agent",
        "category": "Agents",
        "summary": "Agent that turns natural-language questions into SQL over enterprise data.",
        "stack": ["Text-to-SQL", "Agents"],
    },
    "enterprise-ai-knowledge-platform": {
        "name": "Enterprise AI Knowledge Platform",
        "category": "RAG",
        "summary": "AI-powered knowledge platform for searching and answering over company information.",
        "stack": ["RAG", "Knowledge base"],
    },
    "vireo-digest": {
        "name": "Support Ticket Digest",
        "category": "Applications",
        "summary": "Turns 18 months of support tickets into a weekly digest, an agent workload view and a business case, evaluated against hand-labelled tickets.",
        "stack": ["Python", "Analytics", "Evaluation"],
    },
    "deepfake-detection-app": {
        "name": "Deepfake Detection Platform",
        "category": "ML & Serving",
        "summary": "Transfer-learning pipeline on MobileNetV2 that detects manipulated faces, with a FastAPI backend and Streamlit dashboard.",
        "stack": ["Python", "TensorFlow", "Keras", "FastAPI", "Streamlit"],
    },
    "ai-resume-analyzer": {
        "name": "HireMind AI Resume Analyzer",
        "category": "Applications",
        "summary": "Extracts candidate data from PDF/DOCX resumes and scores them against a job description. Flask API with a Streamlit front end.",
        "stack": ["Python", "Flask", "Streamlit"],
    },
    "spotter-weather-routing": {
        "name": "Stormline — Weather-Aware Truck Routing",
        "category": "Applications",
        "summary": "Compares route options using hourly forecasts at each checkpoint's ETA, risk rules and travel time. React + Django.",
        "stack": ["React", "Django", "OSRM", "Open-Meteo"],
    },
    "customer-intelligence-platform": {
        "name": "Customer Intelligence Platform",
        "category": "ML & Serving",
        "summary": "RFM analytics and unsupervised customer segmentation on retail transactions, delivered as a Streamlit app.",
        "stack": ["Python", "scikit-learn", "Pandas", "Streamlit"],
    },
}
