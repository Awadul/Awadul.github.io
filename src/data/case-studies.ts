export type CaseStudy = {
  id: string
  category: string
  title: string
  summary: string
  problem: string
  approach: string
  tech: string[]
  link: string
  linkLabel: string
  source?: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'mynext9to5',
    category: 'AI & document processing',
    title: 'MyNext9to5',
    summary: 'Turning unstructured resume PDFs into structured candidate information for recruitment review.',
    problem: 'Resume PDFs hold candidate information in inconsistent formats, which makes applicants hard to compare against a role.',
    approach: 'The platform parses PDFs, extracts candidate data and scores applicants against job criteria to support the review workflow. The product is live; its source remains private.',
    tech: ['Next.js', 'OpenAI API', 'PostgreSQL', 'Supabase'],
    link: 'https://mynext9to5.com',
    linkLabel: 'Visit MyNext9to5',
  },
  {
    id: 'cargo-crm',
    category: 'Business applications',
    title: 'Cargo Express Freight CRM',
    summary: 'A custom CRM that brings shipment management and client operations into one logistics workflow.',
    problem: 'Freight teams need a shared view of shipment and customer information across client operations.',
    approach: 'Shipment management and client operations come together in a web application built around the logistics workflow. The public client site is linked here; the CRM itself is not a public demo.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    link: 'https://cargoexpressfreight.com/',
    linkLabel: 'Visit client website',
  },
  {
    id: 'radwi-platform',
    category: 'Web design & systems',
    title: 'RADWI Corporate Platform',
    summary: 'A corporate website redesign for an IoT hardware and engineering company.',
    problem: 'The company needed a clearer client-facing presentation of its products, engineering capabilities and identity.',
    approach: 'A reusable design system, responsive layouts and scroll-triggered motion built with React, Tailwind CSS and Framer Motion. The prototype source is public and the live site is linked below.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    link: 'https://rad-wi.com',
    linkLabel: 'Visit RADWI',
    source: 'https://github.com/Awadul/RADWI---Protype-Website-View',
  },
  {
    id: 'nust-rag',
    category: 'Retrieval & AI',
    title: 'NUST Student Guide Bot',
    summary: 'A policy-document retrieval project built on a custom hybrid search pipeline.',
    problem: 'Policy documents are long and spread across a corpus, so finding the passage that answers a question takes time.',
    approach: 'A custom retrieval pipeline combines TF-IDF keyword precision with MinHash LSH and SimHash fuzzy matching, without an off-the-shelf vector database. This was an academic Big Data project with Sajjad Ur Rehman and Nafeel Mannan; the source is public and there is no live demo.',
    tech: ['Python', 'TF-IDF', 'MinHash LSH', 'SimHash'],
    link: 'https://github.com/Awadul/NUST-Policy-Document-RAG-System',
    linkLabel: 'View source',
  },
]
