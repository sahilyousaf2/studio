import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import Logo from './logo';

const navLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/menu', label: 'Menu' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

const socialLinks = [
  { icon: <Facebook className="h-6 w-6" />, href: '#' },
  { icon: <Instagram className="h-6 w-6" />, href: '#' },
  { icon: <Twitter className="h-6 w-6" />, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground">
              A culinary journey where tradition meets innovation.
            </p>
          </div>
          
          <div>
            <h3 className="font-headline text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm hover:text-primary transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-headline text-lg font-semibold">Contact Us</h3>
            <address className="mt-4 space-y-2 text-sm not-italic text-muted-foreground">
              <p>123 Gourmet Lane, Foodie City, 12345</p>
              <p>
                <a href="tel:+1234567890" className="hover:text-primary transition-colors">(123) 456-7890</a>
              </p>
              <p>
                <a href="mailto:info@gastronome.com" className="hover:text-primary transition-colors">info@gastronome.com</a>
              </p>
            </address>
          </div>

          <div>
            <h3 className="font-headline text-lg font-semibold">Follow Us</h3>
            <div className="mt-4 flex space-x-4">
              {socialLinks.map(({ icon, href }, index) => (
                <Link key={index} href={href} className="text-muted-foreground hover:text-primary transition-colors">
                  {icon}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Gastronome. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
