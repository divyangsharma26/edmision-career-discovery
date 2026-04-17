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
            >Stop Guessing. Start discovering. Explore Edmision Career Discovery today and find the path for professional success and fulfilment</motion.p>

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
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Edmision uses AI and Human touch to match students with careers they'll actually love — before the wrong choice becomes a crisis.</p>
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
              <h3 className="text-xl font-bold mb-4">The Wrong Path</h3>
              <p className="text-muted-foreground leading-relaxed">Every year, millions of students enroll in degrees they don't want, in careers they'll never love — not because they aren't capable, but because no one helped them choose right.</p>
              <p className="text-muted-foreground leading-relaxed mt-4">Traditional career counselling isn't working. Students are being guided by guesswork, parental pressure, and outdated advice — at the cost of their mental health, their futures, and their sense of purpose.</p>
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
              <p className="text-muted-foreground leading-relaxed">When students choose the wrong path, the damage goes far beyond a single wasted year. Dropout rates climb. Mental health deteriorates. Families absorb enormous financial strain. And society loses the talent it can least afford to waste.</p>
              <p className="text-muted-foreground leading-relaxed mt-4">The true cost isn't just financial — it's human. Potential unfulfilled. Confidence broken. Careers that never got the chance to begin. This isn't a personal failure — it's a systemic one. And it demands a smarter solution.</p>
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
              <p className="text-background/80 leading-relaxed mt-4">We identify the right career paths for students that they choose with confidence and are great for their mental well-being</p>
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
              <p className="text-lg text-muted-foreground">4 hours for structured program to unlock your future</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl border border-border p-8 md:p-10"
            >
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-foreground/50 shrink-0 mt-0.5" />
                  <span className="text-foreground leading-relaxed">Career discovery using the <span className="font-semibold">'Ikigai'</span> framework — a Japanese concept for professional success and wellbeing</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-foreground/50 shrink-0 mt-0.5" />
                  <span className="text-foreground leading-relaxed">Evaluation of students' academic &amp; personality profile</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-foreground/50 shrink-0 mt-0.5" />
                  <span className="text-foreground leading-relaxed">Output Report with recommendation for top three career options</span>
                </li>
              </ul>
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-foreground">Note:</span> Students have to commit 4 hours during the weekend to get the best results of the career discovery journey.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* WHO IS THIS FOR */}
        <section className="py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Who Is This For?
            </h2>
            <p className="text-lg text-muted-foreground">Built for students who are ready to choose their future, before the wrong choice chooses them.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-2xl bg-white border border-border flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">🔋</span>
              </div>
              <h3 className="font-bold mb-3 text-[18px]">The Undecided Student (Age 14–16)</h3>
              <p className="text-muted-foreground">Feeling the pressure to choose subjects from every direction. You want a choice that actually reflects who you are, not just what your parents or teachers expect.</p>
            </div>
            <div className="p-8 rounded-2xl bg-white border border-border flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">🤔</span>
              </div>
              <h3 className="font-bold mb-3 text-[18px]">The University Aspirant (Age 16–18)</h3>
              <p className="text-muted-foreground">Dreaming of a top university but overwhelmed by subject combinations, entrance requirements, and the fear of picking the wrong degree. You need a clear path, not more confusion.</p>
            </div>
            <div className="p-8 rounded-2xl bg-primary text-primary-foreground flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="font-bold mb-3 text-[18px]">The Passionate but Lost</h3>
              <p className="text-primary-foreground/80">You have interests but no idea how they translate into a real career. You're not lazy or unfocused. You just haven't had the right guidance to connect your strengths to real-world opportunities.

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
                    src={`${import.meta.env.BASE_URL}images/Accenture-25.jpg`}
                    alt="Divyang Sharma"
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
                <h2 className="text-4xl md:text-5xl font-bold mb-2">Divyang Sharma</h2>
                <p className="text-xl text-background/80 mb-6">Founder and Principal Advisor</p>

                <p className="text-lg text-background/70 leading-relaxed mb-4 text-left">Divyang has empowered more than 100 professionals to successfully navigate complex career transitions and guided over 250 students in identifying their ideal career paths. His mentorship goes beyond traditional coaching, focusing on aligning professional trajectories with a clear sense of purpose and long-term fulfillment.</p>
                <p className="text-lg text-background/70 leading-relaxed mb-4 text-left">With over 20 years of leadership experience across Product Management, AI & Data Strategy, and Management Consulting, Divyang offers a depth of real-world expertise that is rare in the career guidance space. His career spans high-growth London startups and world-renowned organizations such as Accenture and Condé Nast, where he built and scaled products within the UK’s most dynamic innovation ecosystems.</p>
                <p className="text-lg text-background/70 leading-relaxed mb-8 text-left">Holding an Executive MBA from Warwick Business School and a Master’s from IIT Bombay, Divyang operates at the unique intersection of rigorous academic excellence and high-level industry practice. He provides students and professionals with the strategic insights and battle-tested wisdom necessary to thrive in a competitive global market.</p>

                <div className="grid grid-cols-2 gap-6 pb-8 border-b border-white/10">
                  <div>
                    <div className="text-3xl font-bold mb-1">8+</div>
                    <div className="text-sm text-background/60">
                      Years Coaching
                    </div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-1">350+</div>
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
            <p className="text-lg text-muted-foreground">Join a community of students who have find the right career path for the success and fulfilment</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "I was completely lost choosing between Science and Commerce. Everyone had an opinion but no one actually listened to me. Edmision's career discovery framework helped me understand my own strengths for the first time. I now know exactly what I want to study — and why. That clarity is priceless.",
                author: "Aanya S., 17",
                role: "A-Level Student, London | Targeting LSE Economics",
              },
              {
                text: "I thought I had to become an engineer because everyone in my family did. The Edmision process showed me I'm wired for design and creative strategy. I've applied to three universities with a personal statement I'm actually proud of. For the first time, my future feels like mine.",
                author: "Rohan M., 18",
                role: "Grade 12, Mumbai | Applying to universities in the UK & US",
              },
              {
                text: "I used to panic every time someone asked 'what do you want to be?' Now I have an answer — and a plan. The framework didn't just tell me what career to pick, it helped me understand my purpose. That's something no school counsellor ever came close to doing.",
                author: "Emily T., 16",
                role: "High School Junior, New York | Exploring Pre-Law & Psychology",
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
