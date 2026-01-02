import { FaBug, FaLaptopCode, FaTools } from 'react-icons/fa';

const Services = () => {
  const serviceList = [
    {
      icon: <FaTools />,
      title: 'IT Support',
      desc: 'IT Support with hands-on experience in basic hardware and software troubleshooting, network configuration, and system installation. Familiar with TCP/IP, VLAN, and basic networking concepts through practice using Cisco Packet Tracer.',
    },
    {
      icon: <FaBug />,
      title: 'Quality Assurance (QA)',
      desc: 'Ensuring software quality through manual testing, test case creation, functional testing, and bug reporting.',
    },
    {
      icon: <FaLaptopCode />,
      title: 'Frontend Development',
      desc: 'Creating attractive and responsive interfaces using HTML, CSS, JavaScript, and React.',
    },
  ];

  return (
    <section className="my-16" id="services">
      <h2 className="text-4xl font-bold text-center mb-12">
        My <span className="text-blue-500">Services</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-8 px-4 md:px-16">
        {serviceList.map((service, index) => (
          <div key={index} className="p-6 border rounded-lg shadow hover:shadow-lg transition text-center">
            <div className="text-4xl text-blue-500 mb-4">{service.icon}</div>

            <h3 className="text-2xl font-semibold mb-2">{service.title}</h3>

            <p className="text-gray-700">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
