
import { useEffect, useRef, useState } from "react";
import heroImage from "./../assets/images/hero.jpg";
import heroVideo from "./../assets/videos/hero.mp4";
import "../styles/Hero.css";

function Hero() {
  const [showVideo, setShowVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowVideo(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showVideo || !videoReady) return;

    const video = videoRef.current;
    if (!video) return;

    video.play().catch(() => {
      setShowVideo(false);
    });
  }, [showVideo, videoReady]);

  return (
    <section className="hero">
      <img
        src={heroImage}
        alt="La Maison Libanaise"
        className="hero-image"
        fetchPriority="high"
      />

      <video
        ref={videoRef}
        className={`hero-video ${
          showVideo && videoReady ? "hero-video-visible" : ""
        }`}
        src={heroVideo}
        muted
        playsInline
        loop
        preload="metadata"
        onCanPlay={() => setVideoReady(true)}
        aria-hidden="true"
      />

      <div className="hero-overlay">
        <h1>La Maison Libanaise</h1>
        <p>Notre Maison, Votre Table</p>
      </div>
    </section>
  );
}

export default Hero;
