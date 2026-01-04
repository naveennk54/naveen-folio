import {
  Bot,
  CodeXml,
  Workflow,
  BrainCircuit,
  Database,
  Link,
  BookText,
  Cog,
  ScanText,
  Monitor,
  GitGraph,
} from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export const services = [
  {
    icon: Bot,
    title: 'AI Consulting',
    description:
      'Providing expert advice to help you integrate AI into your business, identifying opportunities and defining a roadmap for success.',
  },
  {
    icon: CodeXml,
    title: 'Custom Model Development',
    description:
      'Designing and training bespoke AI models, including CNNs, RAG, and fine-tuning on proprietary data, to meet your specific needs.',
  },
  {
    icon: Monitor,
    title: 'Web Development',
    description:
      'Creating responsive, high-performance websites and web applications to bring your ideas to life online.',
  },
  {
    icon: Workflow,
    title: 'n8n Automation',
    description:
      'Building powerful, automated workflows with n8n to connect your apps and services, streamlining your business processes.',
  },
];

export const projects = [
  {
    title: 'Agentic AI Customer Support',
    description:
      'Developed a multi-agent system using LangGraph for a customer support chatbot that can handle complex queries and escalate to human agents when necessary.',
    tags: ['Agentic AI', 'LangChain', 'RAG', 'LangGraph', 'Streamlit'],
    imageUrl: PlaceHolderImages.find((img) => img.id === 'project-1')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find((img) => img.id === 'project-1')?.imageHint ?? '',
    projectUrl: 'https://swift-support-agent.streamlit.app/',
    documentationUrl: 'https://docs.google.com/document/d/1juMB3gEoj9ZB3UT3lhpKBub-Smuhd5ISqRfFgZWArMg/edit?usp=sharing',
  },
  {
    title: 'Advanced RAG Pipeline for Research',
    description:
      'Built a Retrieval-Augmented Generation pipeline with Pinecone to provide accurate, context-aware answers from a vast corpus of scientific papers.',
    tags: ['RAG', 'Pinecone', 'LangChain', 'Streamlit'],
    imageUrl: PlaceHolderImages.find((img) => img.id === 'project-2')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find((img) => img.id === 'project-2')?.imageHint ?? '',
    projectUrl: 'https://research-rag-agent.streamlit.app/',
    documentationUrl: '#',
  },
  {
    title: 'Custom CNN for Document OCR',
    description:
      'Trained a Convolutional Neural Network for Optical Character Recognition to digitize and process information from scanned invoices with over 98% accuracy.',
    tags: ['CNN', 'OCR', 'Custom Model'],
    imageUrl: PlaceHolderImages.find((img) => img.id === 'project-3')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find((img) => img.id === 'project-3')?.imageHint ?? '',
    projectUrl: '#',
    documentationUrl: '#',
  },
  {
    title: 'Automated Content Moderation',
    description:
      'Created an n8n workflow integrated with a fine-tuned model to automatically flag and categorize user-generated content, reducing manual moderation time by 80%.',
    tags: ['Finetuning', 'n8n Automation', 'API'],
    imageUrl: PlaceHolderImages.find((img) => img.id === 'project-4')?.imageUrl ?? '',
    imageHint: PlaceHolderImages.find((img) => img.id === 'project-4')?.imageHint ?? '',
    projectUrl: '#',
    documentationUrl: '#',
  },
];

export const skills = [
    {
        icon: BrainCircuit,
        name: 'Agentic AI',
        description: 'Building autonomous AI agents that can reason, plan, and execute complex tasks.'
    },
    {
        icon: Link,
        name: 'LangChain',
        description: 'Developing applications powered by language models, from chatbots to complex reasoning engines.'
    },
    {
        icon: GitGraph,
        name: 'LangGraph',
        description: 'Constructing robust, stateful multi-agent architectures with cyclical graphs.'
    },
    {
        icon: BookText,
        name: 'RAG',
        description: 'Enhancing language models with external knowledge through Retrieval-Augmented Generation.'
    },
    {
        icon: Cog,
        name: 'Finetuning',
        description: 'Adapting pre-trained models to specific domains and tasks for improved performance.'
    },
    {
        icon: ScanText,
        name: 'CNN & OCR',
        description: 'Applying Convolutional Neural Networks for accurate text extraction from images.'
    },
    {
        icon: Database,
        name: 'Pinecone',
        description: 'Utilizing vector databases for high-performance similarity search in AI applications.'
    },
    {
        icon: Workflow,
        name: 'n8n Automation',
        description: 'Creating complex automation workflows to connect various APIs and services.'
    },
    {
        icon: Monitor,
        name: 'Front-End Dev',
        description: 'Building responsive and intuitive user interfaces for AI-powered applications.'
    }
];

export const socialLinks = [
  { href: 'https://github.com/your-username', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/naveen-kumar-0b426320b', label: 'LinkedIn' },
];
