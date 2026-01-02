import React from 'react';

const Portfolio = () => {
  const projects = [
    {
      title: 'IT Support & Networking (Cisco NetAcad)',
      description: `Completed hands-on networking practice using Cisco Packet Tracer.
                    Configured basic network topology, IP addressing, and VLAN.
                    Performed troubleshooting on connectivity issues.
                    Applied TCP/IP fundamentals and network device configuration.`,
      img: 'https://plus.unsplash.com/premium_vector-1682309080127-19d3a6214a17?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      link: '#contact',
    },
    {
      title: 'Frontend Project',
      description: 'Website interaktif dan responsif dengan HTML, CSS, JavaScript, dan React.',
      img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f',
      link: '#contact',
    },
    {
      title: 'Manual QA Testing',
      description: `Performed manual testing on a personal portfolio website.
                    Created test cases and bug reports.
                    Tested navigation, UI components, responsiveness, and form validation.`,
      img: 'https://img.freepik.com/free-vector/quality-control-concept-illustration_114360-7306.jpg',
      link: '#contact',
    },
  ];

  return (
    <section className="my-16" id="portfolio">
      <h2 className="text-4xl font-bold text-center mb-12">
        Latest <span className="text-blue-500">Projects</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-8 px-4 md:px-16">
        {projects.map((project, index) => (
          <div key={index} className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition">
            <img src={project.img} alt={project.title} className="w-full h-64 object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-70 text-white opacity-0 group-hover:opacity-100 transition flex flex-col justify-center items-center p-4 text-center">
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="mb-4">{project.description}</p>
              <a href={project.link} className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600 transition">
                See Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
