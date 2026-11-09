import { SEOHead } from "@/components/SEOHead";
import { Menu, X, Instagram, Facebook, Twitter } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const Menus = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuSections = [
    {
      title: "BBQ",
      tagline: "Tender, Tangy, & Tasty grilled meats and southern fixins",
      packages: [
        {
          name: "The Spot On Classic BBQ Package",
          price: "Cost: $16.99 - $19.99 per person (15 guest minimum)",
          includes:
            "1 meat, 2 sides, rolls/buns, BBQ sauce, and disposable dinnerware",
          delivery:
            "Food Only - Food is delivered in covered foil pans. The customer is responsible for setup and serving.",
          beverage: "Not included",
        },
        {
          name: "The Spot On Master BBQ Pit Package",
          price: "Cost: $22.99 - $28.99 per person (15 guest minimum)",
          includes:
            "2 meats, 3 sides, rolls/buns, BBQ sauce, 1 beverage (tea or lemonade), and disposable dinnerware",
          delivery:
            "Food + Buffet Setup - Food is delivered with a disposable buffet setup, including aluminum pans and lids, wire racks, and heating canisters.",
        },
        {
          name: "The Spot On Premium BBQ Package",
          price: "Cost: $31.99 - $41.99 per person (15 guest minimum)",
          includes:
            "3 meats, 4 sides, dessert, rolls/buns, BBQ sauce, tea and lemonade, and disposable dinnerware",
          delivery:
            "Formal Buffet Setup - A formal buffet setup with non-disposable serving items and signage identifying each menu item.",
        },
      ],
      servingStaff: true,
      disclaimer: "Cost of packages may vary based on market price.",
      note: "Other BBQ package options available.",
    },
    {
      title: "Morning Grub",
      tagline: "Spot on that sets the tone",
      packages: [
        {
          name: "The Morning Meeting Package",
          price: "Starting at: $12.99 per person",
          includes:
            "Scrambled eggs, choice of bacon or sausage, breakfast potatoes or grits, biscuits, coffee and disposable serving ware.",
          delivery:
            "Food Only - Food is delivered in covered foil pans. The customer is responsible for setup and serving.",
        },
        {
          name: "The Executive Breakfast Package",
          price: "Starting at: $17.99 per person",
          includes:
            "Scrambled eggs, bacon and sausage, breakfast potatoes, grits, biscuits, fresh fruit, coffee, orange juice and disposable serving ware.",
          delivery:
            "Food + Buffet Setup - Food is delivered with a disposable buffet setup, including aluminum pans and lids, wire racks, and heating canisters.",
        },
        {
          name: "The Spot On Brunch Package",
          price: "Starting at: $22.99 per person",
          includes:
            "Scrambled eggs, bacon and sausage, breakfast potatoes, grits, chicken and waffles, biscuits, assorted pastries, fresh fruit, coffee, orange juice and disposable serving ware.",
          delivery:
            "Formal Buffet Setup - A formal buffet setup with non-disposable serving items and signage identifying each menu item.",
        },
      ],
      servingStaff: true,
      disclaimer: "Cost of packages may vary based on market price.",
      note: "Other breakfast package options available.",
    },
    {
      title: "Grub by Request",
      tagline: "Your Event, Your Menu — Always Spot On",
      custom: true,
      customTitle: "Custom Catering, À La Carte & Seasonal Grub",
      customBody: [
        "Whether you're planning a special event, ordering your favorite dish, or preparing for the holidays, Spot On Grub offers flexible menu options to fit your needs.",
        "Custom Catering — Planning a corporate lunch, family gathering, celebration, or special event? Work with our Chef to create a personalized menu featuring your preferred entrées, sides, and serving options.",
        "À La Carte Orders — Looking for a favorite dish without a full catering package? Request individual menu items, including entrées, sides, and other available selections. Let us know your desired quantities or serving sizes.",
        "Seasonal Grub — Make your holidays and special occasions delicious with seasonal favorites! From Thanksgiving turkeys and Christmas hams to holiday sides and specialty dishes, ask about our seasonal offerings and availability.",
        "How to Request Your Grub — Submit a catering request with your desired menu items, quantities, and preferred pickup or delivery option. Enter your event date or the date you would like your order ready.",
        "A member of the Spot On Grub team will contact you to review your request, confirm availability, and discuss pricing and fulfillment details.",
      ],
      customPerfectFor:
        "Pricing varies based on menu selections, quantities, and service needs. Seasonal offerings are subject to availability.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans relative overflow-x-hidden">
      <SEOHead
        title="Spot On Menus | Spot On Grub"
        description="Explore our Spot On Menus featuring BBQ, Morning Grub, and Mid-day & Evening Grub. Catering packages available."
        canonical="https://YOURDOMAIN.com/menus"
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
              className="hover:text-primary transition-colors inline-block p-2"
            >
              Our Story
            </a>
            <a
              href="/menus"
              className="text-primary transition-colors inline-block p-2"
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
                className="hover:text-primary transition-colors"
              >
                Our Story
              </a>
              <a
                href="/menus"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-primary transition-colors"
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
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="font-cursive text-5xl md:text-7xl mb-6">
                Spot On <span className="text-primary">Menus</span>
              </h1>
              <div className="w-12 h-[1px] bg-primary mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
              {menuSections.map((menu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="border border-border p-8 hover:border-primary/50 transition-colors duration-500 bg-card flex flex-col group relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                  <div className="w-12 h-[1px] bg-primary mb-8 mt-4 group-hover:w-24 transition-all duration-500"></div>
                  <h3 className="font-serif text-3xl mb-2 text-foreground">
                    {menu.title}
                  </h3>
                  <p className="text-foreground/70 font-medium leading-relaxed mb-6 italic">
                    {menu.tagline}
                  </p>

                  <div className="space-y-5 flex-grow">
                    {menu.packages && menu.packages.length > 0 ? (
                      menu.packages.map((pkg, i) => (
                        <div key={i} className="border-t border-border/50 pt-4">
                          <p className="font-serif text-lg text-primary mb-1">
                            {pkg.name}
                          </p>
                          <p className="text-sm font-medium text-foreground mb-2">
                            {pkg.price}
                          </p>
                          <p className="text-sm text-foreground/70 font-light leading-relaxed mb-3">
                            <span className="font-medium text-foreground/80">
                              Includes:{" "}
                            </span>
                            {pkg.includes}
                          </p>
                          {pkg.delivery && (
                            <p className="text-sm text-foreground/70 font-light leading-relaxed mb-2">
                              <span className="font-medium text-foreground/80">
                                Delivery:{" "}
                              </span>
                              {pkg.delivery}
                            </p>
                          )}
                          {pkg.beverage && (
                            <p className="text-sm text-foreground/70 font-light leading-relaxed">
                              <span className="font-medium text-foreground/80">
                                Beverage:{" "}
                              </span>
                              {pkg.beverage}
                            </p>
                          )}
                        </div>
                      ))
                    ) : menu.custom ? (
                      <div className="border-t border-border/50 pt-4 space-y-4">
                        {menu.customTitle && (
                          <p className="font-serif text-lg text-primary">
                            {menu.customTitle}
                          </p>
                        )}
                        {menu.customBody?.map((para, i) => (
                          <p
                            key={i}
                            className="text-sm text-foreground/70 font-light leading-relaxed"
                          >
                            {para}
                          </p>
                        ))}
                        {menu.customPerfectFor && (
                          <p className="text-sm text-foreground/70 font-light leading-relaxed italic border-t border-border/50 pt-4">
                            {menu.customPerfectFor}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="border-t border-border/50 pt-4">
                        <p className="text-sm text-foreground/70 font-light leading-relaxed">
                          {menu.note}
                        </p>
                      </div>
                    )}
                  </div>

                  {menu.servingStaff && (
                    <p className="text-xs text-foreground/60 mt-4 italic">
                      Optional On-Site Serving Staff: Serving staff may be added
                      to any package for an additional fee.
                    </p>
                  )}

                  {menu.disclaimer && (
                    <p className="text-xs text-foreground/50 mt-4 pt-4 border-t border-border/50">
                      <span className="font-medium">Disclaimer:</span>{" "}
                      {menu.disclaimer}
                    </p>
                  )}
                  {menu.note && menu.packages && menu.packages.length > 0 && (
                    <p className="text-xs text-foreground/60 mt-2">
                      <span className="font-medium">Note:</span> {menu.note}{" "}
                      <a
                        href="mailto:info@spotongrub.com?subject=Question%20for%20Spot%20On%20Grub"
                        className="text-primary underline hover:text-primary/80"
                      >
                        Ask a question
                      </a>
                      .
                    </p>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-24 bg-card border border-border p-8 md:p-12 text-center max-w-4xl mx-auto"
            >
              <h3 className="font-serif text-3xl md:text-4xl mb-6">
                Have a Question?
              </h3>
              <p className="text-foreground/80 text-lg mb-8">
                Other package options are available. Contact us directly to
                discuss pricing and options tailored to your specific event
                needs.
              </p>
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

export default Menus;
