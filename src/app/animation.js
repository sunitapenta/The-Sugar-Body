"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);




function Animation() {
 
    const sectionRef = useRef(null);
    const videoRef = useRef(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
      if (typeof window !== "undefined") {
        setIsMobile(window.innerWidth <= 768);
      }
    }, []);
  
    useEffect(() => {
      if (isMobile) return; 

      {slidesData.map((slide, index) => (
        <div className="slideCont" key={index}>
          <h2>{slide.title}</h2>
          {slide.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          {isMobile && (
            <div className="vdoCont active">
              <video
                src={slide.video}
                autoPlay
                muted
                loop
                playsInline
                style={{ width: "100%", height: "auto" }}
              />
            </div>
          )}
        </div>
      ))}

      if (!sectionRef.current || !videoRef.current) return;
    
      const slides = sectionRef.current.querySelectorAll(".slideCont");
      const videos = videoRef.current.querySelectorAll(".vdoCont");
    
      const triggers = [];
    
      slides.forEach((slide, index) => {
        const video = videos[index];
        if (!video) return;
    
        const activate = () => {
          slides.forEach((s, i) => {
            s.classList.toggle("active", i === index);
          });
    
          videos.forEach((v, i) => {
            v.classList.toggle("active", i === index);
          });
        };
    
        const trigger = ScrollTrigger.create({
          trigger: slide,
          start: "top center",
          end: "bottom center",
          onEnter: activate,
          onEnterBack: activate,
        });
    
        triggers.push(trigger);
      });
    
      return () => {
        triggers.forEach(trigger => trigger.kill());
      };
    }, [isMobile]);

    
  return (
    <>
      <style jsx>{`
        .container{display:flex;flex-direction:row;gap:0 40px;margin-top:50px;min-height:100vh;position:relative}
        .left-column{width:50%;padding:20px 50px}
        .right-panel{width:50vw;padding:20px;display:flex;height:100vh;position:fixed;top:0;right:0;flex-direction:column;overflow: hidden;transform-origin:center top;transform:scale(1) translate(0px, 0%)}
        .slideCont{opacity: 0.5;transition: all 0.4s ease;margin-bottom:100px;height:80vh;display:flex;align-items:flex-start;flex-direction:column}
        .slideCont h2{color:#000;font-size:30px;line-height:40px}
        .slideCont p{color:#111;font-size:16px;line-height:24px;margin-bottom:20px}
        .vdoCont{position: absolute;top: 0;left: 0;width: 100%;height: 100%;opacity: 0;pointer-events: none;transition: opacity 0.5s ease;z-index: 0;will-change:transform}
        .slideCont.active{opacity: 1;transform: scale(1.02);}
        .vdoCont video {width: 100%;height: 100%;object-fit: cover;object-position:top;}
        .vdoCont.active {opacity: 1;pointer-events: auto;z-index: 1;transform: scale(1);}
        .vdoCont:last-child.active video{margin-top:-220px}

        @media screen and (max-width: 769px){
          .container{flex-direction:column;margin-top:0}
          .left-column{width:100vw;padding:0}
          .right-panel{display:none}
          .slideCont{padding:20px;background:#fff;z-index:5;position:relative;height:100%;margin-bottom:0;opacity:1}
          .vdoCont{position:relative;opacity:1}
          .vdoCont:last-child.active video{margin-top:0}
          }
      `}</style>

<div className="container">
        <section className="left-column" ref={sectionRef}>
          {/* Render slides */}
          {slidesData.map((slide, index) => (
            <div className="slideCont" key={index}>
              <h2>{slide.title}</h2>
              {slide.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {isMobile && (
                <div className="vdoCont active">
                  <video
                    src={slide.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ width: "100%", height: "auto" }}
                  />
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Only render video panel on desktop */}
        {!isMobile && (
          <section className="right-panel" ref={videoRef}>
            {slidesData.map((slide, index) => (
              <div className="vdoCont" key={index}>
                <video
                  src={slide.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
            ))}
          </section>
        )}
      </div>
    </>
  );
}

const slidesData = [
  {
    title: "The Mouth",
    paragraphs: [
      "The potential issues from added sugars start in your mouth. Certain bacteria break sugars down and produce acids, which can erode your tooth enamel.",
      "Saliva can neutralize these acids, but constant sugar consumption keeps acid levels high, increasing your risk for cavities.",
      "Sugary drinks can also alter your mouth's microbiome, leading to more acid-producing bacteria.",
    ],
    video:
      "https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/1_teeth_v2-400w.mp4",
  },
  {
    title: "The Gut",
    paragraphs: [
      "In the small intestine, sugars are broken down into glucose and fructose.",
      "Some people struggle to absorb fructose, leading to fermentation by gut bacteria, causing bloating and discomfort.",
      "This may contribute to IBS symptoms in both children and adults.",
    ],
    video:
      "https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/3_gut-short-400w.mp4",
  },
  {
    title: "The Pancreas",
    paragraphs: [
      "The pancreas releases insulin to help glucose enter cells.",
      "Too much added sugar can lead to insulin resistance, a precursor to Type 2 diabetes.",
    ],
    video:
      "https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/8_pancreas_v2-400w.mp4",
  },
  {
    title: "The Brain",
    paragraphs: [
      "Glucose fuels the brain, but sugar spikes and crashes can leave you tired and craving more.",
      "Sugar triggers dopamine release, reinforcing cravings and habitual consumption.",
    ],
    video:
      "https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/2_brain_v2-400w.mp4",
  },
  {
    title: "The Liver",
    paragraphs: [
      "Excess sugar, especially fructose, is converted into fat by the liver.",
      "This may lead to MASLD, a growing cause of liver transplants.",
    ],
    video:
      "https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/4_liver_v2-400w.mp4",
  },
  {
    title: "Fat Storage",
    paragraphs: [
      "Sugary drinks provide liquid calories that don't satisfy hunger, leading to overconsumption.",
      "Fructose-derived fat may build up around abdominal organs, raising heart disease risk.",
    ],
    video:
      "https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/6_abdominal_v2-400w.mp4",
  },
  {
    title: "The Heart",
    paragraphs: [
      "Sugar raises blood pressure and bad cholesterol.",
      "Over time, this can clog blood vessels and raise heart disease risk.",
    ],
    video:
      "https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/5_heart-short-400w.mp4",
  },
  {
    title: "The Joints",
    paragraphs: [
      "Fructose breakdown produces uric acid, which may build up in joints.",
      "This increases the risk of gout and joint inflammation.",
    ],
    video:
      "https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/7_joint-short-400w.mp4",
  }
]
     






export default Animation;
