import Link from 'next/link';
import Image from 'next/image';
import { Github, Linkedin } from 'lucide-react';
import { Container } from '../container';
import { socialLinks } from '@/lib/data';
import { Button } from '../ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Footer() {
  const logo = PlaceHolderImages.find((img) => img.id === 'logo');
  return (
    <footer className="bg-secondary">
      <Container>
        <div className="py-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2 text-muted-foreground">
              {logo && (
                <Image
                  src={logo.imageUrl}
                  alt="Naveen's Folio Logo"
                  width={32}
                  height={32}
                  className="h-8 w-8"
                />
              )}
              <p className="text-sm font-bold font-headline">Naveen's Folio</p>
            </div>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <Button key={social.label} variant="ghost" size="icon" asChild>
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.label === 'GitHub' && <Github className="h-5 w-5" />}
                    {social.label === 'LinkedIn' && <Linkedin className="h-5 w-5" />}
                    <span className="sr-only">{social.label}</span>
                  </a>
                </Button>
              ))}
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>
              &copy; {new Date().getFullYear()} Naveen's Folio. All rights
              reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
