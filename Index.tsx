import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Target, BarChart3, Copy, MessageSquare, Star, Shield, Ticket, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { usePageTracking } from "@/hooks/use-page-tracking";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import logo from "@/assets/replyrate-icon.png";

const TELEGRAM_BOT_URL = "https://t.me/ReplyRateBot";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const features = [
  {
    icon: BarChart3,
    title: "Instant Score",
    desc: "Get a 0–100 score with detailed breakdown on deliverability, personalization, CTA strength, and more.",
  },
  {
    icon: Zap,
    title: "AI Rewrites",
    desc: "Receive 3 rewritten versions of your email, each optimized for higher reply rates.",
  },
  {
    icon: Target,
    title: "Failure Analysis",
    desc: "See exactly why your email would get ignored, with actionable fixes you can apply instantly.",
  },
  {
    icon: Copy,
    title: "Copy & Send",
    desc: "Every rewrite is plain text. Tap to copy and paste directly into your outreach tool.",
  },
];

const steps = [
  { num: "01", title: "Open the Bot", desc: "Tap the button below and start a chat with ReplyRate on Telegram." },
  { num: "02", title: "Paste Your Email", desc: "Describe your target audience and paste your cold email draft." },
  { num: "03", title: "Get Results", desc: "Receive your score, failure analysis, and 3 optimized rewrites in seconds." },
];

