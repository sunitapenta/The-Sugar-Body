"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger, useGSAP);




function Animation() {
 
    const sectionRef = useRef(null);
    const videoRef = useRef(null);
  
    useEffect(() => {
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
    }, []);
  

  return (
    <>
      <style jsx>{`
        .container{display:flex;flex-direction:row;gap:0 40px;margin-top:50px;min-height:100vh;position:relative}
        .left-column{width:30vw;padding:20px 50px}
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
          .container{flex-direction:column}
          .left-column, .right-panel{width:100vw}
          .left-column{padding:20px 0}
          .slideCont{padding:20px;margin-top:30vh;background:#fff;z-index:5;position:relative;height:100%;box-shadow:0px 0px 10px 5px #eee}
          
          }
      `}</style>

      <div className="container">
          <section className="left-column" ref={sectionRef}>
            <div className="slideCont">
                <h2>The Mouth</h2>
                <p>The potential issues from added sugars start in your mouth. Certain bacteria break sugars down and produce acids, which can erode your tooth enamel.</p>
                <p>Saliva can neutralize these acids, but constant sugar consumption keeps acid levels high, increasing your risk for cavities.</p>
                <p>Sugary drinks can also alter your mouth's microbiome, leading to more acid-producing bacteria.</p>
            </div>
            <div className="slideCont">
                <h2>The Gut</h2>
                <p>In the small intestine, sugars are broken down into glucose and fructose.</p>
                <p>Some people struggle to absorb fructose, leading to fermentation by gut bacteria, causing bloating and discomfort.</p>
                <p>This may contribute to IBS symptoms in both children and adults.</p>
            </div>
            <div className="slideCont">
                <h2>The Pancreas</h2>
                <p>The pancreas releases insulin to help glucose enter cells.</p>
                <p>Too much added sugar can lead to insulin resistance, a precursor to Type 2 diabetes.</p>
            </div>
            <div className="slideCont">
                <h2>The Brain</h2>
                <p>Glucose fuels the brain, but sugar spikes and crashes can leave you tired and craving more.</p>
                <p>Sugar triggers dopamine release, reinforcing cravings and habitual consumption.</p>
            </div>
            <div className="slideCont">
                <h2>The Liver</h2>
                <p>Excess sugar, especially fructose, is converted into fat by the liver.</p>
                <p>This may lead to MASLD, a growing cause of liver transplants.</p>
            </div>
            <div className="slideCont">
                <h2>Fat Storage</h2>
                <p>Sugary drinks provide liquid calories that don't satisfy hunger, leading to overconsumption.</p>
                <p>Fructose-derived fat may build up around abdominal organs, raising heart disease risk.</p>
            </div>
            <div className="slideCont">
                <h2>The Heart</h2>
                <p>Sugar raises blood pressure and bad cholesterol.</p>
                <p>Over time, this can clog blood vessels and raise heart disease risk.</p>
            </div>
            <div className="slideCont">
                <h2>The Joints</h2>
                <p>Fructose breakdown produces uric acid, which may build up in joints.</p>
                <p>This increases the risk of gout and joint inflammation.</p>
            </div>
          </section>

        <section className="right-panel" ref={videoRef}>
          <div className="vdoCont">
            <video
              id="video1"
              src="https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/1_teeth_v2-400w.mp4"
              autoPlay
              muted
              loop
              playsInline
              style={{ width: "100%", height: "auto" }}>
            </video>
          </div>
          <div className="vdoCont">
            <video
              id="video2"
              src="https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/3_gut-short-400w.mp4"
              autoPlay
              muted
              loop
              playsInline
              style={{ width: "100%", height: "auto" }}>
            </video>
          </div>
          <div className="vdoCont">
            <video
              id="video3"
              src="https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/8_pancreas_v2-400w.mp4"
              autoPlay
              muted
              loop
              playsInline
              style={{ width: "100%", height: "auto" }}>
            </video>
          </div>
          <div className="vdoCont">
            <video
              id="video4"
              src="https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/2_brain_v2-400w.mp4"
              autoPlay
              muted
              loop
              playsInline
              style={{ width: "100%", height: "auto" }}>
            </video>
          </div>
          <div className="vdoCont">
            <video
              id="video5"
              src="https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/4_liver_v2-400w.mp4"
              autoPlay
              muted
              loop
              playsInline
              style={{ width: "100%", height: "auto" }}>
            </video>
          </div>
          <div className="vdoCont">
            <video
              id="video6"
              src="https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/6_abdominal_v2-400w.mp4"
              autoPlay
              muted
              loop
              playsInline
              style={{ width: "100%", height: "auto" }}>
            </video>
          </div>
          <div className="vdoCont">
            <video
              id="video7"
              src="https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/5_heart-short-400w.mp4"
              autoPlay
              muted
              loop
              playsInline
              style={{ width: "100%", height: "auto" }}>
            </video>
          </div>
          <div className="vdoCont">
            <video
              id="video8"
              src="https://int.nyt.com/data/videotape/finished/2024/10/well-sugar/7_joint-short-400w.mp4"
              autoPlay
              muted
              loop
              playsInline
              style={{ width: "100%", height: "auto" }}>
            </video>
          </div>
        </section>
      </div>
    </>
  );
}

export default Animation;
