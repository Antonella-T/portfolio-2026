import './App.css'
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner.tsx";
import Projects from "./components/Projects.tsx";

function App() {
  return (
      <>
        <Header />

          <main>
              <HeroBanner />
              <Projects />
          </main>
      </>
  )
}

export default App
