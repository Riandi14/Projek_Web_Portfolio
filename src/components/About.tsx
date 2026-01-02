import MyFoto from '../assets/MyFoto.jpeg';

const About = () => {
  return (
    <section id="about" className="min-h-screen flex flex-col md:flex-row items-center justify-center p-8 bg-gray-900 text-white">
      {/* Image */}
      <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
        <img src={MyFoto} alt="M Riandi Raihan" className="w-64 h-64 object-cover rounded-full border-4 border-blue-500" />
      </div>

      {/* Text */}
      <div className="md:w-1/2 md:pl-12">
        <h2 className="text-4xl font-bold mb-4">
          About <span className="text-blue-500">Me</span>
        </h2>
        <h4 className="text-xl font-semibold mb-4">M Riandi Raihan</h4>
        <p className="mb-6 leading-relaxed">
          I am a 21 year old active 5th semester Informatics student at Universitas Widyatama, passionate about IT and software development. With skills in Frontend Development and Quality Assurance (QA), I have hands-on experience in web
          technologies including HTML, CSS, Bootstrap, and JavaScript. I excel at analyzing problems, optimizing workflows, and delivering small to medium-scale projects efficiently. Always eager to learn and grow, I aim to contribute
          effectively in dynamic IT environments while honing my technical and creative abilities.
        </p>
        <a href="#contact" className="px-6 py-3 bg-blue-500 rounded-md hover:bg-blue-600 transition">
          More About Me
        </a>
      </div>
    </section>
  );
};

export default About;
