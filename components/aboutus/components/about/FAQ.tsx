import Reveal from "@/components/aboutus/components/ui/Reveal";
import Accordion from "@/components/aboutus/components/ui/Accordion";
import { faqs } from "@/lib/data";

export default function FAQ() {
  return (
    <section id="faq" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <Reveal className="text-center">
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.25em] text-secondary">जानकारी</span>
          <h2 className="mt-4 font-deva text-3xl font-bold text-ink lg:text-4xl">अक्सर पूछे जाने वाले प्रश्न</h2>
        </Reveal>

        <div className="mt-14">
          <Accordion items={faqs.map((f) => ({ question: f.question, answer: f.answer }))} />
        </div>
      </div>
    </section>
  );
}
