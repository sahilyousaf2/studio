import Image from 'next/image';
import type { Metadata } from 'next';
import { menuItems, menuCategories } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { MenuItemCategory } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Our Menu',
};

function MenuItemCard({ item }: { item: (typeof menuItems)[0] }) {
  const image = PlaceHolderImages.find(p => p.id === item.imageId);
  return (
    <Card className="overflow-hidden flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="p-0 relative">
        {image && (
          <Image
            src={image.imageUrl}
            alt={item.name}
            width={400}
            height={300}
            className="w-full h-48 object-cover"
            data-ai-hint={image.imageHint}
          />
        )}
      </CardHeader>
      <CardContent className="p-6 flex-grow flex flex-col">
        <div className="flex-grow">
          <CardTitle className="font-headline text-xl mb-2">{item.name}</CardTitle>
          <CardDescription>{item.description}</CardDescription>
        </div>
        <div className="flex justify-between items-center mt-4">
          <Badge variant="secondary" className="text-lg font-bold font-body">
            ${item.price.toFixed(2)}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}

export default function MenuPage() {
  return (
    <div className="bg-background">
      <header className="py-20 md:py-32 bg-secondary/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-5xl md:text-6xl font-bold">Our Menu</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A curated selection of dishes made with passion and the finest ingredients.
          </p>
        </div>
      </header>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <Tabs defaultValue={menuCategories[0].id} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto mb-12">
              {menuCategories.map(category => (
                <TabsTrigger key={category.id} value={category.id} className="py-2.5 text-md">
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {menuCategories.map(category => (
              <TabsContent key={category.id} value={category.id}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {menuItems
                    .filter(item => item.category === category.name as MenuItemCategory)
                    .map(item => (
                      <MenuItemCard key={item.id} item={item} />
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </div>
  );
}
