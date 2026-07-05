import Image from "next/image";
import { CheckCircle } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-24 px-6 bg-gray-50 dark:bg-slate-950 relative overflow-hidden">

      
      <div className="absolute -top-20 right-0 w-72 h-72 bg-indigo-400/20 blur-3xl rounded-full"></div>

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        
        <div className="flex justify-center">
          <Image
            src="/about-image.jpeg"
            alt="About Nexora Digital"
            width={550}
            height={500}
            className="rounded-3xl h-155 transition duration-500"
          />
        </div>

        <div>

          <span className="text-indigo-600 font-semibold uppercase tracking-widest">
            About Us
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
            Building Technology That Drives Business Growth
          </h2>

          <p className="mt-6 text-gray-600 dark:text-gray-300 leading-8">
            Nexora Digital is passionate about creating modern websites,
            scalable applications, and innovative digital solutions that
            help businesses grow faster in today's digital world.
          </p>

          <div className="mt-8 space-y-4">

            <div className="flex items-center gap-3">
              <CheckCircle className="text-indigo-600" />
              <span className="text-gray-700 dark:text-gray-300">
                Custom Web Development
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle className="text-indigo-600" />
              <span className="text-gray-700 dark:text-gray-300">
                Modern UI / UX Design
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle className="text-indigo-600" />
              <span className="text-gray-700 dark:text-gray-300">
                Secure Cloud Deployment
              </span>
            </div>

          </div>

          <div className="mt-10 bg-white/70 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-3xl p-8 shadow-xl">

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Our Mission
            </h3>

            <p className="mt-4 text-gray-600 dark:text-gray-300 leading-8">
              To empower businesses through innovative technology,
              user-centered design, and scalable digital solutions that
              create long-term success.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}