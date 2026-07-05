import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Services() {
  const services = [
    {
      number: "01",
      title: "Web Development",
      description:
        "We create fast, responsive, and scalable websites tailored to your business goals.",
    },
    {
      number: "02",
      title: "UI / UX Design",
      description:
        "Crafting intuitive and engaging user experiences with modern design principles.",
    },
    {
      number: "03",
      title: "Mobile App Development",
      description:
        "Building high-performance Android and iOS applications for today's users.",
    },
    {
      number: "04",
      title: "Cloud Solutions",
      description:
        "Helping businesses scale with secure cloud infrastructure and deployment.",
    },
    {
      number: "05",
      title: "API Development",
      description:
        "Developing reliable APIs that connect systems efficiently and securely.",
    },
    {
      number: "06",
      title: "Digital Consulting",
      description:
        "Providing strategic technology guidance to accelerate digital transformation.",
    },
  ];

  return (
    <main className="px-6 py-20">

      <section className="max-w-4xl mx-auto text-center">
        <span className="text-indigo-600 font-semibold uppercase tracking-widest">
          Our Services
        </span>

        <h1 className="text-5xl font-bold mt-4">
          Building Digital Excellence
        </h1>

        <p className="mt-6 text-lg text-gray-600 leading-8">
          Nexora Digital delivers innovative technology solutions that help
          businesses grow, innovate, and stay ahead in the digital world.
        </p>
      </section>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20 max-w-7xl mx-auto">

        {services.map((service) => (
          <Card
            key={service.number}
            className="group relative overflow-hidden rounded-3xl border hover:border-indigo-600 hover:shadow-2xl transition-all duration-300"
          >

            <div className="h-1 w-full bg-indigo-600"></div>

            <CardContent className="p-8">

              <p className="text-5xl font-bold text-gray-200 group-hover:text-indigo-100 transition">
                {service.number}
              </p>

              <h2 className="mt-6 text-2xl font-bold">
                {service.title}
              </h2>

              <p className="mt-4 text-gray-600 leading-7">
                {service.description}
              </p>
              <div className="mt-8 flex items-center gap-2 text-indigo-600 font-semibold group-hover:gap-4 transition-all">
                Learn More
                <ArrowRight size={18} />
              </div>

            </CardContent>
          </Card>
        ))}

      </section>

    </main>
  );
}