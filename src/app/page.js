"use client";
import Image from "next/image";
import styles from "./page.module.css";
import { useEffect, useRef } from 'react';
import Lenis from "lenis";


function Home() {
  const lenis = useRef(null);

  useEffect(() => {
    // Initialize Lenis
    lenis.current = new Lenis({
      duration: 0.6, // Control the duration of the scroll
      easing: (t) => 1 - Math.pow(1 - t, 3), // Cubic easing for smooth stop
      smooth: true,
      smoothTouch: true, // Enable smooth scrolling on touch devices
    });

    const animate = (time) => {
      lenis.current.raf(time);
      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);

    // Cleanup on unmount
    return () => {
      lenis.current.destroy();
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    lenis.current.scrollTo(element);
  };

  
  return (
    <div className="App">
    <nav>
      <button onClick={() => scrollToSection('section1')}>Section 1</button>
      <button onClick={() => scrollToSection('section2')}>Section 2</button>
      <button onClick={() => scrollToSection('section3')}>Section 3</button>
    </nav>
    <div id="section1" className="section">
      <h2>Section 1</h2>
      <p>Content for Section 1...</p>
    </div>
    <div id="section2" className="section">
      <h2>Section 2</h2>
      <p>Content for Section 2...</p>
    </div>
    <div id="section3" className="section">
      <h2>Section 3</h2>
      <p>Content for Section 3...</p>
    </div>
    <style>{`
      body {
  margin: 0;
  font-family: Arial, sans-serif;
  overflow: hidden; /* Prevent default browser scroll behavior */
}

nav {
  position: fixed;
  top: 0;
  width: 100%;
  background-color: #333;
  padding: 1rem;
  text-align: center;
  z-index: 10;
}

nav button {
  color: white;
  background-color: #444;
  border: none;
  padding: 0.5rem 1rem;
  margin: 0 0.5rem;
  cursor: pointer;
  border-radius: 5px;
  transition: background-color 0.3s;
}

nav button:hover {
  background-color: #555;
}

.section {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(45deg, #6b5b95, #feb236);
  color: white;
  text-align: center;
  font-size: 1.5rem;
}

.section:nth-child(even) {
  background: linear-gradient(45deg, #88d8b0, #f7cac9);
}
    `}</style>
  </div>
   
    
  );
}

export default Home;
