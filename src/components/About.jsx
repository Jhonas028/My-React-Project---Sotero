import aboutHome from "../assets/images/about-home.webp";

const checkItems = [
  "10+ years combined industry experience",
  "50+ successful projects delivered",
  "98% client satisfaction rate",
];

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2563eb"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-check shrink-0"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const About = () => {
  return (
    <section id="about" className="py-12 md:py-20">
      <div className="container">
        <div className="grid grid-cols-1 gap-12 items-center lg:grid-cols-2">
          {/* Image */}
          <img
            className="rounded-xl shadow-md object-cover w-full"
            src={aboutHome}
            alt="2 people working together"
          />

          {/* Details */}
          <div>
            <h2 className="title">About our company</h2>
            <p className="mb-6">
              Founded in 2025, we help businesses transform their ideas into
              reality through cutting-edge technology and expert consulting
              services. Our team of 50+ professionals delivers measurable
              results.
            </p>

            <ul className="mb-6">
              {checkItems.map((item, index) => (
                <li key={index} className="flex items-center gap-3 mb-3">
                  <CheckIcon />
                  <p>{item}</p>
                </li>
              ))}
            </ul>

            <a href="#" className="btn btn--blue">
              Learn more About Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
