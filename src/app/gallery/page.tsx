import type { Metadata } from 'next';
import { galleryImages } from '@/lib/data';
import GalleryGrid from '@/components/gallery-grid';

export const metadata: Metadata = {
  title: 'Gallery',
};

export default function GalleryPage() {
  return (
    <div className="bg-background">
      <header className="py-20 md:py-32 bg-secondary/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-5xl md:text-6xl font-bold">Gallery</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A glimpse into the world of Gastronome.
          </p>
        </div>
      </header>
      
      <section className="py-20">
        <div className="container mx-auto px-4">
          <GalleryGrid images={galleryImages} />
        </div>
      </section>
    </div>
  );
}
