import './App.css'
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner.tsx";
import Projects from "./components/Projects.tsx";
import About from "./components/About.tsx";

function App() {
  return (
      <>
        <Header />

          <main>
              <HeroBanner />
              <Projects />
              <About />
          </main>
      </>
  )
}

export default App
