"use client";

import { useState, FormEvent } from "react";
import Navbar from "@/components/almaher/Navbar";
import Footer from "@/components/almaher/Footer";
import WhatsAppButton from "@/components/almaher/WhatsAppButton";
import { useScrollReveal, useBlurReveal } from "@/hooks/useScrollReveal";
import {
  MapPin,
  Phone,
  Clock,
  ChevronDown,
  Send,
  MessageCircle,
  CalendarDays,
  User,
  FileText,
  Scissors,
  Check,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const serviceOptions = [
  "Classic Thobe",
  "Executive Thobe",
  "Emirati Thobe",
  "Kuwaiti Thobe",
  "Linen Thobe",
  "Wool Thobe",
  "Formal Thobe",
  "Kids Thobe",
  "Alteration",
  "Rush Tailoring",
  "Fabric Consultation",
  "Group Tailoring",
];

const timeSlots = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
  "10:00 PM",
  "10:30 PM",
  "11:00 PM",
];

const businessHours = [
  { days: "Saturday \u2013 Thursday", hours: "9:00 AM \u2013 1:00 PM & 4:30 \u2013 11:30 PM" },
  { days: "Friday", hours: "5:00 \u2013 10:30 PM" },
];

const faqs = [
  {
    question: "How long does it take to tailor a bespoke thobe?",
    answer:
      "A standard bespoke thobe typically takes 5\u20137 working days from the initial measurement session to final delivery. During peak seasons such as Ramadan and Eid, we recommend booking at least two weeks in advance. Rush tailoring is available for an additional fee and can be completed within 48\u201372 hours.",
  },
  {
    question: "What is the starting price for a custom thobe?",
    answer:
      "Our pricing depends on the fabric, style, and level of customisation you choose. Classic thobes start from SAR 350, while executive and premium fabric options range from SAR 600 to SAR 1,200. We are happy to provide a detailed quote during your consultation or over WhatsApp.",
  },
  {
    question: "What fabrics do you offer?",
    answer:
      "We stock a curated selection of premium fabrics including Japanese cotton, Irish linen, Italian wool blends, and Swiss voile. Each season we introduce limited-edition fabrics sourced from trusted mills worldwide. You can view and feel samples in-store, or request a fabric consultation to discuss the best option for your climate and occasion.",
  },
  {
    question: "Do I need to visit the shop for measurements?",
    answer:
      "For first-time clients, we strongly recommend an in-store measurement session where our master tailor takes 15+ body measurements to ensure a perfect fit. Returning clients whose measurements are on file can reorder remotely via WhatsApp or phone. We also offer home visit measurements within Jeddah for groups of three or more.",
  },
  {
    question: "Can you alter a thobe I purchased elsewhere?",
    answer:
      "Absolutely. We offer a full alteration service for thobes from any brand or tailor. Common adjustments include sleeve length, shoulder width, body tapering, and collar restyling. Bring your thobe in-store and our team will assess the work needed and provide an on-the-spot quote, usually ready within 2\u20133 days.",
  },
  {
    question: "Do you offer group or bulk tailoring for events?",
    answer:
      "Yes, we specialise in group orders for weddings, corporate events, and family occasions. Groups of five or more receive a dedicated fitting session and priority turnaround. We also offer a coordination service to ensure consistent fabric, colour, and styling across the group. Contact us early to secure your preferred dates.",
  },
  {
    question: "What is your alteration and refund policy?",
    answer:
      "Your satisfaction is our priority. If the fit is not perfect on collection, we offer complimentary adjustments within 14 days. We stand behind our craftsmanship and will rework any thobe until you are completely satisfied. Refunds are considered on a case-by-case basis for uncollected orders.",
  },
  {
    question: "How do I book a fitting appointment?",
    answer:
      "You can book directly through the form on this page, call us, or send a WhatsApp message. Walk-ins are welcome during business hours, but appointments guarantee a dedicated time slot with our master tailor so you receive undivided attention.",
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function ContactPage() {
  /* ---------- hooks ---------- */
  const heroBlur = useBlurReveal();
  const formRef = useScrollReveal();
  const locationRef = useScrollReveal();
  const faqRef = useScrollReveal();

  /* ---------- form state ---------- */
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    service: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In production this would POST to an API
    setSubmitted(true);
  };

  /* ---------- FAQ state ---------- */
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  /* ---------------------------------------------------------------- */
  /*  Render                                                           */
  /* ---------------------------------------------------------------- */
  return (
    <>
      <Navbar />

      <main>
        {/* ======================================================= */}
        {/*  HERO                                                     */}
        {/* ======================================================= */}
        <section className="relative bg-deep-oud py-32 md:py-40 overflow-hidden">
          {/* decorative grain overlay */}
          <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-5 pointer-events-none" />

          <div
            className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center"
            ref={heroBlur}
          >
            <h1 className="blur-wait blur-delay-1 font-heading text-4xl md:text-6xl font-bold text-warm-white text-balance mb-6">
              Get in <span className="text-desert-gold">Touch</span>
            </h1>
            <p className="blur-wait blur-delay-2 text-lg md:text-xl text-warm-white/70 max-w-2xl mx-auto text-balance">
              Book your fitting, ask about fabrics, or simply say hello.
              We&rsquo;re here to craft your perfect thobe.
            </p>
          </div>
        </section>

        {/* ======================================================= */}
        {/*  BOOKING FORM                                             */}
        {/* ======================================================= */}
        <section className="py-24 bg-ivory-sand" ref={formRef}>
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="scroll-reveal rounded-3xl bg-warm-white shadow-premium p-8 md:p-12">
              <div className="text-center mb-10">
                <h2 className="font-heading text-2xl md:text-4xl font-bold text-deep-oud mb-3">
                  Book Your Fitting
                </h2>
                <p className="text-taupe text-sm md:text-base">
                  Fill in your details and we will confirm your appointment
                  within 24&nbsp;hours.
                </p>
              </div>

              {!submitted ? (
                <form
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {/* Name */}
                  <div className="relative md:col-span-1">
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium uppercase tracking-wide text-taupe mb-2"
                    >
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe/50" />
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Mohammed Al-Rashid"
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-ivory-sand/60 border border-deep-oud/10 text-deep-oud placeholder:text-taupe/40 text-sm focus:outline-none focus:ring-2 focus:ring-desert-gold/30 transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="relative md:col-span-1">
                    <label
                      htmlFor="phone"
                      className="block text-xs font-medium uppercase tracking-wide text-taupe mb-2"
                    >
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe/50" />
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+966 5X XXX XXXX"
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-ivory-sand/60 border border-deep-oud/10 text-deep-oud placeholder:text-taupe/40 text-sm focus:outline-none focus:ring-2 focus:ring-desert-gold/30 transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Date */}
                  <div className="relative md:col-span-1">
                    <label
                      htmlFor="date"
                      className="block text-xs font-medium uppercase tracking-wide text-taupe mb-2"
                    >
                      Preferred Date
                    </label>
                    <div className="relative">
                      <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe/50" />
                      <input
                        id="date"
                        name="date"
                        type="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-ivory-sand/60 border border-deep-oud/10 text-deep-oud text-sm focus:outline-none focus:ring-2 focus:ring-desert-gold/30 transition-all duration-300 appearance-none"
                      />
                    </div>
                  </div>

                  {/* Time */}
                  <div className="relative md:col-span-1">
                    <label
                      htmlFor="time"
                      className="block text-xs font-medium uppercase tracking-wide text-taupe mb-2"
                    >
                      Preferred Time
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe/50" />
                      <select
                        id="time"
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-ivory-sand/60 border border-deep-oud/10 text-deep-oud text-sm focus:outline-none focus:ring-2 focus:ring-desert-gold/30 transition-all duration-300 appearance-none cursor-pointer"
                      >
                        <option value="">Select a time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe/50 pointer-events-none" />
                    </div>
                  </div>

                  {/* Service */}
                  <div className="relative md:col-span-2">
                    <label
                      htmlFor="service"
                      className="block text-xs font-medium uppercase tracking-wide text-taupe mb-2"
                    >
                      Service Type
                    </label>
                    <div className="relative">
                      <Scissors className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe/50" />
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-ivory-sand/60 border border-deep-oud/10 text-deep-oud text-sm focus:outline-none focus:ring-2 focus:ring-desert-gold/30 transition-all duration-300 appearance-none cursor-pointer"
                      >
                        <option value="">Choose a service</option>
                        {serviceOptions.map((svc) => (
                          <option key={svc} value={svc}>
                            {svc}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe/50 pointer-events-none" />
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="relative md:col-span-2">
                    <label
                      htmlFor="notes"
                      className="block text-xs font-medium uppercase tracking-wide text-taupe mb-2"
                    >
                      Additional Notes
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-4 top-4 w-4 h-4 text-taupe/50" />
                      <textarea
                        id="notes"
                        name="notes"
                        rows={4}
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Any preferences, fabric ideas, or special requests..."
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-ivory-sand/60 border border-deep-oud/10 text-deep-oud placeholder:text-taupe/40 text-sm focus:outline-none focus:ring-2 focus:ring-desert-gold/30 transition-all duration-300 resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="md:col-span-2 text-center pt-2">
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-3 bg-desert-gold text-deep-oud px-10 py-4 rounded-full font-medium text-sm uppercase tracking-wide hover:bg-desert-gold/90 transition-all duration-300"
                    >
                      Request Appointment
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </form>
              ) : (
                /* Success state */
                <div className="flex flex-col items-center gap-4 py-8 animate-fade-in-up">
                  <div className="w-16 h-16 rounded-full bg-emerald/10 flex items-center justify-center">
                    <Check className="w-7 h-7 text-emerald" />
                  </div>
                  <h3 className="font-heading text-2xl font-semibold text-deep-oud">
                    Request Received!
                  </h3>
                  <p className="text-taupe text-sm text-center max-w-sm">
                    Thank you, {formData.name || "valued client"}. We will
                    confirm your appointment via WhatsApp or phone within
                    24&nbsp;hours.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ======================================================= */}
        {/*  LOCATION & CONTACT INFO                                  */}
        {/* ======================================================= */}
        <section className="py-24 bg-background" ref={locationRef}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="scroll-reveal font-heading text-3xl md:text-5xl font-bold text-deep-oud mb-4">
                Visit Our <span className="text-desert-gold">Atelier</span>
              </h2>
              <p className="scroll-reveal stagger-1 text-taupe text-base md:text-lg max-w-xl mx-auto">
                Located in the heart of Jeddah, our workshop is ready to welcome
                you.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Google Map */}
              <div className="scroll-reveal stagger-2 rounded-3xl overflow-hidden shadow-premium h-[400px] lg:h-auto">
                <iframe
                  title="Al-Maher Tailoring Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3710.5!2d39.2124!3d21.5450!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDMyJzQyLjAiTiAzOcKwMTInNDQuNiJF!5e0!3m2!1sen!2ssa!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 400 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              {/* Business Info */}
              <div className="scroll-reveal stagger-3 rounded-3xl bg-warm-white shadow-premium p-8 md:p-10 flex flex-col justify-center gap-8">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-desert-gold/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-desert-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-deep-oud mb-1">
                      Address
                    </h3>
                    <p className="text-taupe text-sm leading-relaxed">
                      Al Tadamun Al Arabi Street
                      <br />
                      Al-Mishrifah District
                      <br />
                      Jeddah 23341, Saudi Arabia
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-desert-gold/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-desert-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-deep-oud mb-1">
                      Phone
                    </h3>
                    <a
                      href="tel:+966543197659"
                      className="text-taupe text-sm hover:text-desert-gold transition-colors duration-300"
                    >
                      +966 54 319 7659
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald/10 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-emerald" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-deep-oud mb-1">
                      WhatsApp
                    </h3>
                    <a
                      href="https://wa.me/966543197659"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-taupe text-sm hover:text-emerald transition-colors duration-300"
                    >
                      Chat with us on WhatsApp
                    </a>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-desert-gold/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-desert-gold" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-lg font-semibold text-deep-oud mb-3">
                      Business Hours
                    </h3>
                    <table className="w-full text-sm">
                      <tbody>
                        {businessHours.map((row) => (
                          <tr key={row.days} className="border-b border-deep-oud/5 last:border-0">
                            <td className="py-2 pr-4 font-medium text-deep-oud whitespace-nowrap">
                              {row.days}
                            </td>
                            <td className="py-2 text-taupe">{row.hours}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================= */}
        {/*  FAQ ACCORDION                                            */}
        {/* ======================================================= */}
        <section className="py-24 bg-ivory-sand" ref={faqRef}>
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="scroll-reveal font-heading text-3xl md:text-5xl font-bold text-deep-oud mb-4">
                Frequently Asked{" "}
                <span className="text-desert-gold">Questions</span>
              </h2>
              <p className="scroll-reveal stagger-1 text-taupe text-base md:text-lg max-w-xl mx-auto">
                Everything you need to know before your first visit.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`scroll-reveal stagger-${Math.min(index + 1, 8)} rounded-3xl bg-warm-white shadow-premium overflow-hidden transition-all duration-300`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between gap-4 p-6 md:p-8 text-left"
                    aria-expanded={openFaq === index}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="font-heading text-base md:text-lg font-semibold text-deep-oud pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`flex-shrink-0 w-5 h-5 text-desert-gold transition-transform duration-300 ${
                        openFaq === index ? "rotate-180" : ""
                      }`}
                      strokeWidth={2}
                    />
                  </button>

                  <div
                    id={`faq-answer-${index}`}
                    role="region"
                    className={`grid transition-all duration-300 ease-in-out ${
                      openFaq === index
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 md:px-8 pb-6 md:pb-8 text-taupe text-sm md:text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
