import './App.css';
import "./styles/components/_info-grid.scss";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner.tsx";
import Projects from "./components/Projects.tsx";
import About from "./components/About.tsx";
import Skills from "./components/Skills.tsx";
import Contact from "./components/Contact.tsx";
import Footer from "./components/Footer.tsx";

function App() {
  return (
      <>
        <Header />

          <main>
              <HeroBanner />
              <Projects />
              <About />
              < div className="container info-grid">
                  <Skills />
                  <Contact />
              </div>
          </main>

          <Footer />
      </>
  )
}

export default App
