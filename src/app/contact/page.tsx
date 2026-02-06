import Image from 'next/image';
import type { Metadata } from 'next';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ContactForm from '@/components/contact-form';
import { Mail, Phone, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us',
};

export default function ContactPage() {
  const mapImage = PlaceHolderImages.find(p => p.id === 'contact-map');

  return (
    <div className="bg-background">
      <header className="py-20 md:py-32 bg-secondary/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-5xl md:text-6xl font-bold">Get In Touch</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We'd love to hear from you. Whether it's a reservation, feedback, or a special request, we're here to help.
          </p>
        </div>
      </header>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="bg-card p-8 rounded-lg shadow-lg">
              <h2 className="font-headline text-3xl font-bold mb-6">Contact Us</h2>
              <ContactForm />
            </div>
            
            <div className="space-y-8">
              <div>
                <h3 className="font-headline text-2xl font-bold mb-4">Our Location</h3>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 mt-1 text-primary shrink-0"/>
                    <p>123 Gourmet Lane, Foodie City, FC 12345</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary shrink-0"/>
                    <a href="tel:+1234567890" className="hover:text-primary">(123) 456-7890</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary shrink-0"/>
                    <a href="mailto:info@gastronome.com" className="hover:text-primary">info@gastronome.com</a>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-headline text-2xl font-bold mb-4">Opening Hours</h3>
                <div className="space-y-1 text-muted-foreground">
                  <p><span className="font-semibold text-foreground">Monday - Friday:</span> 11:00 AM - 10:00 PM</p>
                  <p><span className="font-semibold text-foreground">Saturday:</span> 10:00 AM - 11:00 PM</p>
                  <p><span className="font-semibold text-foreground">Sunday:</span> 10:00 AM - 9:00 PM</p>
                </div>
              </div>

              {mapImage && (
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src={mapImage.imageUrl}
                    alt={mapImage.description}
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                    data-ai-hint={mapImage.imageHint}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
