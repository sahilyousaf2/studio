import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, ChefHat, Leaf, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'home-hero');

  const features = [
    {
      icon: <Leaf className="w-10 h-10 text-primary" />,
      title: 'Fresh Food',
      description: 'Our dishes are prepared with the freshest, locally-sourced ingredients for an unforgettable taste.',
    },
    {
      icon: <ChefHat className="w-10 h-10 text-primary" />,
      title: 'Expert Chefs',
      description: 'Our culinary team consists of experienced chefs passionate about creating exquisite flavors.',
    },
    {
      icon: <Zap className="w-10 h-10 text-primary" />,
      title: 'Fast Service',
      description: 'Enjoy a seamless dining experience with our prompt and attentive service.',
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative h-[calc(100vh-5rem)] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight drop-shadow-lg">
            A Symphony of Flavors
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-neutral-200 drop-shadow-md">
            Discover a world where culinary artistry meets the finest ingredients. Welcome to Gastronome.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg py-6 px-8 rounded-full transition-transform hover:scale-105">
              <Link href="/menu">View Menu</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-accent text-accent hover:bg-accent hover:text-accent-foreground font-bold text-lg py-6 px-8 rounded-full transition-transform hover:scale-105">
              <Link href="/contact">Order Now</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl md:text-5xl font-bold">Why Choose Us</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              We are dedicated to providing an exceptional dining experience from start to finish.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="text-center flex flex-col items-center p-6 bg-card rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <div className="mb-4 bg-primary/10 p-4 rounded-full">
                  {feature.icon}
                </div>
                <h3 className="font-headline text-2xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-secondary/50">
        <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold">Explore Our Menu</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              From sizzling burgers to artisanal pizzas, every dish is a masterpiece.
            </p>
            <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg py-6 px-10 rounded-full transition-transform hover:scale-105 group">
              <Link href="/menu">
                See All Dishes <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
