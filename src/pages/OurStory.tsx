import { SEOHead } from "@/components/SEOHead";
import { Menu, X, Instagram, Facebook, Twitter } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const OurStory = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans relative overflow-x-hidden">
      <SEOHead
        title="Our Story | Spot On Grub"
        description="The history and passion behind Spot On Grub Catering. A real eating experience in Tallahassee, FL."
        canonical="https://YOURDOMAIN.com/our-story"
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
                alt="Spot On Grub Logo"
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
              className="text-primary transition-colors inline-block p-2"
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
                className="text-primary transition-colors"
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
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-16">
              <h1 className="font-cursive text-5xl md:text-7xl mb-6">
                Our <span className="text-primary">Story</span>
              </h1>
              <div className="w-12 h-[1px] bg-primary mx-auto mb-6"></div>
              <p className="text-xl font-light text-foreground/70">
                Spot On Grub Catering
              </p>
            </div>

            <div className="prose prose-lg prose-neutral dark:prose-invert max-w-none font-light leading-relaxed text-foreground/80 space-y-6">
              <p>
                We have always believed great food has the power to bring people
                together. The passion for creating flavorful, satisfying meals
                is something that became a reality in 1994.
              </p>
              <p>
                It started with working for my uncle who had moved from Miami,
                Florida to start a roadside business by the name of Chef Jeff's
                BBQ, in Tallahassee, Fl. My uncle showed me everything I needed
                to know about how to run his business. A few years after
                opening, he became ill and was unable to continue operating the
                business. I was able to step in and help keep everything going,
                but ultimately it had to be closed.
              </p>
              <p>
                After a little soul searching, prayer and support of my family,
                we decided to give it another go. In 1998, we opened Mr. T's
                BBQ. Over the years we have had 2 locations that offered BBQ,
                operated a food truck and provided numerous caterings to
                Tallahassee and surrounding counties.
              </p>
              <p>
                During this time, our catering menu offerings began to grow, and
                we soon began providing breakfast and lunch items other than BBQ
                for casual and formal office parties, family events, business
                celebrations and private events.
              </p>
              <p>
                As we all know, life happens! We put a pause on the food service
                industry, and tried other business ventures, but the passion was
                not there. We decided to give entrepreneurship another go. We
                decided on Spot on Grub!! This name sums up what I know and what
                I have been told by many. There is nothing like hearing: "Man
                that hit the spot" or "that is spot on, T".
              </p>
              <p>
                Built on a love for food, Spot On Grub was created to give
                people a place where every bite feels familiar — like a meal
                made by someone who truly cares.
              </p>
              <p>
                From providing meals on the go, to serving hearty breakfasts
                and/or lunchtime favorites, to the best BBQ ever prepared for
                gatherings and celebrations, our goal has always been to provide
                each customer with good food, on time, every time and simply
                offer:
              </p>
              <p className="text-2xl font-serif text-center text-primary my-12">
                A Real Eating Experience
              </p>
              <p>
                We know food is more than just what's on the plate. It's the
                conversation around the table, the celebration with family, the
                office lunch that brings coworkers together, and the community
                events that create memories.
              </p>
              <p>
                Whether you're ordering catering for your team, or planning a
                special event, Spot On Grub is committed to delivering:
              </p>
              <ul className="list-none space-y-4 my-8 p-0">
                <li className="flex items-center gap-3">
                  <span className="text-primary">✔</span> Freshly prepared food
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary">✔</span> Bold, homemade flavors
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary">✔</span> Reliable catering
                  service
                </li>
              </ul>
              <p>
                We're proud to be a part of the community and look forward to
                serving you.
              </p>
              <p className="text-xl font-serif text-primary mt-8">
                Spot On Grub — A Real Eating Experience
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-border/50 py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <img
            src="https://assets.cdn.filesafe.space/Nr3DCV6eQ1aDpAfy2BXv/media/6a3bf299434307ecf75881ed.png"
            alt="Spot On Grub Logo"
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

export default OurStory;
