---
title: IITK Companion Agent
tagline: A RAG + ReAct agent that answers academic questions about IIT Kanpur.
kind: academic
role: Self project
period: May – Jul 2025
order: 10
stack: [LangChain, FAISS, FLAN-T5, Hugging Face, Streamlit]
metrics:
  - { value: "500+", label: "queries per day" }
  - { value: "+22%", label: "retrieval accuracy" }
roles: [ai]
---

A Retrieval-Augmented Generation system built with **LangChain** and **FAISS** for precise academic queries such as courses, prerequisites and rules.

- Fine-tuned **Google FLAN-T5** on a custom dataset.
- Added a **ReAct agent** with prerequisite-checking tools, so the agent can reason over course dependencies instead of only retrieving text.
- Deployed as a **Streamlit** app serving 500+ queries a day, which improved retrieval accuracy by 22%.
