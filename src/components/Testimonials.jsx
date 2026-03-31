import { useState } from "react";
import testimonial1 from "../assets/images/testimonials-1.webp";
import testimonial2 from "../assets/images/testimonials-2.webp";
import testimonial3 from "../assets/images/testimonials-3.webp";

const testimonials = [
  {
    id: 1,
    image: testimonial1,
    alt: "Sarah Johnson",
    quote:
      "The team delivered our project ahead of schedule with exceptional quality. Our online sales increased by 120% within three months!",
    name: "Sarah Johnson",
    role: "Marketing Director, TechCorp",
  },
  {
    id: 2,
    image: testimonial2,
    alt: "Michael Chen",
    quote:
      "From design to deployment, their attention to detail was impressive. They became true partners in our digital transformation journey.",
    name: "Michael Chen",
    role: "CEO, StartupHub",
  },
  {
    id: 3,
    image: testimonial3,
    alt: "Emma Rodriguez",
    quote:
      "Their SEO strategy tripled our organic traffic in 6 months. We've seen a dramatic improvement in lead quality and conversion rates.",
    name: "Emma Rodriguez",
    role: "CMO, GrowthSolutions",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  const next = () =>
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));

  const active = testimonials[current];

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="title text-center">Client Testimonials</h2>

        <div className="max-w-3xl mx-auto">
          {/* Slider */}
          <div className="relative">
            {/* Testimonial Item */}
            <div className="testimonialItem">
              <img src={active.image} alt={active.alt} />
              <p>"{active.quote}"</p>
              <h6>{active.name}</h6>
              <small>{active.role}</small>
            </div>

            {/* Prev Button */}
            <button
              onClick={prev}
              className="absolute top-1/2 -left-5 -translate-y-1/2 z-30 shadow-md w-10 h-10 rounded-full bg-white text-black/90 text-2xl cursor-pointer"
              aria-label="Previous testimonial"
            >
              &lt;
            </button>

            {/* Next Button */}
            <button
              onClick={next}
              className="absolute top-1/2 -right-5 -translate-y-1/2 z-30 shadow-md w-10 h-10 rounded-full bg-white text-black/90 text-2xl cursor-pointer"
              aria-label="Next testimonial"
            >
              &gt;
            </button>
          </div>

          {/* Dot Navigation */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                  index === current ? "bg-blue-600" : "bg-gray-300"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
