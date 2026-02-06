'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { GalleryImage as GalleryImageType } from '@/lib/types';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

type GalleryGridProps = {
  images: GalleryImageType[];
};

export default function GalleryGrid({ images }: GalleryGridProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImageType | null>(null);

  const openImage = (image: GalleryImageType) => {
    setSelectedImage(image);
  };

  const closeImage = () => {
    setSelectedImage(null);
  };
  
  const getImageData = (imageId: string) => PlaceHolderImages.find(p => p.id === imageId);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map(image => {
          const imageData = getImageData(image.imageId);
          if (!imageData) return null;
          
          return (
            <div
              key={image.id}
              className="group relative cursor-pointer overflow-hidden rounded-lg shadow-lg"
              onClick={() => openImage(image)}
            >
              <Image
                src={imageData.imageUrl}
                alt={image.description}
                width={600}
                height={400}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                data-ai-hint={imageData.imageHint}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-white text-center p-4 font-headline text-lg">{image.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <Dialog open={!!selectedImage} onOpenChange={(isOpen) => !isOpen && closeImage()}>
        <DialogContent className="max-w-4xl p-0 border-0">
          {selectedImage && (() => {
            const imageData = getImageData(selectedImage.imageId);
            if (!imageData) return null;
            return (
              <>
                <DialogHeader className="sr-only">
                  <DialogTitle>{selectedImage.description}</DialogTitle>
                  <DialogDescription>A larger view of the gallery image.</DialogDescription>
                </DialogHeader>
                <Image
                  src={imageData.imageUrl}
                  alt={selectedImage.description}
                  width={1200}
                  height={800}
                  className="w-full h-auto rounded-lg"
                  data-ai-hint={imageData.imageHint}
                />
              </>
            );
          })()}
        </DialogContent>
      </Dialog>
    </>
  );
}
