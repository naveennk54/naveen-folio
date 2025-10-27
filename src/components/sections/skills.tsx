import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { skills } from '@/lib/data';
import { Container } from '../container';
import { MotionWrapper } from '../motion-wrapper';

export function Skills() {
  return (
    <section id="skills" className="bg-background">
      <Container>
        <MotionWrapper>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Technology Stack
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              My toolkit for building intelligent systems and robust
              applications.
            </p>
          </div>
        </MotionWrapper>
        <MotionWrapper>
          <div className="mx-auto mt-16 max-w-4xl">
            <TooltipProvider>
              <div className="flex flex-wrap justify-center gap-4">
                {skills.map((skill) => (
                  <Tooltip key={skill.name}>
                    <TooltipTrigger asChild>
                      <Badge className="cursor-default transform transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-lg hover:shadow-accent/20 text-lg p-3 bg-card border-primary/20 border-2 shadow-sm hover:bg-primary/10 hover:text-primary">
                        <skill.icon className="mr-2 h-5 w-5" />
                        {skill.name}
                      </Badge>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{skill.description}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </TooltipProvider>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}
