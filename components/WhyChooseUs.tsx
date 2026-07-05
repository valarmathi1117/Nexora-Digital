import { CheckCircle } from "lucide-react";

const reasons = [
  "Experienced Development Team",
  "Modern Technologies",
  "Scalable Solutions",
  "Secure Applications",
  "Customer First Approach",
  "Reliable Support",
];

const timeline = [
  {
    year: "2019",
    title: "Company Founded",
    desc: "Started our journey with innovative digital solutions.",
  },
  {
    year: "2021",
    title: "100+ Projects",
    desc: "Successfully delivered projects across multiple industries.",
  },
  {
    year: "2023",
    title: "Global Clients",
    desc: "Expanded services to clients worldwide.",
  },
  {
    year: "Today",
    title: "Growing Every Day",
    desc: "Building reliable software for businesses of all sizes.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 px-6 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white">
          Why Choose Nexora Digital?
        </h2>

        <p className="text-center text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
          We combine innovation, expertise, and commitment to deliver
          digital solutions that help businesses succeed.
        </p>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 mt-16 pl-4">

          <div className="grid sm:grid-cols-2 gap-8">

            {reasons.map((reason, index) => (
              <div
                key={index}
                className="group min-h-[220px] p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-600 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 flex flex-col justify-center"
              >
                <CheckCircle
                  className="text-indigo-600 group-hover:scale-110 transition duration-300"
                  size={40}
                />

                <h3 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                  {reason}
                </h3>
              </div>
            ))}

          </div>

          <div className="relative border-l-2 border-indigo-500 pl-8 lg:ml-16">

            {timeline.map((item, index) => (
              <div key={index} className="mb-10 relative">

                <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-indigo-600 border-4 border-white dark:border-slate-950"></div>

                <p className="text-indigo-600 font-semibold">
                  {item.year}
                </p>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                  {item.title}
                </h3>

                <p className="mt-2 text-gray-600 dark:text-gray-300">
                  {item.desc}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}