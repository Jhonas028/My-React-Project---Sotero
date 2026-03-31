import { useState } from "react";

const MapPinIcon = () => (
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
    className="lucide lucide-map-pin shrink-0"
  >
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = () => (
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
    className="lucide lucide-phone shrink-0"
  >
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  </svg>
);

const MailIcon = () => (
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
    className="lucide lucide-mail shrink-0"
  >
    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
    <rect x="2" y="4" width="20" height="16" rx="2" />
  </svg>
);

const businessHours = [
  { day: "Monday - Friday", hours: "9:00 AM - 2:00 PM" },
  { day: "Saturday", hours: "10:00 AM - 2:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

const GIT = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here
  };

  return (
    <section
      id="contact"
      className="py-12 text-black/80 dark:text-white md:py-20"
    >
      <div className="container mx-auto px-4">
        <h2 className="title text-center">Get in Touch</h2>

        <div className="flex flex-col gap-10 mt-12 md:flex-row">
          {/* LEFT — Office Details */}
          <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl h-fit md:w-1/2">
            <h5 className="mb-4">Our Office</h5>

            {/* Address */}
            <ul className="contactDetail">
              <li>
                <MapPinIcon />
              </li>
              <li>
                <h6>Address</h6>
                <p>123 Business Avenue</p>
                <p>San Francisco, CA 94107</p>
              </li>
            </ul>

            {/* Phone */}
            <ul className="contactDetail">
              <li>
                <PhoneIcon />
              </li>
              <li>
                <h6>Phone</h6>
                <p>+1 (555) 123-4567</p>
              </li>
            </ul>

            {/* Email */}
            <ul className="contactDetail">
              <li>
                <MailIcon />
              </li>
              <li>
                <h6>Email</h6>
                <p>hello@myapp.com</p>
              </li>
            </ul>

            {/* Business Hours */}
            <h6 className="mb-4">Business Hours</h6>
            {businessHours.map((item) => (
              <ul key={item.day} className="contactHours">
                <li>
                  <p>{item.day}</p>
                </li>
                <li>
                  <p>{item.hours}</p>
                </li>
              </ul>
            ))}
          </div>

          {/* RIGHT — Contact Form */}
          <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl h-fit md:w-1/2">
            <form onSubmit={handleSubmit}>
              {/* Full Name */}
              <div>
                <label htmlFor="fullname">Fullname</label>
                <input
                  id="fullname"
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn btn--blue w-full">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GIT;
