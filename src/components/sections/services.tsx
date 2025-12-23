import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { services } from '@/lib/data';
import { Container } from '../container';
import { MotionWrapper } from '../motion-wrapper';

export function Services() {
  return (
    <section id="services" className="bg-background">
      <Container>
        <MotionWrapper>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What I Offer
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Leveraging cutting-edge AI to build intelligent and automated
              solutions.
            </p>
          </div>
        </MotionWrapper>
        <div className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <MotionWrapper key={service.title} delay={i * 0.1}>
              <Card
                className="transform transition-all duration-500 ease-in-out hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/40 h-full flex flex-col"
              >
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="rounded-lg bg-primary/10 p-3 ring-1 ring-primary/40">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-xl">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </MotionWrapper>
          ))}
        </div>
      </Container>
    </section>
  );
}
