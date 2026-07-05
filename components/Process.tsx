const process = [
  {
    number: "01",
    title: "Discover",
    desc: "Understanding your business goals and project requirements.",
  },
  {
    number: "02",
    title: "Design",
    desc: "Creating intuitive and engaging user experiences.",
  },
  {
    number: "03",
    title: "Develop",
    desc: "Building scalable, secure, and modern applications.",
  },
  {
    number: "04",
    title: "Launch",
    desc: "Deploying and supporting your digital solution.",
  },
];

export default function Process() {
  return (
    <section className="bg-gray-50 dark:bg-black py-24 px-6">

      <h2 className="text-4xl  dark:text-white font-bold text-center">
        Our Process
      </h2>

      <div className="grid md:grid-cols-4 gap-8 mt-16 max-w-6xl mx-auto">

        {process.map((step) => (
          <div
            key={step.number}
            className="text-center p-8 bg-white dark:bg-gray-900 rounded-xl shadow-xl dark:hover:shadow-gray-500/20"
          >
            <div className="text-5xl font-bold text-indigo-600">
              {step.number}
            </div>

            <h3 className="text-2xl dark:text-gray-300 font-semibold mt-4">
              {step.title}
            </h3>

            <p className="mt-4 dark:text-gray-500 text-gray-600">
              {step.desc}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}