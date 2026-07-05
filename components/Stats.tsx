export default function Stats() {
  const stats = [
    {
      number: "50+",
      title: "Projects Completed",
    },
    {
      number: "30+",
      title: "Happy Clients",
    },
    {
      number: "5+",
      title: "Years Experience",
    },
    {
      number: "24/7",
      title: "Technical Support",
    },
  ];

  return (
    <section className="bg-indigo-600 text-white py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Our Achievements
        </h2>

        <p className="text-center mt-4 text-indigo-100">
          Delivering excellence through innovation and dedication.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-16">

          {stats.map((stat, index) => (
            <div key={index} className="text-center">

              <h3 className="text-5xl font-bold">
                {stat.number}
              </h3>

              <p className="mt-3 text-lg">
                {stat.title}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}