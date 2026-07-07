import React, { useState, useEffect } from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";



const SplashScreen = ({ onDone }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 3000;
    const raf = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);
      if (pct < 100) {
        requestAnimationFrame(raf);
      } else {
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(onDone, 600);
        }, 200);
      }
    };
    requestAnimationFrame(raf);
  }, [onDone]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(125deg, #f0fdf4 0%, #e8f5e8 100%)",
        transition: "opacity 0.6s ease",
        opacity: fadeOut ? 0 : 1,
        pointerEvents: fadeOut ? "none" : "auto",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Grand+Hotel&family=Josefin+Sans:ital,wght@0,100..700;1,100..700&family=Playwrite+GB+S+Guides:ital@0;1&family=Quicksand:wght@300..700&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');

        @keyframes splashPulse { 0%,100%{transform:scale(1);filter:drop-shadow(0 0 20px rgba(46,139,86,0.4));} 50%{transform:scale(1.08);filter:drop-shadow(0 0 40px rgba(46,139,86,0.7));} }
        @keyframes splashFloat { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-12px);} }
        @keyframes splashFadeIn { from{opacity:0;transform:translateY(20px);} to{opacity:1;transform:translateY(0);} }
        @keyframes splashSubFade { from{opacity:0;} to{opacity:1;} }
        @keyframes shimmer { 0%{background-position:-200% center;} 100%{background-position:200% center;} }
        @keyframes orbFloat1 { 0%,100%{transform:translate(0,0) scale(1);} 33%{transform:translate(30px,-20px) scale(1.1);} 66%{transform:translate(-20px,10px) scale(0.95);} }
        @keyframes orbFloat2 { 0%,100%{transform:translate(0,0) scale(1);} 33%{transform:translate(-25px,15px) scale(0.9);} 66%{transform:translate(20px,-25px) scale(1.05);} }
        @keyframes dotBounce { 0%,80%,100%{transform:translateY(0);opacity:0.4;} 40%{transform:translateY(-10px);opacity:1;} }
      `}</style>

      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(46,139,86,0.1) 0%, transparent 70%)",
          top: "10%",
          left: "20%",
          animation: "orbFloat1 8s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%)",
          bottom: "15%",
          right: "15%",
          animation: "orbFloat2 10s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          animation: "splashPulse 2s ease-in-out infinite, splashFloat 3s ease-in-out infinite",
        }}
      >
        <ShoppingCartIcon
          style={{
            fontSize: 100,
            color: "#2e8b57",
            filter: "drop-shadow(0 0 24px rgba(46,139,86,0.5))",
          }}
        />
      </div>

      <div
        style={{
          marginTop: 24,
          fontSize: 42,
          fontWeight: 900,
          letterSpacing: -1,
          background: "linear-gradient(90deg, #f5a623, #2e8b57, #49c77a, #f5a623)",
          backgroundSize: "200% auto",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          animation: "splashFadeIn 0.6s ease 0.2s both, shimmer 3s linear infinite",
          fontFamily: "'Josefin Sans', 'Playwrite GB S Guides', 'Grand Hotel', 'Quicksand', 'Roboto', sans-serif",
        }}
      >
        GroceryMart
      </div>

      <div
        style={{
          marginTop: 10,
          fontSize: 15,
          color: "#5a8f4a",
          fontWeight: 500,
          letterSpacing: 1.5,
          textTransform: "uppercase",
          animation: "splashSubFade 0.6s ease 0.5s both",
          fontFamily: "'Quicksand', 'Roboto', sans-serif",
        }}
      >
        Fresh from Nature 🌱
      </div>

      <div
        style={{
          marginTop: 48,
          width: 220,
          height: 4,
          background: "rgba(46,139,86,0.2)",
          borderRadius: 99,
          overflow: "hidden",
          animation: "splashSubFade 0.4s ease 0.4s both",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: "linear-gradient(90deg, #f5a623, #2e8b57)",
            borderRadius: 99,
            transition: "width 0.05s linear",
            boxShadow: "0 0 10px rgba(46,139,86,0.6)",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          gap: 8,
          marginTop: 20,
          animation: "splashSubFade 0.4s ease 0.6s both",
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#2e8b57",
              animation: `dotBounce 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>

      <div
        style={{
          marginTop: 16,
          fontSize: 12,
          color: "#8ba888",
          letterSpacing: 1,
          animation: "splashSubFade 0.4s ease 0.7s both",
          fontFamily: "'Quicksand', 'Roboto', sans-serif",
        }}
      >
        Loading fresh products...
      </div>
    </div>
  );
};

export default SplashScreen;