// src/components/Contact.tsx
import React from 'react';

const Contact = () => {
  return (
    <section className="my-16 px-4 md:px-16" id="contact">
      <h2 className="text-4xl font-bold text-center mb-12">
        Contact <span className="text-blue-500">Me</span>
      </h2>
      <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-8">
        {/* Contact Info */}
        <div className="flex-1 space-y-4">
          <h4 className="text-xl font-semibold">Let's work together</h4>
          <p>If you have any questions, suggestions, or want to collaborate, feel free to contact me through the form or my social links. I’ll respond as soon as possible.</p>
          <ul className="space-y-2">
            <li>
              <i className="bx bxs-send"></i> m.riandiraihan19@gmail.com
            </li>
            <li>
              <i className="bx bxs-phone"></i> +62 818-0920-8710
            </li>
          </ul>
          <div className="flex space-x-4 mt-4">
            <a href="https://www.instagram.com/">
              <i className="bx bxl-instagram text-2xl"></i>
            </a>
            <a href="https://wa.me/+6281809208710">
              <i className="bx bxl-whatsapp text-2xl"></i>
            </a>
            <a href="https://www.tiktok.com/">
              <i className="bx bxl-tiktok text-2xl"></i>
            </a>
            <a href="https://www.linkedin.com/">
              <i className="bx bxl-linkedin text-2xl"></i>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="flex-1">
          <form className="flex flex-col gap-4">
            <input type="text" placeholder="Enter Your Name" className="p-3 border rounded" required />
            <input type="email" placeholder="Enter Your Email" className="p-3 border rounded" required />
            <input type="text" placeholder="Enter Your Subject" className="p-3 border rounded" />
            <textarea placeholder="Enter Your Message" className="p-3 border rounded h-32" required></textarea>
            <button type="submit" className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
