"use client";

import { Button } from "@/components/ui/button";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  ArrowRight
} from "lucide-react";
import { toast } from "sonner";



export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const form = e.currentTarget;

  const formData = new FormData(form);

  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const subject = formData.get("subject")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  if (!name || !email || !subject || !message) {
    toast.error("Please fill all fields!");
    return;
  }

  toast.success("Message Sent Successfully!", {
    description: "We'll get back to you within 24 hours.",
  });

  form.reset();
};
  return (
    <main className="px-6 py-20">
      <section className="relative z-10 text-center max-w-3xl mx-auto">

  <span className="text-indigo-600 font-semibold uppercase tracking-widest">
    Contact Us
  </span>

  <h1 className="text-5xl md:text-6xl font-bold mt-4 text-slate-900 dark:text-white">
    Let's Build Something Great Together
  </h1>

  <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 leading-8">
    Have a project in mind or want to learn more about our services?
    We'd love to hear from you.
  </p>

</section>
      <section className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto mt-20">
        <div className="space-y-8">
<div className="space-y-5 text-gray-600 dark:text-gray-300">

  <div className="flex items-center gap-3">
    <MapPin className="text-indigo-600" />
    Chennai, Tamil Nadu, India
  </div>

  <div className="flex items-center gap-3">
    <Mail className="text-indigo-600" />
    hello@nexoradigital.com
  </div>

  <div className="flex items-center gap-3">
    <Phone className="text-indigo-600" />
    +91 98765 43210
  </div>

  <div className="flex items-center gap-3">
    <Clock className="text-indigo-600" />
    Monday - Friday | 9:00 AM - 6:00 PM
  </div>

</div>

          <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-3xl 
          p-8 shadow-2xl hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-bold">
              Why Contact Us?
            </h3>

            <p className="mt-4 leading-7">
              Whether you're starting a new project, upgrading an existing
              solution, or looking for expert guidance, Nexora Digital is here
              to help you achieve your business goals.
            </p>
          </div>

        </div>
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 
        rounded-3xl p-8 shadow-xl backdrop-blur-md space-y-6 hover:shadow-2xl transition-all duration-300">

          <input
            type="text"
            name="name"
            placeholder="Your Name"
           className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-4 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-4 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-4 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
          />

          <textarea
          rows={6} 
          placeholder="Tell us about your project..."
          name="message"
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-4 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
          />

          <Button type="submit" className="w-full">
             Send Message
             <ArrowRight size={18} />
          </Button>
        </form>
        <section className="max-w-6xl mx-auto mt-20">
</section>

      </section>

    </main>
  );
}