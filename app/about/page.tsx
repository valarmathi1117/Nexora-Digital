import {
  Target,
  Eye,
  Lightbulb,
  Award,
  Handshake,
} from "lucide-react";
import Image from "next/image";

export default function About() {
  const values = [
    {
      title: "Innovation",
      description:
        "We embrace creativity and modern technologies to deliver forward-thinking digital solutions.",
      icon: <Lightbulb className="w-12 h-12 text-indigo-600 mx-auto" />,
    },
    {
      title: "Quality",
      description:
        "Every project is built with precision, performance, and long-term reliability in mind.",
      icon: <Award className="w-12 h-12 text-indigo-600 mx-auto" />,
    },
    {
      title: "Customer Focus",
      description:
        "We believe in building lasting relationships by understanding our clients' unique goals.",
      icon: <Handshake className="w-12 h-12 text-indigo-600 mx-auto" />,
    },
  ];

  return (
    <main className="relative overflow-hidden px-6 py-20 bg-gradient-to-b from-white via-indigo-50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">

      
      <section className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

  <div>

    <span className="text-indigo-600 font-semibold uppercase tracking-widest">
      About Nexora Digital
    </span>

    <h1 className=" lg:text-6xl text-5xl font-bold text-slate-900 dark:text-white mt-5">
      Empowering Businesses Through Technology
    </h1>

    <p className="mt-8 text-lg text-gray-600 dark:text-gray-300 dark:text-gray-300 leading-8">
      Nexora Digital is a modern technology company dedicated to helping
      businesses succeed through innovative web development, creative
      design, and scalable digital solutions.
    </p>

  </div>

  <div className="flex justify-center">
    <Image
      src="/soft.jpeg"
      alt="About"
      width={550}
      height={500}
      className="transition duration-500 rounded h-auto"
    />
  </div>

</section>

      
      <section className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mt-20">

        <div className="p-8 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-700
         shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 hover:shadow-xl transition">
          <div className="flex items-center gap-3 mb-5">
            <Target className="w-9 h-9 text-indigo-600" />
            <h2 className="text-3xl font-bold">Our Mission</h2>
          </div>

          <p className="text-gray-600 dark:text-gray-300 leading-7">
            To empower businesses with innovative, secure, and user-focused
            digital solutions that inspire growth and create long-term value.
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-700
           shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 hover:shadow-xl transition">
          <div className="flex items-center gap-3 mb-5">
            <Eye className="w-9 h-9 text-indigo-600" />
            <h2 className="text-3xl font-bold">Our Vision</h2>
          </div>

          <p className="text-gray-600 dark:text-gray-300 leading-7">
            To become a trusted global technology partner recognized for
            innovation, excellence, and customer success.
          </p>
        </div>
        

      </section>
       <section className="max-w-6xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">

  <div className="text-center">
    <h2 className="text-4xl font-bold text-indigo-600">150+</h2>
    <p className="mt-2 text-gray-600 dark:text-gray-300">Projects</p>
  </div>

  <div className="text-center">
    <h2 className="text-4xl font-bold text-indigo-600">50+</h2>
    <p className="mt-2 text-gray-600 dark:text-gray-300">Clients</p>
  </div>

  <div className="text-center">
    <h2 className="text-4xl font-bold text-indigo-600">5+</h2>
    <p className="mt-2 text-gray-600 dark:text-gray-300">Years</p>
  </div>

  <div className="text-center">
    <h2 className="text-4xl font-bold text-indigo-600">24/7</h2>
    <p className="mt-2 text-gray-600 dark:text-gray-300">Support</p>
  </div>

</section>

    
      <section className="max-w-6xl mx-auto mt-24">

        <h2 className="text-4xl font-bold text-center">
          Our Core Values
        </h2>

        <p className="text-center text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
          These values guide every project we deliver and every partnership we build.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          {values.map((value, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center transition-all duration-300 hover:-translate-y-3 hover:border-indigo-600 hover:shadow-2xl"
            >
              <div className="group-hover:scale-110 transition duration-300">
  {value.icon}
</div>

              <h3 className="text-2xl font-semibold">
                {value.title}
              </h3>

              <p className="mt-4 text-gray-600 dark:text-gray-300 leading-7">
                {value.description}
              </p>
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}