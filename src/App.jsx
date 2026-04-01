import React, { useRef, useState, useCallback } from 'react';

function App() {
  const helpRef = useRef(null);
  const [transitionState, setTransitionState] = useState('idle');

  const scrollToHelp = useCallback(() => {
    if (transitionState !== 'idle') return;

    // 1. Clouds rise up from bottom to cover the screen
    setTransitionState('covering');
    
    setTimeout(() => {
      // 2. Fully covered — scroll instantly while hidden
      helpRef.current?.scrollIntoView({ behavior: 'auto' });
      setTransitionState('covered');
      
      // Hold clouds on screen for 1 second
      setTimeout(() => {
        // 3. Clouds part open to reveal help section
        setTransitionState('opening');
        
        // 4. Go back to idle after opening animation finishes
        setTimeout(() => {
          setTransitionState('idle');
        }, 1800);

      }, 1000); 
    }, 1000);
  }, [transitionState]);

  return (
    <div className="main-wrapper">
      <div className="app-container">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="background-video"
        >
          <source src="/background.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="overlay">
          <div className="hero-content">
            <div className="hero-badge animate-fade-up">
              <span className="badge-new">New</span>
              <span className="badge-text">First Commercial Flight to Mars 2026</span>
            </div>
            
            <h1 className="hero-title animate-fade-up delay-1">
              <span className="line-break">Giving Every Hand</span>
              <span className="line-break">a Voice.</span>
            </h1>
            
            <p className="hero-subtitle animate-fade-up delay-2">
              Breaking communication barriers for 63 lakh+ individuals with real-time Indian Sign Language translation. No apps, no hardware—just your browser.
            </p>
            
            <div className="hero-buttons animate-fade-up delay-3">
              <button className="btn-glass">Try Now <span className="arrow">↗</span></button>
              <button className="btn-text" onClick={scrollToHelp}>Help <span className="play-icon">▷</span></button>
            </div>
          </div>
        </div>
      </div>

      <div className="help-section" ref={helpRef}>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="help-background-video"
        >
          <source src="/abj.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Cloud Transition Overlay */}
      {transitionState !== 'idle' && (
        <div className={`cloud-overlay ${transitionState}`}>
          {/* Row 1 — bottom clouds, arrive first */}
          <div className="cld cld-1"></div>
          <div className="cld cld-2"></div>
          <div className="cld cld-3"></div>
          {/* Row 2 — middle */}
          <div className="cld cld-4"></div>
          <div className="cld cld-5"></div>
          <div className="cld cld-6"></div>
          {/* Row 3 — top clouds, arrive last */}
          <div className="cld cld-7"></div>
          <div className="cld cld-8"></div>
        </div>
      )}
    </div>
  );
}

export default App;