export default function Index() {
  const { trackAction } = usePageTracking("landing");
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [promoMode, setPromoMode] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [payOpen, setPayOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={logo} alt="ReplyRate" className="w-8 h-8 rounded-lg" />
            <span className="font-bold text-lg tracking-tight font-['Space_Grotesk']">ReplyRate</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/apply">
              <Button variant="ghost" size="sm">Beta Access</Button>
            </Link>
            <Link to="/auth">
              <Button variant="ghost" size="sm">Sign in</Button>
            </Link>
            <a href={TELEGRAM_BOT_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackAction("click:try-free-nav")}>
              <Button size="sm" className="gap-1.5">
                <MessageSquare className="w-3.5 h-3.5" />
                Try Free
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,hsl(152_60%_42%/0.08),transparent_60%)]" />
        <div className="max-w-3xl mx-auto text-center relative">
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
          >
            <Star className="w-3.5 h-3.5" />
            Now in beta, free to use
          </motion.div>
          <motion.h1
            initial="hidden"
            animate="visible"
            custom={1}
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-5"
          >
            Stop sending cold emails{" "}
            <span className="text-primary">nobody replies to</span>
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeUp}
            className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto mb-8"
          >
            ReplyRate scores your cold emails, tells you why they fail, and rewrites them for maximum replies, all inside Telegram.
          </motion.p>
          <motion.div
            initial="hidden"
            animate="visible"
            custom={3}
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <a href={TELEGRAM_BOT_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackAction("click:fix-emails-hero")}>
              <Button size="lg" className="gap-2 text-base px-8 h-12 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <MessageSquare className="w-5 h-5" />
                Fix My Emails Free
                <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
            <Link to="/apply" onClick={() => trackAction("click:apply-hero")}>
              <Button variant="outline" size="lg" className="h-12 rounded-xl px-8 text-base">
                Apply for Beta
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-28 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              Everything you need to write emails that convert
            </h2>
            <p className="text-muted-foreground text-lg max-w-lg mx-auto">
              No Chrome extensions. No dashboards. Just paste, analyze, and send.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                custom={i}
                variants={fadeUp}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-[var(--shadow-card-hover)]"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-1.5">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-28 px-4 bg-muted/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              3 steps to better cold emails
            </h2>
            <p className="text-muted-foreground text-lg">Takes less than 60 seconds.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                custom={i}
                variants={fadeUp}
                className="relative p-6 rounded-2xl bg-card border border-border"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <span className="text-5xl font-bold text-primary/10 font-['Space_Grotesk'] absolute top-4 right-5">
                  {s.num}
                </span>
                <div className="relative">
                  <h3 className="font-semibold text-lg mb-2 mt-4">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upgrade to Pro */}
      <section className="py-20 sm:py-28 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            variants={fadeUp}
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              Upgrade to Pro
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
              Unlock unlimited email analyses, priority rewrites, and advanced insights.
            </p>
            <Button
              size="lg"
              className="gap-2 text-base px-8 h-12 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              onClick={() => {
                trackAction("click:upgrade-pro");
                setUpgradeOpen(true);
              }}
            >
              <Zap className="w-5 h-5" />
              Upgrade to Pro
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-20 sm:py-28 px-4 bg-muted/50">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            variants={fadeUp}
          >
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-accent text-accent" />
              ))}
            </div>
            <blockquote className="text-xl sm:text-2xl font-medium italic leading-relaxed mb-4">
              "I used to spend 30 minutes rewriting emails. Now ReplyRate does it in seconds and my reply rate went from 2% to 11%."
            </blockquote>
            <p className="text-muted-foreground">Early beta tester, SaaS founder</p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          custom={0}
          variants={fadeUp}
          className="max-w-2xl mx-auto text-center p-10 sm:p-14 rounded-3xl bg-primary text-primary-foreground"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Ready to fix your cold emails?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-md mx-auto">
            Join hundreds of agencies and freelancers already using ReplyRate. It's free during beta.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href={TELEGRAM_BOT_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackAction("click:open-telegram-cta")}>
              <Button
                size="lg"
                variant="secondary"
                className="gap-2 text-base px-8 h-12 rounded-xl font-semibold"
              >
                <MessageSquare className="w-5 h-5" />
                Open in Telegram
                <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
            <Link to="/apply" onClick={() => trackAction("click:apply-cta")}>
              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-xl px-8 text-base border-primary-foreground/50 text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground/20 hover:text-primary-foreground font-semibold"
              >
                Apply for Beta
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border relative">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <img src={logo} alt="ReplyRate" className="w-6 h-6 rounded-md" />
            <span className="font-semibold text-foreground font-['Space_Grotesk']">ReplyRate</span>
          </div>
          <p>© {new Date().getFullYear()} ReplyRate. All rights reserved.</p>
        </div>
        {/* Hidden admin access */}
        <Link
          to="/admin"
          className="absolute bottom-2 right-2 opacity-20 hover:opacity-40 transition-opacity"
          aria-label="Admin"
        >
          <Shield className="w-4 h-4 text-muted-foreground" />
        </Link>
      </footer>

      {/* Upgrade to Pro Dialog */}
      <Dialog open={upgradeOpen} onOpenChange={(open) => { setUpgradeOpen(open); if (!open) { setPromoMode(false); setPromoCode(""); } }}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold font-['Space_Grotesk']">Upgrade to Pro</DialogTitle>
            <DialogDescription>Choose how you'd like to unlock Pro features.</DialogDescription>
          </DialogHeader>

          {promoMode ? (
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Enter Promo Code</label>
                <Input
                  placeholder="e.g. EARLYBIRD"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="h-11 rounded-xl text-center uppercase tracking-widest font-medium"
                />
              </div>
              <Button
                className="w-full h-11 rounded-xl font-semibold"
                disabled={!promoCode.trim()}
                onClick={() => {
                  trackAction("submit:promo-code");
                  // Promo validation would happen in the bot
                  setUpgradeOpen(false);
                  setPromoMode(false);
                  setPromoCode("");
                  // Redirect to bot with promo code
                  window.open(`${TELEGRAM_BOT_URL}?start=promo_${promoCode.trim().toUpperCase()}`, "_blank");
                }}
              >
                Apply Code
              </Button>
              <button
                onClick={() => setPromoMode(false)}
                className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Back to options
              </button>
            </div>
          ) : (
            <div className="space-y-3 pt-2">
              <button
                onClick={() => setPromoMode(true)}
                className="w-full flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/40 hover:bg-muted/50 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors">
                  <Ticket className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-sm">Enter Promo Code</p>
                  <p className="text-xs text-muted-foreground">Have a code? Redeem it here.</p>
                </div>
              </button>
              <button
                onClick={() => {
                  trackAction("click:pay-monthly");
                  setPayOpen(true);
                  setUpgradeOpen(false);
                }}
                className="w-full flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/40 hover:bg-muted/50 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors">
                  <CreditCard className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-sm">Pay $7/mo</p>
                  <p className="text-xs text-muted-foreground">Unlimited analyses, priority support.</p>
                </div>
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Payment Coming Soon Dialog */}
      <Dialog open={payOpen} onOpenChange={setPayOpen}>
        <DialogContent className="sm:max-w-sm rounded-2xl text-center">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold font-['Space_Grotesk']">Coming Soon</DialogTitle>
            <DialogDescription className="text-base pt-2">
              Online payments aren't available yet. We're working on it! In the meantime, reach out to us on Telegram for Pro access.
            </DialogDescription>
          </DialogHeader>
          <a href={TELEGRAM_BOT_URL} target="_blank" rel="noopener noreferrer">
            <Button className="w-full h-11 rounded-xl font-semibold gap-2 mt-2">
              <MessageSquare className="w-4 h-4" />
              Contact Us on Telegram
            </Button>
          </a>
        </DialogContent>
      </Dialog>
    </div>
  );
}
