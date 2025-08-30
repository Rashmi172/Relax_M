import { useEffect, useRef } from "react";
import './About.css';

// Import images using your '@' alias
import storyImage from "@assets/images/About/about-story-image.681Z.png";
import mainBannerImage from "@assets/images/About/mainl.png";
import salonChic from "@assets/images/About/salon-chic.jpeg";
import salonGrooming from "@assets/images/About/salon-grooming.jpeg";
import salonColoring from "@assets/images/About/salon-coloring.jpeg";

// Text Scramble Animation Class
class TextScramble {
  constructor(el) { this.el = el; this.chars = "!<>-_\\/[]{}—=+*^?#_"; this.update = this.update.bind(this); }
  setText(newText) { const oldText = this.el.innerText, length = Math.max(oldText.length, newText.length); const promise = new Promise((resolve) => (this.resolve = resolve)); this.queue = []; for (let i = 0; i < length; i++) { const from = oldText[i] || "", to = newText[i] || "", start = Math.floor(Math.random() * 40); const end = start + Math.floor(Math.random() * 40); this.queue.push({ from, to, start, end }); } cancelAnimationFrame(this.frameRequest); this.frame = 0; this.update(); return promise; }
  update() { let output = "", complete = 0; for (let i = 0, n = this.queue.length; i < n; i++) { let { from, to, start, end, char } = this.queue[i]; if (this.frame >= end) { complete++; output += to; } else if (this.frame >= start) { if (!char || Math.random() < 0.28) { char = this.randomChar(); this.queue[i].char = char; } output += `<span class="scramble-char">${char}</span>`; } else { output += from; } } this.el.innerHTML = output; if (complete === this.queue.length) { this.resolve(); } else { this.frameRequest = requestAnimationFrame(this.update); this.frame++; } }
  randomChar() { return this.chars[Math.floor(Math.random() * this.chars.length)]; }
}

export default function About() {
  const heroTitleRef = useRef(null);

  // useEffect for the Text Scramble animation
  useEffect(() => {
    if (heroTitleRef.current) {
      const scrambler = new TextScramble(heroTitleRef.current);
      setTimeout(() => {
        scrambler.setText(heroTitleRef.current.getAttribute("data-value"));
      }, 500);
    }
  }, []);

  return (
    <>
      <header id="page-header" style={{
        backgroundImage: `url(${mainBannerImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "80px 0",
        color: "#fff"
      }}>
        <div className="header-content container" style={{
          background: "rgba(24, 23, 24, 0.7)",
          borderRadius: "16px",
          padding: "40px 24px",
          textAlign: "center"
        }}>
          <h1 ref={heroTitleRef} data-value="EMPOWERING BEAUTY"></h1>
          <p style={{ fontSize: "1.2rem", marginTop: "1rem", color: "#1b1919ff" }}>
            Discover the story, vision, and the passionate team dedicated to revolutionizing the beauty industry through technology.
          </p>
        </div>
      </header>

      <main>
        {/* OUR STORY SECTION */}
        <section className="section" style={{backgroundColor:""}} >
          <div className="container">
            <div className="row g-5 align-items-center">
              <div className="col-lg-6">
                <div className="story-image">
                  <img 
                    src={storyImage} 
                    alt="A relaxing salon environment"
                    style={{ width: "100%", borderRadius: "12px", display: "block" }} 
                  />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="story-text">
                  <h3 style={{ color: "#222" }}>Born from a simple idea: beauty care should be effortless.</h3>
                  <p style={{ color: "#222" }}>
                    Relax Mode was born from a simple frustration: the salon experience was anything but relaxing. We witnessed the chaos of unpredictable wait times and manual booking errors. We knew there had to be a better way—to bring peace of mind to customers and empower salons with the technology they deserve.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SALON SHOWCASE SECTION */}
        <section className="section section-alt" style={{ background: "#f7f5f1", color: "#222", padding: "60px 0" }}>
          <div className="container">
            <div className="section-heading" style={{ textAlign: "center", marginBottom: "2.5rem" }}>
              <h2 style={{ color: "#222" }}>Experience Our Partner Salons</h2>
              <p style={{ color: "#222" }}>A curated network of top-tier beauty and grooming professionals.</p>
            </div>
            <div className="row g-4">
              <div className="col-lg-4 col-md-6">
                <div className="salon-card" style={{ background: "#fff", borderRadius: "12px", padding: "24px", textAlign: "center" }}>
                  <img 
                    src={salonChic} 
                    alt="Modern hair salon interior"
                    style={{ width: "100%", borderRadius: "8px", marginBottom: "1rem", display: "block" }}
                  />
                  <h4 style={{ color: "#222" }}>Chic Styling</h4>
                  <p style={{ color: "#222" }}>Experience the latest trends in a state-of-the-art environment.</p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="salon-card" style={{ background: "#fff", borderRadius: "12px", padding: "24px", textAlign: "center" }}>
                  <img 
                    src={salonGrooming} 
                    alt="Barbershop with classic decor"
                    style={{ width: "100%", borderRadius: "8px", marginBottom: "1rem", display: "block" }}
                  />
                  <h4 style={{ color: "#222" }}>Men's Grooming</h4>
                  <p style={{ color: "#222" }}>Precision cuts and shaves for the modern gentleman.</p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="salon-card" style={{ background: "#fff", borderRadius: "12px", padding: "24px", textAlign: "center" }}>
                  <img 
                    src={salonColoring} 
                    alt="Stylist working on a client's hair"
                    style={{ width: "100%", borderRadius: "8px", marginBottom: "1rem", display: "block" }}
                  />
                  <h4 style={{ color: "#222" }}>Expert Coloring</h4>
                  <p style={{ color: "#222" }}>From subtle highlights to bold transformations by master colorists.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}