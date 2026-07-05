import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">


        <div>
          <h2 className="text-2xl font-bold text-indigo-400">
            Nexora Digital
          </h2>

          <p className="mt-4 text-gray-400 leading-7">
            Empowering businesses with innovative digital solutions,
            modern web technologies, and exceptional user experiences.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-gray-400">
            <Link href="/" className="hover:text-indigo-400 transition">
              Home
            </Link>

            <Link href="/about" className="hover:text-indigo-400 transition">
              About
            </Link>

            <Link href="/services" className="hover:text-indigo-400 transition">
              Services
            </Link>

            <Link href="/contact" className="hover:text-indigo-400 transition">
              Contact
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">
            Contact
          </h3>

          <div className="space-y-3 text-gray-400">
            <p>📧 hello@nexoradigital.com</p>
            <p>📞 +91 98765 43210</p>
            <p>📍 Chennai, Tamil Nadu, India</p>
          </div>
        </div>

      </div>

      <div className="border-t border-slate-800 py-6 text-center text-gray-500">
        © 2026 Nexora Digital. All rights reserved.
      </div>
    </footer>
  );
}