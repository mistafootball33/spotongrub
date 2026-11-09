import { Button } from "@/components/ui/button";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { useRef, useState, useEffect } from "react";

import { Preloader } from "@/components/Preloader";
import { SEOHead } from "@/components/SEOHead";
import { Menu, X, Instagram, Facebook, Twitter } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ParallaxElement = ({ el }: { el: any }) => {
  const { scrollY } = useScroll();
  const yTransform = useTransform(scrollY, [0, 10000], [0, 10000 * el.speed]);
  const rotateTransform = useTransform(
    scrollY,
    [0, 10000],
    [el.rotate, el.rotate + 720 * Math.abs(el.speed)],
  );

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: el.x,
        top: el.y,
        y: yTransform,
        rotate: rotateTransform,
        scale: el.scale,
        filter: `blur(${el.blur}px)`,
        opacity: el.opacity,
        willChange: "transform",
      }}
    >
      {el.type === "leaf" && (
        <svg
          width="40"
          height="100"
          viewBox="0 0 40 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 0C20 0 40 30 40 60C40 90 20 100 20 100C20 100 0 90 0 60C0 30 20 0 20 0Z"
            fill="#c9a84c"
            opacity="0.3"
          />
          <path
            d="M20 0L20 100"
            stroke="#f0d78c"
            strokeWidth="1"
            opacity="0.5"
          />
        </svg>
      )}
      {el.type === "spice" && (
        <div
          className="w-6 h-6 rounded-full bg-[#1a1a1a] border border-[#c9a84c]/50"
          style={{ boxShadow: "inset -2px -2px 4px rgba(201,168,76,0.2)" }}
        />
      )}
      {el.type === "ember" && (
        <div className="w-3 h-3 rounded-full bg-[#f0d78c] shadow-[0_0_15px_#c9a84c]" />
      )}
    </motion.div>
  );
};

const ForegroundParallax = () => {
  const elements = [
    {
      type: "leaf",
      x: "5%",
      y: "5%",
      speed: -1.2,
      scale: 2.5,
      blur: 12,
      rotate: 45,
      opacity: 0.6,
    },
    {
      type: "spice",
      x: "85%",
      y: "15%",
      speed: -1.5,
      scale: 2,
      blur: 10,
      rotate: 12,
      opacity: 0.7,
    },
    {
      type: "ember",
      x: "15%",
      y: "50%",
      speed: -1.4,
      scale: 1.5,
      blur: 8,
      rotate: 0,
      opacity: 0.8,
    },
    {
      type: "leaf",
      x: "85%",
      y: "75%",
      speed: -1.3,
      scale: 2.8,
      blur: 15,
      rotate: 15,
      opacity: 0.6,
    },
    {
      type: "spice",
      x: "10%",
      y: "85%",
      speed: -1.6,
      scale: 2.1,
      blur: 11,
      rotate: 85,
      opacity: 0.7,
    },
    {
      type: "ember",
      x: "75%",
      y: "30%",
      speed: -0.6,
      scale: 0.6,
      blur: 2,
      rotate: 0,
      opacity: 0.9,
    },
    {
      type: "leaf",
      x: "25%",
      y: "90%",
      speed: -0.3,
      scale: 1.4,
      blur: 6,
      rotate: -20,
      opacity: 0.7,
    },
    {
      type: "spice",
      x: "70%",
      y: "95%",
      speed: -0.5,
      scale: 0.8,
      blur: 3,
      rotate: 90,
      opacity: 0.8,
    },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden">
      {elements.map((el, i) => (
        <ParallaxElement key={i} el={el} />
      ))}
    </div>
  );
};

