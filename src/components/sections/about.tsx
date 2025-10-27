'use client';

import Image from 'next/image';
import { Container } from '../container';
import { MotionWrapper } from '../motion-wrapper';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BrainCircuit, Code, Award } from 'lucide-react';

export function About() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-me');
  const stats = [
    {
      value: '5+',
      label: 'Years of Experience',
      icon: Award,
    },
    {
      value: '20+',
      label: 'AI Projects Completed',
      icon: BrainCircuit,
    },
    {
      value: '1M+',
      label: 'Lines of Code Written',
      icon: Code,
    },
  ];

  return (
    <section id="about" className="bg-secondary">
      <Container>
        <MotionWrapper>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex items-center">
              <div>
                <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  About Me
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  I am a passionate AI Engineer with a mission to build intelligent systems that solve real-world problems. My journey into the world of artificial intelligence began with a fascination for how machines can learn and has evolved into a career dedicated to pushing the boundaries of what's possible.
                </p>
                <p className="mt-4 text-lg text-muted-foreground">
                  From developing complex agentic systems to fine-tuning large language models, I thrive on tackling challenging projects and turning innovative ideas into reality. I believe in a collaborative and first-principles approach to engineering, ensuring that every solution is not only technologically advanced but also robust and scalable.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {stats.map((stat, i) => (
                    <div key={i} className="flex items-center gap-4 rounded-lg bg-background p-4 text-center">
                        <stat.icon className="h-8 w-8 text-primary" />
                        <div>
                            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                            <p className="text-sm text-muted-foreground">{stat.label}</p>
                        </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative h-96 w-80 overflow-hidden rounded-lg shadow-2xl shadow-primary/20 transition-all duration-500 hover:scale-105">
                <Image
                  src={aboutImage?.imageUrl || ''}
                  alt="A professional headshot of Naveen"
                  fill
                  className="object-cover"
                  data-ai-hint={aboutImage?.imageHint}
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10"></div>
              </div>
            </div>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}
