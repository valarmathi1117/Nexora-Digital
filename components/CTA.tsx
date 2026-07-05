import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-indigo-600 text-white py-20 text-center">

      <h2 className="text-4xl font-bold">
        Ready to Bring Your Vision to Life?
      </h2>

      <p className="mt-5 text-lg max-w-2xl mx-auto">
        Partner with Nexora Digital and let's build innovative,
        scalable, and impactful digital solutions together.
      </p>
      <Link href="/contact">
      <Button
        variant="secondary"
        className="mt-8"
      >
        Get In Touch
      </Button>
      </Link>

    </section>
  );
}