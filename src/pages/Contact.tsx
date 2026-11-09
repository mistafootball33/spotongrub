import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";
import { Preloader } from "@/components/Preloader";
import { SEOHead } from "@/components/SEOHead";
const Contact = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <SEOHead
        title="Contact Us | Spot On Grub"
        description="Get in touch with Spot On Grub for your next event in Tallahassee, FL. We're here to make your event Spot On."
        canonical="https://YOURDOMAIN.com/contact"
      />
      <div className="bg-noise" />
      <Preloader />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#1a1a1a]/95 backdrop-blur-md border-b border-white/10 text-white">
        <div className="container mx-auto px-4 h-24 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <a href="/">
              <img
                src="https://assets.cdn.filesafe.space/Nr3DCV6eQ1aDpAfy2BXv/media/6a3bf299434307ecf75881ed.png"
                alt="Luxe Catering Logo"
                className="h-16 w-auto object-contain mix-blend-screen"
              />
            </a>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-medium">
            <a
              href="/"
              className="hover:text-primary transition-colors inline-block p-2"
            >
              Home
            </a>
            <a
              href="/our-story"
              className="hover:text-primary transition-colors inline-block p-2"
            >
              Our Story
            </a>
            <a
              href="/menus"
              className="hover:text-primary transition-colors inline-block p-2"
            >
              Spot On Menus
            </a>
            <a
              href="/services"
              className="hover:text-primary transition-colors inline-block p-2"
            >
              Services
            </a>
            <a
              href="/contact"
              className="text-primary transition-colors inline-block p-2"
            >
              Contact
            </a>
          </div>
          <div className="hidden md:block">
            <Button
              asChild
              className="font-serif text-lg tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8"
            >
              <a
                href="https://forms.gle/AiGoyA3QxQCAnHXc7"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book With Us
              </a>
            </Button>
          </div>
          <button
            className="md:hidden text-white hover:text-primary transition-colors p-2"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open mobile menu"
          >
            <Menu size={32} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-8 right-4 text-foreground hover:text-primary transition-colors p-2"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close mobile menu"
            >
              <X size={40} />
            </button>
            <div className="flex flex-col items-center gap-8 text-3xl font-serif tracking-wide">
              <a
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-primary transition-colors"
              >
                Home
              </a>
              <a
                href="/our-story"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-primary transition-colors"
              >
                Our Story
              </a>
              <a
                href="/menus"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-primary transition-colors"
              >
                Spot On Menus
              </a>
              <a
                href="/services"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-primary transition-colors"
              >
                Services
              </a>
              <a
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-primary transition-colors"
              >
                Contact
              </a>
              <Button
                asChild
                className="mt-8 font-serif text-xl tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-12 py-6"
              >
                <a
                  href="https://forms.gle/AiGoyA3QxQCAnHXc7"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Book With Us
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Section */}
      <section className="pt-40 pb-24 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="font-cursive text-5xl md:text-7xl mb-6">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-xl font-light text-foreground/70 max-w-2xl mx-auto">
              Let's discuss how we can make your next event truly unforgettable.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Contact Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              <div className="space-y-8">
                <h2 className="font-serif text-3xl">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-primary mt-1" />
                    <div>
                      <h3 className="font-medium text-lg uppercase tracking-widest text-primary mb-1">
                        Location
                      </h3>
                      <p className="text-foreground/80 font-light">
                        Tallahassee, FL
                        <br />
                        Servicing the greater Leon County area
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="text-primary mt-1" />
                    <div>
                      <h3 className="font-medium text-lg uppercase tracking-widest text-primary mb-1">
                        Phone
                      </h3>
                      <p className="text-foreground/80 font-light">
                        850-273-8892
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="text-primary mt-1" />
                    <div>
                      <h3 className="font-medium text-lg uppercase tracking-widest text-primary mb-1">
                        Email
                      </h3>
                      <p className="text-foreground/80 font-light">
                        info@spotongrub.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full h-[300px] bg-card border border-border/50 p-2">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d219460.67139191763!2d-84.4443147514333!3d30.46706461962319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88ecf56ea15b88cb%3A0x243e8bb5827361ab!2sTallahassee%2C%20FL!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    filter: "grayscale(100%) invert(90%) contrast(1.2)",
                  }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-card/40 backdrop-blur-md p-8 md:p-10 border border-border/50"
            >
              <h2 className="font-serif text-3xl mb-8">Send us a Message</h2>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm uppercase tracking-widest text-foreground/80">
                      Name
                    </label>
                    <Input
                      className="rounded-none border-b border-t-0 border-x-0 border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm uppercase tracking-widest text-foreground/80">
                      Email
                    </label>
                    <Input
                      type="email"
                      className="rounded-none border-b border-t-0 border-x-0 border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0"
                      placeholder="Your email address"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm uppercase tracking-widest text-foreground/80">
                    Phone (Optional)
                  </label>
                  <Input
                    type="tel"
                    className="rounded-none border-b border-t-0 border-x-0 border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0"
                    placeholder="Your phone number"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm uppercase tracking-widest text-foreground/80">
                    Message
                  </label>
                  <Textarea
                    className="rounded-none border-b border-t-0 border-x-0 border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0 min-h-[150px] resize-none"
                    placeholder="How can we help you?"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full font-serif text-xl tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 rounded-none py-8 mt-8"
                >
                  Submit
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border/50 py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <img
            src="https://assets.cdn.filesafe.space/Nr3DCV6eQ1aDpAfy2BXv/media/6a3bf299434307ecf75881ed.png"
            alt="Luxe Catering Logo"
            className="h-12 w-auto object-contain mix-blend-screen opacity-50"
          />
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-foreground/50 hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="#"
              className="text-foreground/50 hover:text-primary transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a
              href="#"
              className="text-foreground/50 hover:text-primary transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </a>
          </div>
          <div className="text-sm text-foreground/50 font-light">
            &copy; {new Date().getFullYear()} Spot On Grub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