const Index = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const { scrollY } = useScroll();
  const heroBackgroundY = useTransform(scrollY, [0, 1000], ["0%", "20%"]);

  const editorialRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: editorialScroll } = useScroll({
    target: editorialRef,
    offset: ["start end", "end start"],
  });

  const image1Y = useTransform(editorialScroll, [0, 1], ["-10%", "10%"]);
  const image2Y = useTransform(editorialScroll, [0, 1], ["10%", "-10%"]);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans relative overflow-x-hidden">
      <SEOHead
        title="Smoke & Soul | Award-Winning Luxury BBQ Catering"
        description="Award-winning BBQ and comfort food catering for those who demand the extraordinary. Based in Tallahassee, FL."
        canonical="https://YOURDOMAIN.com/"
        ogImage="https://vibe.filesafe.space/1782311780130260539/assets/5aea9e80-5b69-4ea3-91d6-72b5b2296124.png"
      />
      <div className="bg-noise" />
      <ForegroundParallax />
      <Preloader />

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#1a1a1a]/95 backdrop-blur-md border-b border-white/10 text-white">
        <div className="container mx-auto px-4 h-24 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <a href="/">
              <img
                src="https://assets.cdn.filesafe.space/Nr3DCV6eQ1aDpAfy2BXv/media/6a3bf299434307ecf75881ed.png"
                alt="Spot On Grub Logo"
                className="h-20 w-auto object-contain"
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

      {/* Hero Section */}
      <section className="pt-24 min-h-screen flex items-center relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-[-10%] z-0"
          style={{ y: heroBackgroundY, willChange: "transform" }}
        >
          <img
            src="https://vibe.filesafe.space/1782311780130260539/assets/4c0bce87-7dc2-428b-abed-8fb8de7335da.png"
            alt="Modern luxury commercial kitchen"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gray-900/60"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent"></div>
        </motion.div>

        {/* Cinematic Smoke Effect */}
        <div
          className="absolute inset-0 z-10 pointer-events-none opacity-40 overflow-hidden"
          style={{ transform: "translateZ(0)" }}
        >
          <motion.div
            style={{ willChange: "transform" }}
            animate={{
              x: ["-10%", "5%", "-5%", "-10%"],
              y: ["-5%", "10%", "-10%", "-5%"],
              scale: [1, 1.2, 1.1, 1],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[20%] -left-[20%] w-[70%] h-[70%] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.15)_0%,_transparent_70%)] blur-[100px]"
          />
          <motion.div
            style={{ willChange: "transform" }}
            animate={{
              x: ["5%", "-10%", "10%", "5%"],
              y: ["10%", "-5%", "5%", "10%"],
              scale: [1.1, 1, 1.2, 1.1],
            }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute top-[30%] right-[10%] w-[80%] h-[80%] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.1)_0%,_transparent_70%)] blur-[120px]"
          />
          <motion.div
            style={{ willChange: "transform" }}
            animate={{
              x: ["-5%", "15%", "-10%", "-5%"],
              y: ["-10%", "5%", "15%", "-10%"],
              scale: [1.2, 1.1, 1, 1.2],
            }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[-20%] left-[20%] w-[60%] h-[60%] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.12)_0%,_transparent_70%)] blur-[90px]"
          />
        </div>

        <div className="container mx-auto px-4 relative z-20 flex flex-col items-center justify-center text-center pb-24 h-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <img
              src="https://assets.cdn.filesafe.space/Nr3DCV6eQ1aDpAfy2BXv/media/6a3bf09d0cd3954cb2121080.png"
              alt="Spot On Grub Logo"
              className="w-64 md:w-96 h-auto mb-8"
            />
            <div className="overflow-hidden mb-6 p-6 -m-6">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 1,
                  delay: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-serif text-5xl md:text-7xl leading-tight text-black tracking-tight max-w-4xl"
              >
                Catering that is{" "}
                <span className="relative inline-block whitespace-nowrap">
                  <span className="text-primary font-cursive text-6xl md:text-8xl px-4 py-2 relative z-10 [-webkit-text-stroke:1px_black]">
                    Spot On
                  </span>
                  <svg
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] -z-10 overflow-visible"
                    viewBox="0 0 200 60"
                    preserveAspectRatio="none"
                  >
                    <motion.path
                      d="M 10 30 C 10 5, 190 5, 190 30 C 190 55, 10 55, 10 30 C 10 20, 180 20, 180 30"
                      fill="none"
                      className="stroke-white"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{
                        duration: 1.5,
                        delay: 1.5,
                        ease: "easeInOut",
                      }}
                    />
                  </svg>
                </span>
                ,<br />
                Grub that is <span className="italic">Unforgettable</span>
              </motion.h1>
            </div>
            <p className="text-xl md:text-2xl font-light max-w-2xl text-foreground/80 leading-relaxed mt-6">
              Award-winning BBQ and comfort food catered for those who demand
              the extraordinary.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="w-full bg-primary py-6 overflow-hidden flex items-center border-y border-primary-foreground/10 relative z-20">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex whitespace-nowrap font-serif text-2xl md:text-4xl text-primary-foreground uppercase tracking-widest"
        >
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center">
              <span className="mx-8">A Real Eating Experience</span>
              <span className="mx-8 opacity-50">✦</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Editorial Section */}
      <section
        id="about"
        ref={editorialRef}
        className="py-24 bg-card overflow-hidden"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="flex flex-col justify-center order-2 lg:order-1">
              <h2 className="font-cursive text-5xl md:text-7xl leading-tight mb-8">
                Our <span className="text-primary">Story</span>
              </h2>

              <div className="space-y-6 text-foreground/80 font-light text-lg leading-relaxed mb-8">
                <p>
                  We have always believed great food has the power to bring
                  people together. The passion for creating flavorful,
                  satisfying meals became a reality in 1994, starting with my
                  uncle's roadside business, Chef Jeff's BBQ, in Tallahassee.
                </p>
                <p>
                  Built on a love for food, Spot On Grub was created to give
                  people a place where every bite feels familiar—like a meal
                  made by someone who truly cares. Our goal has always been to
                  provide each customer with good food, on time, every time, and
                  simply offer:{" "}
                  <strong className="text-primary font-serif font-normal text-2xl block mt-4 mb-2">
                    A Real Eating Experience
                  </strong>
                </p>
              </div>

              <div>
                <Button
                  asChild
                  className="font-serif text-lg tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8 py-6"
                >
                  <a href="/our-story">Read More</a>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 order-1 lg:order-2">
              <motion.div style={{ y: image1Y, willChange: "transform" }}>
                <img
                  src="https://assets.cdn.filesafe.space/Nr3DCV6eQ1aDpAfy2BXv/media/6a41a744c492ddc24ce19a71.jpg"
                  alt="Succulent BBQ ribs"
                  className="w-full h-[600px] object-cover"
                />
              </motion.div>
              <motion.div style={{ y: image2Y, willChange: "transform" }}>
                <img
                  src="https://assets.cdn.filesafe.space/Nr3DCV6eQ1aDpAfy2BXv/media/6a41a73fc408020f97169e57.jpg"
                  alt="Southern side dishes including mac and cheese, potato salad, and yellow rice"
                  className="w-full h-[600px] object-cover mt-16"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-card border-t border-border/50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-cursive text-4xl md:text-5xl mb-4">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <p className="text-lg font-light text-foreground/70">
              Find answers to common inquiries about our luxury catering
              services.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem
              value="item-1"
              className="border-border/50 bg-background/50 px-6"
            >
              <AccordionTrigger className="font-serif text-xl hover:text-primary transition-colors text-left py-6">
                How far in advance should I book an event?
              </AccordionTrigger>
              <AccordionContent className="text-foreground/70 font-light leading-relaxed text-base pb-6">
                For large events, 1-2 months in advance. 2-4 weeks for smaller
                events (you may still inquire about desired dates if you fall
                outside of these time frames).
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="item-2"
              className="border-border/50 bg-background/50 px-6"
            >
              <AccordionTrigger className="font-serif text-xl hover:text-primary transition-colors text-left py-6">
                Do You provide full staff?
              </AccordionTrigger>
              <AccordionContent className="text-foreground/70 font-light leading-relaxed text-base pb-6">
                Yes, we can provide full staff and a full food service
                experience.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="item-3"
              className="border-border/50 bg-background/50 px-6"
            >
              <AccordionTrigger className="font-serif text-xl hover:text-primary transition-colors text-left py-6">
                Can you accommodate dietary restrictions?
              </AccordionTrigger>
              <AccordionContent className="text-foreground/70 font-light leading-relaxed text-base pb-6">
                Sure, while we specialize in BBQ and southern comfort food, we
                are able to recommend alternatives to meet your dietary needs.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="item-4"
              className="border-border/50 bg-background/50 px-6"
            >
              <AccordionTrigger className="font-serif text-xl hover:text-primary transition-colors text-left py-6">
                What is your minimum guest count?
              </AccordionTrigger>
              <AccordionContent className="text-foreground/70 font-light leading-relaxed text-base pb-6">
                Small events-15-20 people. Large events- 50 people.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="item-5"
              className="border-border/50 bg-background/50 px-6"
            >
              <AccordionTrigger className="font-serif text-xl hover:text-primary transition-colors text-left py-6">
                Are other food options available that are not listed on the
                menu?
              </AccordionTrigger>
              <AccordionContent className="text-foreground/70 font-light leading-relaxed text-base pb-6">
                Yes, please feel free to inquire about food items not listed on
                the available menus.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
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

export default Index;
