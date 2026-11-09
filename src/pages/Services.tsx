import { SEOHead } from "@/components/SEOHead";
import { Menu, X, Instagram, Facebook, Twitter } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const Services = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const services = [
    {
      title: "Private Celebrations",
      description:
        "Birthdays, Baby showers, graduation parties, banquets, parties hosted in private homes, etc.",
      image:
        "https://vibe.filesafe.space/1782311780130260539/assets/a7adfdde-54c4-49b4-b5f2-3bd29a65c089.png",
    },
    {
      title: "Corporate Events",
      description:
        "Office meetings, parties, seminars, and off-site gatherings.",
      image:
        "https://vibe.filesafe.space/1782311780130260539/assets/491990c0-404d-4a04-ab2d-741f0ed61279.png",
    },
    {
      title: "Family Reunions",
      description: "Cook-outs, evening banquets, and celebrating heritage.",
      image:
        "https://vibe.filesafe.space/1782311780130260539/assets/95b2999e-3358-447b-bd76-99a2d2597b38.png",
    },
    {
      title: "Church Events",
      description:
        "Pastor and Church Anniversary, Funeral Repast, and community gatherings.",
      image:
        "https://vibe.filesafe.space/1782311780130260539/assets/04fce841-5c1d-432d-bae9-dccb74eb4a37.png",
    },
    {
      title: "Sporting Events",
      description: "College/NFL gameday, grade school/College Pre-game meals.",
      image:
        "https://vibe.filesafe.space/1782311780130260539/assets/1127cb94-9d35-4859-bc95-38a4dacc4e10.png",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans relative overflow-x-hidden">
      <SEOHead
        title="Our Services | Spot On Grub"
        description="Discover our premium catering services for weddings, corporate events, family reunions, and church events."
        canonical="https://YOURDOMAIN.com/services"
        ogImage="https://vibe.filesafe.space/1782311780130260539/assets/1ffa9280-504f-41a8-bdbd-5779e0193d36.png"
      />
      <div className="bg-noise" />

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#1a1a1a]/95 backdrop-blur-md border-b border-white/10 text-white">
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
              className="text-primary transition-colors inline-block p-2"
            >
              Services
            </a>
            <a
              href="/contact"
              className="hover:text-primary transition-colors inline-block p-2"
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
                className="text-primary transition-colors"
              >
                Services
              </a>
              <a
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-primary transition-colors"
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

      {/* Main Content */}
      <main className="pt-32 pb-24">
        <section className="py-24 bg-card overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="font-cursive text-5xl md:text-7xl mb-6">
                Our <span className="text-primary">Services</span>
              </h1>
              <div className="w-12 h-[1px] bg-primary mx-auto mb-6"></div>
              <p className="text-xl font-light text-foreground/70 max-w-2xl mx-auto">
                Tailored catering experiences for every occasion.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="group relative bg-background border border-border/50 overflow-hidden"
                >
                  <div className="aspect-[16/9] overflow-hidden relative bg-muted/20">
                    <img
                      src={service.image}
                      alt={service.title}
                      className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${service.image.includes("6a3bf09d0cd3954cb2121080.png") ? "object-contain p-12 opacity-40" : "object-cover"}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80"></div>
                  </div>
                  <div className="p-8 relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                    <div className="flex justify-between items-end mb-4">
                      <h3 className="font-serif text-3xl text-foreground">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-foreground/70 font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-16 text-center"
            >
              <Button
                asChild
                className="font-serif text-xl tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-12 py-6"
              >
                <a href="mailto:info@spotongrub.com?subject=Question%20for%20Spot%20On%20Grub">
                  Ask a Question
                </a>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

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

export default Services;
