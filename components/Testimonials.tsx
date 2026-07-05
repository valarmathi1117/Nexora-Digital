const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Startup Founder",
    feedback:
      "Nexora Digital transformed our vision into a beautiful, high-performing website. Their professionalism and attention to detail exceeded our expectations.",
  },
  {
    name: "Michael Chen",
    role: "Business Owner",
    feedback:
      "Working with Nexora Digital was seamless. They delivered our project on time with excellent quality and support throughout the process.",
  },
  {
    name: "Emily Davis",
    role: "Marketing Manager",
    feedback:
      "The team created a modern, responsive website that significantly improved our online presence and customer engagement.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-white dark:bg-black">
      <h2 className="text-4xl font-bold text-center">
        What Our Clients Say
      </h2>

      <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
        We are proud to build lasting relationships by delivering exceptional digital solutions.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto ">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="p-8 rounded-2xl shadow-lg hover:shadow-xl transition dark:bg-gray-900"
          >
            <p className="text-gray-600 dark:text-gray-300 italic">
              "{item.feedback}"
            </p>

            <div className="mt-6">
              <h3 className="font-bold text-lg">{item.name}</h3>
              <p className="text-indigo-600">{item.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}