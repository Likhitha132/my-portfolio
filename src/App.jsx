import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Research from "./components/Research";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
    return (
        <> {/*react fragment: groups multiple elements without adding an unncessary HTML container */}
            <Navbar />

            <main>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Skills />
                <Education />
                <Research />
                <Contact />
            </main>

            <Footer />
        </>
        
    );
}

export default App;