import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SiteHeader } from '@/components/site-header';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { services } from '@/lib/data';
import { CheckCircle2 } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-1">
        <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-primary/30 z-10" />
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover animate-subtle-pulse"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="relative z-20 container px-4 md:px-6 space-y-4 text-primary-foreground">
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl drop-shadow-md text-white">
              Lash by Rare
            </h1>
            <p className="max-w-[700px] mx-auto text-lg md:text-xl drop-shadow-sm text-white/90">
              Experience the art of elegance. Bespoke lash services tailored just for you.
            </p>
            <div className="space-x-4">
              <Button asChild size="lg" className="bg-white text-primary-foreground hover:bg-white/90">
                <Link href="/book">Book an Appointment</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white hover:text-primary-foreground">
                <Link href="/services">View Services</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Our Signature Services</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From classic elegance to dramatic volume, find your perfect lash look with our expert technicians.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-12">
              {services.slice(0, 3).map((service) => {
                const serviceImage = PlaceHolderImages.find(p => p.id === service.imageId);
                return (
                  <Card key={service.id} className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                    <CardHeader>
                      {serviceImage && (
                         <Image
                            src={serviceImage.imageUrl}
                            alt={serviceImage.description}
                            width={600}
                            height={400}
                            className="rounded-t-lg object-cover aspect-[3/2]"
                            data-ai-hint={serviceImage.imageHint}
                        />
                      )}
                      <CardTitle className="pt-4">{service.name}</CardTitle>
                      <CardDescription>{service.duration} min | ${service.price}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            <div className="flex justify-center">
              <Button asChild variant="link" className="text-lg">
                <Link href="/services">Explore All Services &rarr;</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="loyalty" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6 md:grid-cols-2 md:text-left md:gap-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">Join Our Loyalty Program</h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                We cherish our clients. Earn points with every visit and referral, and unlock exclusive rewards and discounts.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary-foreground" /> Earn points for every dollar spent.</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary-foreground" /> Get bonus points for referring friends.</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary-foreground" /> Redeem points for discounts on services.</li>
              </ul>
              <Button asChild size="lg">
                <Link href="/signup">Sign Up & Start Earning</Link>
              </Button>
            </div>
            <div className="flex justify-center">
              <Card className="w-full max-w-sm p-8 bg-card shadow-2xl">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Your Loyalty Card</p>
                  <h3 className="text-2xl font-bold font-headline mt-2">Lash by Rare</h3>
                  <div className="my-6">
                    <p className="text-5xl font-bold">💎</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Scan in-store to collect points & rewards!</p>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Lash by Rare. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
