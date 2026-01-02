// src/components/Home.tsx
const Home = () => {
  return (
    <section className="home min-h-screen flex items-center justify-center">
      <div className="home-content text-center">
        <h3 className="text-2xl">Hello, It's Me</h3>
        <h1 className="text-5xl font-bold">M Riandi Raihan</h1>
        <h3 className="text-xl">
          And I am a <span className="text-blue-500">Student</span>
        </h3>
        <p>I am a informatic engineering student</p>
        <div className="home-sci flex justify-center gap-4 mt-4">
          <a href="#">
            <i className="bx bxl-instagram text-2xl"></i>
          </a>
          <a href="#">
            <i className="bx bxl-whatsapp text-2xl"></i>
          </a>
          <a href="#">
            <i className="bx bxl-tiktok text-2xl"></i>
          </a>
          <a href="#">
            <i className="bx bxl-linkedin text-2xl"></i>
          </a>
        </div>
        <a href="#contact" className="btn-box mt-6 inline-block px-6 py-2 bg-blue-500 text-white rounded">
          More About Me
        </a>
      </div>
      <span className="home-imgHover"></span>
    </section>
  );
};

export default Home;
