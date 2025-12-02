import Navbar from "./menu/Navigasi";
import Home from "./content/Home";
import AboutMe from "./content/AboutMe";
import Projects from "./content/Projects";


export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased">
      <Navbar />

      {/* Main content wrapper */}
      <main className="pt-16">
        <section id="home" className="min-h-screen">
          <Home />
          <div className="">
            <AboutMe/>
          </div>
        </section>

        <section id="projects" className="min-h-screen">
          <Projects/>          
        </section>

        <section id="contact" className="min-h-screen">
          {/* Contact content */}
        </section>
      </main>
    </div>
  );
}
