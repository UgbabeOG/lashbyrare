import Image from "next/image";
import { services } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-1">
        <section id="services" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h1 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Our Services</h1>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Discover our range of bespoke lash treatments, designed to enhance your natural beauty.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-6xl items-start gap-6 sm:grid-cols-2 md:grid-cols-3 lg:gap-12">
              {services.map((service) => {
                const serviceImage = PlaceHolderImages.find(p => p.id === service.imageId);
                return (
                  <Card key={service.id} className="flex flex-col overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                    <CardHeader className="p-0">
                      {serviceImage && (
                        <Image
                          src={serviceImage.imageUrl}
                          alt={serviceImage.description}
                          width={600}
                          height={400}
                          className="w-full object-cover aspect-[3/2]"
                          data-ai-hint={serviceImage.imageHint}
                        />
                      )}
                    </CardHeader>
                    <div className="p-6 flex flex-col flex-grow">
                      <CardTitle>{service.name}</CardTitle>
                      <CardDescription className="mt-1">{service.duration} min | ${service.price}</CardDescription>
                      <CardContent className="p-0 mt-4 flex-grow">
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      </CardContent>
                      <Button asChild className="mt-4 w-full">
                        <Link href="/book">Book Now</Link>
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
