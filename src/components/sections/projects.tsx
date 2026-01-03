'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { projects, socialLinks } from '@/lib/data';
import { Container } from '../container';
import { Button } from '../ui/button';
import { ExternalLink, Github, BookText } from 'lucide-react';
import { MotionWrapper } from '../motion-wrapper';

export function Projects() {
  const githubLink = socialLinks.find((link) => link.label === 'GitHub');
  return (
    <section id="projects" className="bg-secondary">
      <Container>
        <MotionWrapper>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              A glimpse into the practical applications of my AI engineering
              skills.
            </p>
          </div>
        </MotionWrapper>
        <div className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <MotionWrapper key={project.title} delay={i * 0.1}>
              <Card className="overflow-hidden transition-all duration-500 ease-in-out hover:shadow-2xl hover:shadow-accent/30 hover:-translate-y-3 h-full flex flex-col">
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover"
                    data-ai-hint={project.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                </div>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">
                    {project.title}
                  </CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <Button asChild variant="outline">
                    <Link href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Project
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href={project.documentationUrl} target="_blank" rel="noopener noreferrer">
                      <BookText className="mr-2 h-4 w-4" />
                      View Documentation
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </MotionWrapper>
          ))}
        </div>
        <MotionWrapper>
          <div className="mt-16 flex justify-center">
            <Button asChild variant="ghost" size="lg">
              <a href={githubLink?.href} target="_blank" rel="noopener noreferrer">
                And more
                <Github />
              </a>
            </Button>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}
