import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Info from './components/Info';
import Contact from './components/Contact';

function App() {
    return (
        <div className="app">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Education />
                <Skills />
                <Projects />
                <Info />
                <Contact />
            </main>
            <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                <p>&copy; {new Date().getFullYear()} Priti Pansare. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;
