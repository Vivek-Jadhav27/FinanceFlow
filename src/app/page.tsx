'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, BarChart, Wallet, Sparkles, Star } from 'lucide-react';

// Main component for the Home Page
export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen w-full bg-white dark:bg-[#0A0A0A]">
      {/* Header */}
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <HeroSection />

        {/* Features Section */}
        <FeaturesSection />

        {/* Pricing Section */}
        <PricingSection />
        
        {/* Testimonial Section */}
        <TestimonialSection />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

// Header Component
const Header = () => (
  <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div className="container flex h-14 max-w-screen-2xl items-center justify-between px-6">
      <Link href="/" className="flex items-center">
        <Sparkles className="h-6 w-6 text-primary" />
        <span className="ml-2 text-lg font-bold">FinanceFlow</span>
      </Link>
      <nav className="flex items-center gap-4 text-sm">
        <Link href="/login" passHref>
          <Button variant="ghost">Login</Button>
        </Link>
        <Link href="/signup" passHref>
          <Button>
            Get Started <ArrowRight className="ml-2 h-4 w-4 hidden sm:inline" />
          </Button>
        </Link>
      </nav>
    </div>
  </header>
);

// Hero Section Component
const HeroSection = () => (
  <section className="relative container flex flex-col items-center justify-center text-center py-16 md:py-28">
     <div className="absolute top-0 left-0 -z-10 h-full w-full bg-white dark:bg-slate-950">
      <div className="absolute bottom-auto left-auto right-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-[rgba(160,210,235,0.5)] opacity-50 blur-[80px]"></div>
    </div>
    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
      Effortless Finance Tracking
    </h1>
    <p className="mt-4 md:mt-6 max-w-xl md:max-w-2xl text-base sm:text-lg text-muted-foreground px-4">
      Finally, a tool that simplifies your financial life. Gain clarity and control with AI-powered insights, intuitive budgeting, and seamless tracking.
    </p>
    <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 sm:px-0">
      <Link href="/signup" className="w-full sm:w-auto">
        <Button size="lg" className="w-full sm:w-auto rounded-full shadow-lg hover:shadow-xl transition-shadow">
          Start for Free
        </Button>
      </Link>
      <Link href="#features" className="w-full sm:w-auto">
        <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full">
          Learn More
        </Button>
      </Link>
    </div>
     <div className="mt-12 md:mt-16 w-full max-w-5xl px-4">
        <div className="relative rounded-2xl shadow-2xl bg-gray-100 dark:bg-gray-800/50 p-4">
           <p className="text-gray-500 dark:text-gray-400">[Hero Image / App Screenshot Placeholder]</p>
           <div className="h-64 sm:h-96 flex items-center justify-center">
             <BarChart className="h-24 w-24 text-primary opacity-20"/>
           </div>
        </div>
    </div>
  </section>
);

// Features Section Component
const features = [
  {
    icon: Wallet,
    title: 'Smart Transaction Tracking',
    description: 'Connect your accounts and let FinanceFlow automatically categorize your spending. Or add transactions manually in seconds.'
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Insights',
    description: "Get personalized insights into your spending habits. Our AI helps you find savings opportunities you might have missed."
  },
  {
    icon: BarChart,
    title: 'Visual Budgets & Reports',
    description: 'Create budgets that actually work. Visualize your progress with beautiful, easy-to-understand charts and reports.'
  }
];

const FeaturesSection = () => (
  <section id="features" className="py-16 md:py-24">
    <div className="container px-4">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold">A Smarter Way to Manage Money</h2>
        <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
          FinanceFlow is packed with features designed to give you a complete picture of your financial health.
        </p>
      </div>
      <div className="mt-12 grid gap-8 sm:grid-cols-1 md:grid-cols-3">
        {features.map((feature, i) => (
          <div key={i} className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg transition-shadow">
            <feature.icon className="h-10 w-10 text-primary" />
            <h3 className="mt-6 text-xl font-bold">{feature.title}</h3>
            <p className="mt-2 text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);


// Pricing Section
const PricingSection = () => (
  <section className="py-16 md:py-24 bg-gray-50 dark:bg-black">
    <div className="container px-4">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold">Flexible Pricing for Everyone</h2>
        <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
          Start for free and scale as you grow. No hidden fees, ever.
        </p>
      </div>
      <div className="mt-12 grid sm:grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Free Plan */}
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Free</CardTitle>
            <p className="text-4xl font-bold">$0</p>
          </CardHeader>
          <CardContent className="flex-grow">
            <ul className="space-y-2 text-muted-foreground">
              <li>✓ 50 transactions/month</li>
              <li>✓ Basic reports</li>
              <li>✓ Email support</li>
            </ul>
          </CardContent>
          <div className="p-6 pt-0">
             <Button variant="outline" className="w-full">Get Started</Button>
          </div>
        </Card>
        {/* Pro Plan */}
        <Card className="flex flex-col border-primary border-2 shadow-2xl relative">
          <div className="absolute top-0 right-4 -mt-3">
             <div className="inline-block bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">POPULAR</div>
          </div>
          <CardHeader>
            <CardTitle>Pro</CardTitle>
             <p className="text-4xl font-bold">$10<span className="text-lg font-normal text-muted-foreground">/mo</span></p>
          </CardHeader>
          <CardContent className="flex-grow">
            <ul className="space-y-2 text-muted-foreground">
              <li>✓ Unlimited transactions</li>
              <li>✓ AI insights & forecasting</li>
              <li>✓ Priority support</li>
            </ul>
          </CardContent>
          <div className="p-6 pt-0">
             <Button className="w-full">Choose Pro</Button>
          </div>
        </Card>
        {/* Enterprise Plan */}
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Enterprise</CardTitle>
             <p className="text-4xl font-bold">$25<span className="text-lg font-normal text-muted-foreground">/mo</span></p>
          </CardHeader>
          <CardContent className="flex-grow">
            <ul className="space-y-2 text-muted-foreground">
              <li>✓ All Pro features</li>
              <li>✓ Dedicated manager</li>
              <li>✓ Phone support</li>
            </ul>
          </CardContent>
           <div className="p-6 pt-0">
             <Button variant="outline" className="w-full">Contact Us</Button>
          </div>
        </Card>
      </div>
    </div>
  </section>
);

// Testimonial Section
const TestimonialSection = () => (
    <section className="py-16 md:py-24">
        <div className="container max-w-3xl mx-auto text-center px-4">
            <div className="flex justify-center gap-1 text-yellow-400">
                <Star /><Star /><Star /><Star /><Star />
            </div>
            <blockquote className="mt-6">
                <p className="text-lg sm:text-xl md:text-2xl font-medium">
                    "FinanceFlow has completely changed how I look at my money. The AI insights are a game-changer and I finally feel in control of my financial future."
                </p>
            </blockquote>
            <footer className="mt-6">
                <p className="font-semibold">Alex Johnson</p>
                <p className="text-sm text-muted-foreground">Freelance Designer</p>
            </footer>
        </div>
    </section>
);


// Footer Component
const Footer = () => (
  <footer className="border-t">
    <div className="container flex flex-col md:flex-row items-center justify-between py-8 px-4 sm:px-6">
      <p className="text-sm text-muted-foreground text-center md:text-left">
        &copy; {new Date().getFullYear()} FinanceFlow. All rights reserved.
      </p>
      <div className="flex gap-4 mt-4 md:mt-0">
        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link>
        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
      </div>
    </div>
  </footer>
);
