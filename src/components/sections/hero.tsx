import { Button } from '@/components/ui/button';
import { Container } from '../container';
import Link from 'next/link';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative bg-secondary py-24 sm:py-32 md:py-40"
    >
      <div
        className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[10px_10px] [mask-image:linear-gradient(0deg,transparent,rgba(255,255,255,0.05))]"
        style={{
          backgroundSize: '32px 32px',
        }}
      ></div>
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Naveen, AI Engineer
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Certified Python Developer with expertise in Agentic AI, LangChain,
            RAG, Finetuning, Custom Model Training, and n8n Automation.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button asChild size="lg">
              <Link href="#contact">Get In Touch</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#projects">View My Work</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
