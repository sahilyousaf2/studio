import Image from 'next/image';
import type { Metadata } from 'next';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { UtensilsCrossed, Heart, Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
};

export default function AboutPage() {
  const chefImage = PlaceHolderImages.find(p => p.id === 'about-chef');
  const kitchenImage = PlaceHolderImages.find(p => p.id === 'about-kitchen');
  const ambianceImage = PlaceHolderImages.find(p => p.id === 'about-ambiance');
  
  const values = [
    {
      icon: <UtensilsCrossed className="h-8 w-8 text-primary"/>,
      title: 'Our Philosophy',
      description: "We believe in the power of food to bring people together. Our culinary philosophy is rooted in using the freshest ingredients to create dishes that are both innovative and comforting, telling a story on every plate."
    },
    {
      icon: <Heart className="h-8 w-8 text-primary"/>,
      title: 'Passion for Food',
      description: "Gastronome was born from a deep-seated passion for gastronomy. Our team is dedicated to the art of cooking, constantly exploring new flavors and techniques to delight our guests."
    },
    {
      icon: <Star className="h-8 w-8 text-primary"/>,
      title: 'Commitment to Quality',
      description: "From sourcing local produce to selecting the finest cuts of meat, quality is at the heart of everything we do. We are committed to excellence in both our food and our service."
    }
  ]

  return (
    <div className="bg-background">
      <header className="py-20 md:py-32 bg-secondary/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-5xl md:text-6xl font-bold">Our Story</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Crafting culinary excellence since 2010.
          </p>
        </div>
      </header>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">From a Humble Beginning</h2>
              <p className="text-muted-foreground mb-4">
                Gastronome started as a small family-owned eatery with a big dream: to serve exceptional food that warms the soul. Our founder, Chef Antoine, brought his family recipes from the old country, infusing them with a modern twist.
              </p>
              <p className="text-muted-foreground">
                Over the years, our humble kitchen has grown, but our core values remain unchanged. We are still a place where friends and family can gather to share a meal, create memories, and experience the joy of good food.
              </p>
            </div>
            {chefImage && (
              <div className="order-1 md:order-2 rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={chefImage.imageUrl}
                  alt={chefImage.description}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                  data-ai-hint={chefImage.imageHint}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold">Our Values</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide our kitchen and our service.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-card p-8 rounded-lg shadow-lg text-center">
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="font-headline text-2xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {kitchenImage && (
               <div className="rounded-lg overflow-hidden shadow-2xl">
                 <Image
                    src={kitchenImage.imageUrl}
                    alt={kitchenImage.description}
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                    data-ai-hint={kitchenImage.imageHint}
                  />
               </div>
            )}
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">The Heart of Our Home</h2>
              <p className="text-muted-foreground mb-4">
                Our kitchen is where the magic happens. It's a bustling space filled with energy, passion, and the tantalizing aromas of fresh ingredients being transformed into culinary masterpieces.
              </p>
              <p className="text-muted-foreground">
                We invite you to take a glimpse into our world and see the care and dedication that goes into every dish we serve.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
