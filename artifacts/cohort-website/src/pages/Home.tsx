import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Map,
  FileText,
  Network,
  LineChart,
  Mic,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Star,
  Users,
  Calendar,
  PlayCircle,
} from "lucide-react";
import { WaitlistButton } from "@/components/WaitlistButton";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Navbar />
      <main>
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Background decorative image */}
          <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none mix-blend-multiply">
            <img
              src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/80 to-white"></div>
          </div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-sm font-medium text-muted-foreground"
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Enrolling for April 2026 Cohort
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-7xl font-bold tracking-tight text-balance mb-8"
            >Discover Your Career</motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance leading-relaxed"
            >
              A structured 4 hours programme to discover your career for professional success and fulfillment
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <WaitlistButton className="w-full sm:w-auto text-lg py-4 px-8" />
              <a
                href="#curriculum"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-medium text-foreground bg-white border border-border hover:bg-muted hover:border-foreground/20 transition-all duration-300"
              >
                See the Curriculum
              </a>
            </motion.div>
          </motion.div>
        </section>

        {/* SOCIAL PROOF */}
        <section className="border-y border-border bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-border text-center">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold">200+</span>
                <span className="text-sm text-muted-foreground mt-1">
                  Alumni
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold">6</span>
                <span className="text-sm text-muted-foreground mt-1">
                  Cohorts Launched
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold">93%</span>
                <span className="text-sm text-muted-foreground mt-1">
                  Completion Rate
                </span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 mb-1">
                  <span className="text-3xl font-bold">4.9/5</span>
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                </div>
                <span className="text-sm text-muted-foreground">
                  Average Rating
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT YOU'LL LEARN */}
        <section className="py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Master Your Career Pivot
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We'll teach you how to treat your career transition like a product
              launch, using AI to give you an unfair advantage.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0, duration: 0.5 }}
              className="p-8 rounded-2xl bg-white border border-border"
            >
              <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Problem</div>
              <h3 className="text-xl font-bold mb-4">A Crisis Hidden in Plain Sight</h3>
              <p className="text-muted-foreground leading-relaxed">
                Mental health issues, particularly stress related to work and academics, are on the rise among students across the world. This stress is exacerbated when students pursue degrees and careers they do not truly enjoy, leading to increased suicide rates and significant costs associated with dropping out of college or university.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                The traditional model of education and career counselling is being challenged as it fails to adequately support students in making informed choices about their futures. On average, 54% of students who considered leaving college cited emotional stress as the primary reason in the US, 52% of UK students feel extremely stressed by their degree studies, and 65% of Indian students wish they had chosen a different degree or course. This highlights a substantial gap in effective career counselling.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="p-8 rounded-2xl bg-white border border-border"
            >
              <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Impact</div>
              <h3 className="text-xl font-bold mb-4">The True Cost of Misalignment</h3>
              <p className="text-muted-foreground leading-relaxed">
                Valuable resources, particularly human capital, are wasted when students do not make informed decisions regarding their education and career paths. This misalignment not only affects students' mental health and academic performance but also has broader implications for society and the economy.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                The cost of dropouts, both financial and emotional, underscores the urgent need for a more effective approach to career counselling.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="p-8 rounded-2xl bg-foreground text-background border border-border"
            >
              <div className="text-xs font-bold uppercase tracking-widest text-background/50 mb-4">Solution</div>
              <h3 className="text-xl font-bold mb-4">Edmision Career Discovery</h3>
              <p className="text-background/80 leading-relaxed">
                Edmision Career Discovery platform is a revolutionary approach to career discovery, leveraging the latest advancements in AI. This innovative solution is designed to address the growing stress among students related to academic and career choices, ultimately reducing dropout rates and enhancing mental health.
              </p>
              <p className="text-background/80 leading-relaxed mt-4">
                By leveraging AI, we can identify the right career paths that are not only fulfilling for the students but also in demand in the job market.
              </p>
            </motion.div>
          </div>
        </section>

        {/* CURRICULUM */}
        <section
          id="curriculum"
          className="py-24 bg-muted/50 border-y border-border"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Programme Structure
              </h2>
              <p className="text-lg text-muted-foreground">
                6 weeks of intensive, structured learning.
              </p>
            </motion.div>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
              {[
                {
                  week: 1,
                  title: "Self-Discovery & AI Foundations",
                  topics: [
                    "Introduction to LLMs for Careers",
                    "Auditing your skills & values",
                    "Generating initial career hypotheses",
                  ],
                },
                {
                  week: 2,
                  title: "Career Path Mapping with AI",
                  topics: [
                    "Market gap analysis",
                    "Evaluating career hypotheses",
                    "Defining your North Star",
                  ],
                },
                {
                  week: 3,
                  title: "Personal Branding & Digital Presence",
                  topics: [
                    "Rewriting your narrative",
                    "LinkedIn optimisation strategies",
                    "Portfolio generation techniques",
                  ],
                },
                {
                  week: 4,
                  title: "Network Strategy & Outreach",
                  topics: [
                    "Finding hidden opportunities",
                    "Drafting high-converting cold emails",
                    "Automating relationship tracking",
                  ],
                },
                {
                  week: 5,
                  title: "Interview Prep & Story Crafting",
                  topics: [
                    "Building a STAR story database",
                    "Audio/Video AI mock interviews",
                    "Handling curveball questions",
                  ],
                },
                {
                  week: 6,
                  title: "Offers, Negotiation & What's Next",
                  topics: [
                    "Evaluating compensation packages",
                    "Scripting negotiation conversations",
                    "Your first 90 days plan",
                  ],
                },
              ].map((week, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-muted/50 bg-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 text-sm font-bold">
                    {week.week}
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white border border-border shadow-sm group-hover:shadow-md transition-shadow">
                    <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">
                      Week {week.week}
                    </div>
                    <h3 className="text-xl font-bold mb-4">{week.title}</h3>
                    <ul className="space-y-2">
                      {week.topics.map((topic, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2 text-muted-foreground text-sm"
                        >
                          <CheckCircle2 className="w-4 h-4 text-foreground/40 shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WHO IS THIS FOR */}
        <section className="py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Who Is This For?
            </h2>
            <p className="text-lg text-muted-foreground">
              Designed for mid-career professionals ready to level up.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-2xl bg-white border border-border flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">🔋</span>
              </div>
              <h3 className="text-xl font-bold mb-3">
                The Burnt-Out Professional
              </h3>
              <p className="text-muted-foreground">
                5+ years in one field, feeling stuck, and ready for a meaningful
                change without starting from scratch.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-white border border-border flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">🤔</span>
              </div>
              <h3 className="text-xl font-bold mb-3">
                The Career Contemplator
              </h3>
              <p className="text-muted-foreground">
                Thinking about pivoting but paralyzed by choice and unsure where
                to begin the exploration process.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-primary text-primary-foreground flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold mb-3">
                The Ambitious Upskiller
              </h3>
              <p className="text-primary-foreground/80">
                Wants to future-proof their career by mastering AI literacy and
                applying it to their professional growth.
              </p>
            </div>
          </div>
        </section>

        {/* MEET YOUR INSTRUCTOR */}
        <section
          id="instructor"
          className="py-24 bg-foreground text-background"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
              <div className="w-full md:w-1/2 relative">
                <div className="aspect-square rounded-2xl overflow-hidden bg-white/10">
                  <img
                    src={`${import.meta.env.BASE_URL}images/instructor.png`}
                    alt="Alex Rivera"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative dots */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[radial-gradient(circle,rgba(255,255,255,0.2)_2px,transparent_2px)] bg-[length:16px_16px]"></div>
              </div>

              <div className="w-full md:w-1/2">
                <div className="text-sm font-bold tracking-widest text-background/60 uppercase mb-3">
                  Meet Your Instructor
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-2">
                  Alex Rivera
                </h2>
                <p className="text-xl text-background/80 mb-6">
                  Career Coach & AI Educator
                </p>

                <p className="text-lg text-background/70 leading-relaxed mb-8">
                  Alex has helped 500+ professionals navigate career transitions
                  over 8 years. Formerly at Google and LinkedIn, Alex combines
                  deep industry expertise with the latest AI tools to deliver
                  transformative career coaching that actually gets results.
                </p>

                <div className="grid grid-cols-2 gap-6 pb-8 border-b border-white/10">
                  <div>
                    <div className="text-3xl font-bold mb-1">8+</div>
                    <div className="text-sm text-background/60">
                      Years Coaching
                    </div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-1">500+</div>
                    <div className="text-sm text-background/60">
                      Careers Transformed
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Don't Just Take Our Word For It
            </h2>
            <p className="text-lg text-muted-foreground">
              Join a community of professionals who have successfully pivoted.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "I went from being stuck in consulting for 7 years to landing my dream product role in just 3 months after the cohort.",
                author: "Sarah M.",
                role: "Product Manager at Spotify",
              },
              {
                text: "The AI tools Alex introduced completely changed how I approach my job search. I had 4 offers in 6 weeks. Unreal ROI.",
                author: "James T.",
                role: "Senior Engineer at Stripe",
              },
              {
                text: "This cohort gave me the clarity and confidence I needed. The curriculum is structured, practical, and genuinely life-changing.",
                author: "Priya K.",
                role: "UX Lead at Figma",
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-muted/50 p-8 rounded-2xl border border-border flex flex-col justify-between"
              >
                <div className="mb-8">
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 fill-foreground text-foreground"
                      />
                    ))}
                  </div>
                  <p className="text-lg leading-relaxed font-medium">
                    "{testimonial.text}"
                  </p>
                </div>
                <div>
                  <div className="font-bold">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PRICING & LOGISTICS */}
        <section
          id="pricing"
          className="py-24 bg-muted/30 border-t border-border"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-border relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>

              <div className="text-center mb-10 relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Programme Details
                </h2>
                <p className="text-muted-foreground">
                  Everything you need to transform your career in 6 weeks.
                </p>
              </div>

              <div className="space-y-6 mb-10 relative z-10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">
                      Next Cohort Starts April 14, 2026
                    </h4>
                    <p className="text-muted-foreground">
                      Live online sessions every Tuesday & Thursday, 6–8 PM GMT
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <PlayCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">
                      6 Weeks · 12 Live Sessions
                    </h4>
                    <p className="text-muted-foreground">
                      Interactive workshops, hot seats, and recorded playbacks.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">
                      Lifetime Community Access
                    </h4>
                    <p className="text-muted-foreground">
                      Join a private network of ambitious alumni and get
                      continuous support.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-8 text-center relative z-10">
                <div className="flex flex-col items-center justify-center mb-6">
                  <div className="text-5xl font-bold tracking-tight mb-2">
                    £797
                  </div>
                  <div className="text-sm font-medium px-3 py-1 rounded-full bg-green-100 text-green-800">
                    Early Bird ends March 31 (Regular £997)
                  </div>
                </div>
                <WaitlistButton className="w-full text-lg py-4">
                  Secure Your Spot →
                </WaitlistButton>
                <p className="text-xs text-muted-foreground mt-4">
                  Spots are strictly limited to ensure personal attention.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section
          id="faq"
          className="py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Do I need prior AI experience?",
                a: "No. We start from scratch and build up your skills progressively. You just need an open mind and a willingness to learn.",
              },
              {
                q: "How much time should I set aside each week?",
                a: "Approximately 4–6 hours per week. This includes the 2 hours of live sessions and 2-4 hours of self-paced exercises and assignments.",
              },
              {
                q: "Is there a payment plan available?",
                a: "Yes. We offer a flexible 3-instalment option at checkout to make the programme more accessible.",
              },
              {
                q: "What happens if I miss a live session?",
                a: "All live sessions are recorded and uploaded to the student portal within 24 hours. You'll never fall behind.",
              },
              {
                q: "Is there a refund policy?",
                a: "Yes. We offer a no-questions-asked full refund within the first 7 days of the cohort start date if you decide it's not for you.",
              },
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-32 bg-foreground text-background text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Ready to Find Your Path?
            </h2>
            <p className="text-xl text-background/80 mb-10 max-w-2xl mx-auto">
              Join 200+ professionals who've transformed their careers using AI.
              Stop guessing and start designing your future.
            </p>
            <WaitlistButton variant="secondary" className="text-lg py-4 px-10">
              Join the Waitlist Now
            </WaitlistButton>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

// Custom simple accessible FAQ Item
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-white">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
        aria-expanded={isOpen}
      >
        <span className="font-bold text-lg">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="p-6 pt-0 text-muted-foreground leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
}
