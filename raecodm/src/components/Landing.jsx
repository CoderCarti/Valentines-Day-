import React, { useState } from 'react';
import cat_gif from '../assets/cat_gif.gif';
import happy_cat from '../assets/yehey.gif'; 
import bouquet_img from '../assets/bouquet.gif'; 

const Landing = () => {
  const [stage, setStage] = useState(0);
  const [yesCount, setYesCount] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState({ top: '0px', left: '0px' });

  const videoId = "1GFpjG_5ZV4?si=X63efMj8CAqRRTyC"; 

  const moveNoButton = () => {
    const randomX = Math.floor(Math.random() * 200) - 100;
    const randomY = Math.floor(Math.random() * 200) - 100;
    setNoButtonPos({ top: `${randomY}px`, left: `${randomX}px` });
  };

  const handleYesClick = () => {
    if (yesCount === 0) {
      setYesCount(1);
    } else {
      setStage(1);
    }
  };

  // Decorative Heart Background Component
  const HeartBg = () => (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(15)].map((_, i) => (
        <div 
          key={i} 
          className="heart-animation absolute text-pink-300/40 text-4xl"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            fontSize: `${Math.random() * 20 + 20}px`
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (stage) {
      case 0: // Main Landing
        return (
          <div className="relative z-10 animate-in fade-in zoom-in duration-1000 flex flex-col items-center p-8 rounded-3xl shadow-[0_20px_50px_rgba(255,182,193,0.5)] bg-white/80 backdrop-blur-sm border-4 border-white">
            <div className="absolute -top-10 -left-10 text-6xl rotate-[-20deg]">🎈</div>
            <div className="absolute -bottom-10 -right-10 text-6xl rotate-[20deg]">💖</div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold mb-8 text-pink-600 text-center drop-shadow-sm font-serif">
              Happy Valentine's Day <br/> <span className="text-pink-400">Raecodm!</span>
            </h1>
            
            <div className="relative p-2 bg-pink-100 rounded-2xl mb-6">
                <img className="w-64 h-64 rounded-xl" src={yesCount === 0 ? cat_gif : happy_cat} alt="Cat" />
            </div>

            <p className="text-2xl md:text-3xl font-bold text-pink-700 italic">
              {yesCount === 0 ? "Will you be my valentine?" : "Wait, REALLY?! ❤️"}
            </p>
            
            <div className='flex flex-row items-center justify-center gap-6 mt-8 relative'>
              <button onClick={handleYesClick} className='transform transition-all active:scale-95 hover:scale-110 px-10 py-4 bg-gradient-to-r from-pink-500 to-rose-400 text-white rounded-full text-2xl font-bold shadow-lg hover:shadow-pink-300'>
                {yesCount === 0 ? "Yes" : "YES!"}
              </button>
              <button 
                onMouseEnter={moveNoButton} 
                style={{ position: 'relative', top: noButtonPos.top, left: noButtonPos.left }} 
                className='transition-all duration-200 px-10 py-4 bg-gray-200 text-gray-500 rounded-full text-2xl font-bold border-2 border-white'
              >
                No
              </button>
            </div>
          </div>
        );

      case 1: // Gift Menu
        return (
          <div className="relative z-10 animate-in fade-in slide-in-from-bottom-10 duration-700 flex flex-col items-center">
            <div className="bg-white/40 p-10 rounded-3xl backdrop-blur-md border border-white/50 shadow-xl">
                <h2 className="text-4xl md:text-5xl font-bold text-rose-600 mb-10 drop-shadow-md text-center">Choose a Gift for You! 🎁</h2>
                <div className="flex flex-wrap justify-center gap-8">
                <GiftButton onClick={() => setStage(2)} icon="✉️" label="A Letter" color="bg-orange-100" />
                <GiftButton onClick={() => setStage(3)} icon="🎵" label="Your Song" color="bg-blue-100" />
                <GiftButton onClick={() => setStage(4)} icon="💐" label="Flowers" color="bg-green-100" />
                </div>
            </div>
          </div>
        );

      case 2: // Letter
        return (
          <div className="relative z-10 animate-in fade-in duration-1000 bg-[url('https://www.transparenttextures.com/patterns/lined-paper.png')] bg-white p-12 rounded-xl shadow-2xl max-w-lg border-t-[40px] border-pink-400 relative">
            <div className="absolute top-[-35px] left-4 text-white font-bold">Love Letter</div>
            <h2 className="text-3xl font-serif font-bold text-pink-600 mb-6">My Sweetest Baby!</h2>
            <p className="text-xl text-gray-800 leading-relaxed font-serif">
              Hi baby! I know it's been like a month or actually half a month na since we started talking and I just wanted to let you know how much I appreciate you. 
              You are such a wonderful person and I feel so lucky to have you in my life. This Va
              Thank you for being you! <span className="text-pink-500 font-bold">ILYSM! ❤️</span>
            </p>
            <button onClick={() => setStage(1)} className="mt-10 px-6 py-2 bg-pink-500 text-white rounded-full font-bold hover:bg-pink-600 transition-colors shadow-md">
                Go Back 
            </button>
          </div>
        );

      case 3: // YouTube Video
        return (
          <div className="relative z-10 animate-in fade-in duration-1000 flex flex-col items-center bg-white/90 p-8 rounded-3xl shadow-2xl w-full max-w-2xl border-4 border-pink-200">
            <h2 className="text-2xl md:text-3xl font-bold text-pink-600 mb-6 flex items-center gap-2">
                <span>🎵</span> A Song POR YOOUUUU! <span>🎵</span>
            </h2>
            <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-pink-50">
              <iframe
                width="100%" height="100%"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                title="YouTube player" frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <button onClick={() => setStage(1)} className="mt-8 text-pink-500 font-black hover:scale-105 transition-transform">
                CLOSE PLAYER
            </button>
          </div>
        );

      case 4: // Flowers
        return (
          <div className="relative z-10 animate-in fade-in duration-1000 flex flex-col items-center text-center">
            <div className="relative bg-white/60 p-12 rounded-full backdrop-blur-sm border-2 border-white shadow-inner">
                <img src={bouquet_img} alt="Flowers" className="w-80 h-80 object-contain drop-shadow-[0_10px_20px_rgba(255,20,147,0.3)]" />
                
                {/* Floating Tags */}
                <div className="absolute top-10 -left-40 bg-rose-500 text-white p-3 rounded-tr-3xl rounded-bl-3xl shadow-lg rotate-[-15deg] font-bold border-2 border-white">
                  I will alyways love you no matter what! 💕
                </div>
                <div className="absolute bottom-10 -right-12 bg-white text-pink-500 p-3 rounded-tl-3xl rounded-br-3xl shadow-lg rotate-[15deg] font-black border-2 border-rose-400">
                  FOR YOU ❤️
                </div>
                <div className="absolute bottom-10 -left-60 bg-rose-500 text-white p-3 rounded-tr-3xl rounded-bl-3xl shadow-lg rotate-[-10deg] font-bold border-2 border-white">
                  I will alyways love you no matter what! 💕
                </div>
                <div className="absolute top-10 -right-12 bg-white text-pink-500 p-3 rounded-tl-3xl rounded-br-3xl shadow-lg rotate-[-20deg] font-black border-2 border-rose-400">
                  FOR YOU ❤️
                </div>
            </div>
            <h2 className="text-4xl font-serif font-black text-pink-600 mt-10 drop-shadow-md bg-white/80 px-8 py-2 rounded-full">
                For the Prettiest Person EVER! :PP
            </h2>
            <button onClick={() => setStage(1)} className="mt-10 px-8 py-3 bg-pink-500 text-white rounded-full text-xl font-bold hover:bg-pink-600 shadow-lg">
                Return to Menu
            </button>
          </div>
        );

      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-red-50 to-pink-200 p-4 font-sans relative overflow-hidden">
      <HeartBg />
      {renderContent()}
    </div>
  );
};

const GiftButton = ({ onClick, icon, label, color }) => (
  <button 
    onClick={onClick}
    className={`group flex flex-col items-center p-8 ${color} rounded-3xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-3 w-44 border-4 border-white`}
  >
    <span className="text-7xl mb-4 group-hover:animate-bounce transition-transform">{icon}</span>
    <span className="text-xl font-bold text-gray-700 group-hover:text-pink-600">{label}</span>
  </button>
);

export default Landing;