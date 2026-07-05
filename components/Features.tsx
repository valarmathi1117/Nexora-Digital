import { Card, CardContent } from "@/components/ui/card";
import { Globe, PenTool, Cloud, ArrowRight } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Globe,
      title: "Web Development",
      description:
        "Responsive and high-performance websites built using modern technologies.",
    },
    {
      icon: PenTool,
      title: "UI / UX Design",
      description:
        "Beautiful and user-friendly interfaces focused on exceptional user experience.",
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description:
        "Scalable cloud infrastructure and secure deployment for growing businesses.",
    },
  ];

  return (
    <section className="relative overflow-hidden py-24 px-6 bg-gradient-to-b from-white to-indigo-50 dark:from-slate-950 dark:to-slate-900 transition-colors duration-300">


      <div
        className="absolute inset-0 opacity-10 dark:opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle, #6366f1 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="absolute -top-24 -left-20 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl"></div>

      <div className="absolute -bottom-24 -right-20 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center text-slate-900 dark:text-white">
          Core Services
        </h2>

        <p className="text-center text-gray-600 dark:text-gray-300 mt-4 mb-16 max-w-2xl mx-auto leading-7">
          We deliver innovative technology solutions that help businesses
          succeed in today's digital world.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Card
                key={index}
                className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm transition-all duration-300 hover:-translate-y-3 hover:border-indigo-600 hover:shadow-2xl"
              >
                <CardContent className="p-8">
                   <div className="w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-500/10 flex items-center justify-center transition-all duration-300 group-hover:bg-indigo-600 group-hover:rotate-6">
                    <Icon
                      size={30}
                      className="text-indigo-600 group-hover:text-white transition-colors duration-300"
                    />
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white">
                    {feature.title}
                  </h3>

                  <div className="w-14 h-1 bg-indigo-600 rounded-full mt-4 group-hover:w-20 transition-all duration-300"></div>

                  <p className="mt-6 text-gray-600 dark:text-gray-300 leading-7">
                    {feature.description}
                  </p>

                  <button className="mt-8 flex items-center gap-2 text-indigo-600 font-semibold transition-all duration-300 group-hover:gap-4">
                    Learn More
                    <ArrowRight size={18} />
                  </button>

                </CardContent>
              </Card>
            );
          })}

        </div>

      </div>

    </section>
  );
}