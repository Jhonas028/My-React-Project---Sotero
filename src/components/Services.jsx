import webDev from "../assets/images/card-icon-web-development.webp";
import uiUx from "../assets/images/card-icon-ui-ux-design.webp";
import seo from "../assets/images/card-icon-seo-optimization.webp";

const services = [
  {
    id: 1,
    icon: webDev,
    alt: "web development",
    title: "Web Development",
    description:
      "Custom websites built with modern frameworks like Next.js and React for optimal performance.",
    linkText: "View Packages →",
    href: "#",
  },
  {
    id: 2,
    icon: uiUx,
    alt: "ui/ux",
    title: "UI/UX Design",
    description:
      "Beautiful interfaces designed to convert visitors with strategic user experience flows.",
    linkText: "See Portfolio →",
    href: "#",
  },
  {
    id: 3,
    icon: seo,
    alt: "seo optimization",
    title: "SEO Optimization",
    description:
      "Increase your visibility on search engines with our data-driven SEO strategies.",
    linkText: "Get Audit →",
    href: "#",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="title">Our Web Services</h2>
          <p>
            Founded in 2025, we help businesses transform their ideas into
            reality through cutting-edge technology and expert consulting
            services. Our team of 50+ professionals delivers measurable results.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.id} className="card">
              <img src={service.icon} alt={service.alt} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href={service.href}>{service.linkText}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
