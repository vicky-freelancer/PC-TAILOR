import { motion } from "motion/react";
import { Phone, MessageCircle, Star, MapPin, Clock, Scissors, Heart, Award, CheckCircle2, ChevronRight, Instagram, Facebook, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
import { cn } from "@/src/lib/utils";

// --- Assets removed (using public folder instead) ---

// --- Types & Schemas ---
const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  message: z.string().min(5, "Tell us a bit about your requirement"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "glass-effect py-3 shadow-sm" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Scissors className="text-violet-primary w-6 h-6" />
          <span className="text-xl font-serif font-bold tracking-tight">PERFECT CUT</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
          <a href="#services" className="hover:text-violet-primary transition-colors">Services</a>
          <a href="#gallery" className="hover:text-violet-primary transition-colors">Gallery</a>
          <a href="#testimonials" className="hover:text-violet-primary transition-colors">Reviews</a>
          <a href="#contact" className="hover:text-violet-primary transition-colors">Contact</a>
        </div>
        <a 
          href="https://wa.me/919952269368?text=Hi%20I%20want%20to%20stitch%20a%20dress" 
          target="_blank"
          rel="noopener noreferrer"
          className="bg-violet-primary text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-violet-dark transition-all flex items-center gap-2"
        >
          <MessageCircle size={16} />
          <span>WhatsApp Us</span>
        </a>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/creation-4.jpg" 
          alt="Tailoring Boutique"
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-violet-dark/90 via-violet-dark/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <span className="text-sm font-medium tracking-widest uppercase">5.0 Google Rating</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
            Perfect Fit. <br />
            <span className="text-gold italic">Exclusive Women's Boutique.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-10 font-light leading-relaxed">
            Premium Custom Tailoring for Women in Thiruverumbur. We transform fabrics into masterpieces that define your elegance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://wa.me/919952269368?text=Hi%20I%20want%20to%20stitch%20a%20dress"
              target="_blank"
              rel="noopener noreferrer"
              className="violet-gradient text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg"
            >
              <MessageCircle size={20} />
              Book via WhatsApp
            </a>
            <a 
              href="#gallery"
              className="border border-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
            >
              View Our Work
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

const TrustSection = () => {
  return (
    <section className="py-12 bg-violet-primary/5 border-y border-violet-primary/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all">
          <div className="flex items-center gap-2">
            <Award className="text-violet-primary" />
            <span className="font-bold uppercase tracking-tighter">10+ Years Experience</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="text-violet-primary" />
            <span className="font-bold uppercase tracking-tighter">5000+ Stitched</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-violet-primary" />
            <span className="font-bold uppercase tracking-tighter">Perfect Fit Guarantee</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { title: "Blouse Stitching", desc: "Exquisite bridal & designer blouses with intricate detailing.", icon: Scissors },
    { title: "Aari & Embroidery", desc: "Stunning handcrafted Aari work and stone embellishments.", icon: Star },
    { title: "Bridal Wear", desc: "Custom wedding lehengas and gowns for your special day.", icon: Heart },
    { title: "Custom Dresses", desc: "Perfectly tailored western and ethnic dresses for all occasions.", icon: Award },
    { title: "Alterations", desc: "Precision alterations to make your existing clothes fit like new.", icon: CheckCircle2 },
    { title: "Kids Wear", desc: "Comfortable and stylish custom outfits for your little ones.", icon: Heart },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Expertise</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">From traditional elegance to modern chic, we provide a wide range of tailoring services tailored to your needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-violet-primary/5 border border-violet-primary/5 hover:border-violet-primary/20 transition-all group"
            >
              <div className="w-12 h-12 bg-violet-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-violet-primary group-hover:text-white transition-all">
                <s.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-gray-600 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const points = [
    "Perfect Fit Guarantee",
    "Experienced Master Tailors",
    "Premium Fabric Selection",
    "On-Time Delivery",
    "Personalized Design Consultation"
  ];

  return (
    <section className="py-24 bg-violet-dark text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <Scissors size={400} className="text-gold rotate-45" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Why Perfect Cut?</h2>
          <div className="space-y-6">
            {points.map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 size={14} className="text-violet-dark" />
                </div>
                <span className="text-lg font-light">{p}</span>
              </motion.div>
            ))}
          </div>
          <a 
            href="https://wa.me/919952269368"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-12 gold-gradient text-luxury-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform"
          >
            Experience the Difference
          </a>
        </div>
        <div className="relative">
          <img 
            src="/images/creation-3.jpg" 
            alt="Tailoring Detail"
            className="rounded-3xl shadow-2xl relative z-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold rounded-3xl z-0" />
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Priya S.", text: "The best tailoring experience in Trichy! My bridal blouse was stitched to perfection with amazing beadwork. Highly recommended!", rating: 5 },
    { name: "Anitha R.", text: "Perfect Cut truly lives up to its name. The fit was flawless and they delivered on time. Very professional service.", rating: 5 },
    { name: "Meera K.", text: "I've been coming here for years. Their attention to detail and personalized designs are unmatched. Best boutique in Thiruverumbur.", rating: 5 },
    { name: "Deepa V.", text: "Excellent work on my daughter's lehenga. The fabric quality and the stitching were both top-notch. Thank you!", rating: 5 },
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">What Our Clients Say</h2>
            <p className="text-gray-500">Real stories from our happy customers who experienced the perfect fit.</p>
          </div>
          <div className="bg-violet-primary/5 p-6 rounded-2xl border border-violet-primary/10 flex items-center gap-4">
            <div className="bg-white p-3 rounded-xl shadow-sm">
              <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Logo.svg" alt="Google" className="w-12" />
            </div>
            <div>
              <div className="flex text-gold mb-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="font-bold text-lg">5.0 <span className="text-gray-400 font-normal text-sm">/ 100+ Reviews</span></p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-violet-primary/5 border border-violet-primary/5 hover:border-violet-primary/20 transition-all"
            >
              <div className="flex text-gold mb-4">
                {[...Array(r.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-gray-600 italic mb-6 leading-relaxed">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-violet-primary text-white flex items-center justify-center font-bold">
                  {r.name[0]}
                </div>
                <span className="font-bold">{r.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    { url: "/images/creation-1.jpg", title: "Designer Purple Blouse" },
    { url: "/images/creation-2.jpg", title: "Intricate Green Sleeve Work" },
    { url: "/images/creation-3.jpg", title: "Bridal Green Blouse" },
    { url: "/images/creation-4.jpg", title: "Royal Red Bridal Blouse" },
    { url: "/images/creation-5.jpg", title: "Handcrafted Red Sleeve Detail" },
    { url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600", title: "Aari Work Masterpiece" },
  ];

  return (
    <section id="gallery" className="py-24 bg-violet-primary/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Creations</h2>
          <p className="text-gray-500">Masterpieces crafted with passion and precision.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-[3/4] overflow-hidden rounded-2xl group border border-violet-primary/10"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-violet-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                <span className="text-white font-serif italic text-xl mb-2">{img.title}</span>
                <div className="w-12 h-0.5 bg-gold" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: "Consultation", desc: "Discuss your style, fabric, and design preferences." },
    { title: "Measurement", desc: "Precise measurements taken by our master tailors." },
    { title: "Stitching", desc: "Crafting your outfit with attention to every detail." },
    { title: "Trial & Delivery", desc: "Final fitting and delivery of your perfect outfit." },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-serif font-bold text-center mb-16">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-violet-primary/20 -translate-y-1/2 z-0" />
          
          {steps.map((s, i) => (
            <div key={i} className="relative z-10 text-center">
              <div className="w-16 h-16 rounded-full bg-white border-4 border-violet-primary flex items-center justify-center mx-auto mb-6 text-2xl font-serif font-bold shadow-lg text-violet-primary">
                {i + 1}
              </div>
              <h3 className="text-xl font-bold mb-2">{s.title}</h3>
              <p className="text-gray-600 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      await axios.post("/api/contact", data);
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error("Error submitting form", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-violet-primary/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Visit Our Boutique</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-violet-primary/10 flex items-center justify-center text-violet-primary flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Address</h4>
                  <p className="text-gray-600">1st Floor, AR Apartments, No.6, Thanjavur Rd, Malaikoil, Thiruverumbur, TN 620013</p>
                  <p className="text-violet-primary text-sm font-medium mt-1">Near Arulmigu Erumbeeswarar Temple</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-violet-primary/10 flex items-center justify-center text-violet-primary flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Opening Hours</h4>
                  <p className="text-gray-600">Mon - Sat: 8:00 AM - 9:00 PM</p>
                  <p className="text-gray-600">Sunday: 8:00 AM - 1:00 PM</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-violet-primary/10 flex items-center justify-center text-violet-primary flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Contact Us</h4>
                  <p className="text-gray-600">+91 9952269368</p>
                  <p className="text-gray-600">perfectcut@email.com</p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="mt-12 rounded-3xl overflow-hidden h-64 bg-gray-100 border border-violet-primary/10 relative shadow-inner">
              <iframe 
                src="https://maps.google.com/maps?q=Perfect%20Cut%20Boutique%20Thiruverumbur%20Malaikoil&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Perfect Cut Boutique Location"
              />
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-3xl border border-violet-primary/10 shadow-xl">
            <h3 className="text-2xl font-serif font-bold mb-6">Send an Inquiry</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Your Name</label>
                <input 
                  {...register("name")}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-primary focus:ring-1 focus:ring-violet-primary outline-none transition-all"
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone Number</label>
                <input 
                  {...register("phone")}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-primary focus:ring-1 focus:ring-violet-primary outline-none transition-all"
                  placeholder="+91 9952269368"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">What are you looking for?</label>
                <textarea 
                  {...register("message")}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-primary focus:ring-1 focus:ring-violet-primary outline-none transition-all"
                  placeholder="I want to stitch a bridal blouse..."
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full violet-gradient text-white font-bold py-4 rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Submit Inquiry"}
                <ChevronRight size={20} />
              </button>
              {isSuccess && (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-green-600 text-center font-medium"
                >
                  Thank you! We'll contact you soon.
                </motion.p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-violet-dark text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Scissors className="text-gold w-8 h-8" />
              <span className="text-2xl font-serif font-bold tracking-tight">PERFECT CUT</span>
            </div>
            <p className="text-gray-300 max-w-md leading-relaxed">
              Experience the art of custom tailoring. We bring your fashion dreams to life with precision, passion, and a perfect fit.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-gold transition-colors">Reviews</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-luxury-black transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-luxury-black transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-luxury-black transition-all">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="pt-12 border-t border-white/10 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Perfect Cut Boutique. All rights reserved.</p>
          <p className="mt-2">Premium Tailoring in Thiruverumbur, Trichy.</p>
        </div>
      </div>
    </footer>
  );
};

const FloatingCTA = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <motion.a 
        animate={{ 
          boxShadow: [
            "0px 0px 0px rgba(37, 211, 102, 0)", 
            "0px 0px 20px rgba(37, 211, 102, 0.6)", 
            "0px 0px 0px rgba(37, 211, 102, 0)"
          ],
          scale: [1, 1.08, 1]
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 2,
          ease: "easeInOut"
        }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/919952269368?text=Hi%20I%20want%20to%20stitch%20a%20dress"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl relative"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        <MessageCircle size={28} className="relative z-10" />
      </motion.a>
    </div>
  );
};

export default function App() {
  return (
    <div className="antialiased">
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <Gallery />
        <Process />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
