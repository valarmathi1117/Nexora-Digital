import { Button } from "@/components/ui/button";
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import AboutSection from "@/components/AboutSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Stats from "@/components/Stats";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-white dark:bg-slate-950 transition-colors duration-300">

      
      <section className="flex flex-col items-center justify-center text-center min-h-[90vh] px-6 bg-gradient-to-r from-indigo-50 via-white to-blue-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">

        <span className="bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-5 py-2 rounded-full font-medium">
          Innovative Digital Solutions
        </span>

        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mt-8 leading-tight max-w-5xl">
          Transforming Ideas Into Powerful Digital Experiences
        </h1>

        <p className="mt-6 max-w-3xl text-lg text-gray-600 dark:text-gray-300">
          At Nexora Digital, we design and develop modern websites,
          scalable applications, and innovative digital solutions that
          help businesses grow with confidence.
        </p>

        <div className="mt-10 flex gap-5">

  <Link href="/contact">
    <Button>
      Get Started
    </Button>
  </Link>

  <Link href="/services">
    <Button variant="outline">
      Our Services
    </Button>
  </Link>

</div>
      </section>
      <Features />
      <AboutSection />
      <Stats />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <CTA />

    </main>
  );
}