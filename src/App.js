import React from 'react';
import Orb from './Orb'; // Imports the Orb component
import './App.css';     // Imports the CSS for the button and links

// This is the main application component.
function App() {
  return (
    <div className="app-container">
      {/* This div holds the animated orb background. */}
      <div className="orb-background">
        <Orb
          hoverIntensity={0.5}
          rotateOnHover={true}
          hue={220} // A blue-ish hue for the orb color
          forceHoverState={false}
        />
      </div>

      {/* This container holds the centered content (button, links). */}
      <div className="content-container">
        <button className="learn-more-btn">Learn more</button>
        <div className="links-wrapper">
          <a href="#">Contact</a>
          <a href="#">Inquire</a>
        </div>
      </div>
    </div>
  );
}

export default App;