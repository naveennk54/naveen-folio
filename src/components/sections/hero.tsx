import { Button } from '@/components/ui/button';
import { Container } from '../container';
import Link from 'next/link';
import { TypingAnimation } from './typing-animation';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background"
    >
      <div className="absolute inset-[-100%] animated-gradient bg-gradient-to-r from-background via-primary/20 to-accent/20"></div>
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center px-4 sm:px-6 lg:px-8">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Naveen, <TypingAnimation />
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
