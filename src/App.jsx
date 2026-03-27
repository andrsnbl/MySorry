import React, { useState, useEffect } from 'react';
import './App.css';

const ApologyCard = () => {
  const [isForgiven, setIsForgiven] = useState(false);
  const [sparkles, setSparkles] = useState([]);

  const handleForgive = (e) => {
    if (isForgiven) return;
    
    setIsForgiven(true);
    
    // Perbaikan: Sparkle sekarang relatif terhadap titik tengah layar, bukan posisi tombol absolut
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const newSparkles = Array.from({ length: 30 }).map((_, i) => ({
      id: Date.now() + i,
      x: centerX,
      y: centerY,
      targetX: (Math.random() - 0.5) * 250,
      targetY: (Math.random() - 1) * 200,
      emoji: ['❤️', '💖', '✨', '🌸', '💕'][Math.floor(Math.random() * 5)]
    }));

    setSparkles(newSparkles);
    setTimeout(() => setSparkles([]), 1000);
  };

  return (
    <div className="apology-card">
      {/* Layer Animasi Sparkle - Diperbaiki agar fixed di layar */}
      {sparkles.map(s => (
        <span 
          key={s.id} 
          className="sparkle-effect" 
          style={{ 
            '--sparkle-x': `${s.x}px`, 
            '--sparkle-y': `${s.y}px`, 
            '--target-x': `${s.targetX}px`, 
            '--target-y': `${s.targetY}px` 
          }}
        >
          {s.emoji}
        </span>
      ))}

      {/* Bagian Header - Kotak Merah Muda */}
      <div className="card-header">
        <div className="avatar-icon">🐣💌</div>
        <h1 className="main-title">Maafin Aku, Sayang ❤️</h1>
        <p className="subtitle">Untuk seseorang yang paling berharga</p>
      </div>

      {/* Bagian Body - Kotak Putih */}
      <div className="card-body">
        <div className="message-box">
          <p className="main-text">
            <span className="pulse-heart">💔</span> Aku minta maaf ya atas kesalahanku. <br />
            Aku janji bakal berusaha lebih baik lagi. 
            <span className="pulse-heart">🥺</span>
          </p>
          <p className="sub-quote">
            "Tanpamu, duniaku terasa kurang lengkap."
          </p>
        </div>

        {!isForgiven ? (
          <div className="action-section">
            <button className="btn-primary" onClick={handleForgive}>
              💝 Sentuh Untuk Memaafkan 💝
            </button>
            <div className="hint-text">
              🌸 Klik tombol di atas untuk mengobati hatiku 🌸
            </div>
          </div>
        ) : (
          <div className="success-message">
            <h3 className="success-title">✨ AKU MEMAAFKANMU ✨</h3>
            <p className="success-subtitle">Kita tetap bersama, sayang. Aku sayang kamu 💕</p>
            <div className="love-emoji-row">❤️🐻‍❄️❤️</div>
            <div className="footer-note-final">
               💖 Terima kasih sudah memaafkan aku 💖
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const App = () => {
  const [bgHearts, setBgHearts] = useState([]);

  useEffect(() => {
    // Membuat elemen hati melayang di background (25 hati)
    const hearts = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + '%',
      duration: 6 + Math.random() * 10 + 's',
      delay: Math.random() * 5 + 's',
      size: 15 + Math.random() * 20 + 'px'
    }));
    setBgHearts(hearts);
  }, []);

  return (
    <div className="main-wrapper">
      {/* Background Animasi Hati */}
      <div className="floating-hearts-bg">
        {bgHearts.map(h => (
          <span key={h.id} style={{ 
            left: h.left, 
            animationDuration: h.duration, 
            animationDelay: h.delay, 
            fontSize: h.size 
          }}>❤️</span>
        ))}
      </div>
      <ApologyCard />
    </div>
  );
};

export default App;