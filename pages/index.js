import { useState, useEffect } from "react";
import Head from "next/head";
import { FaInstagram, FaYoutube, FaFacebook, FaHeart } from "react-icons/fa";
import { HiAcademicCap, HiSparkles } from "react-icons/hi2";
import { GiMedicalPack, GiSoccerBall, GiTreeBranch } from "react-icons/gi";

// Animated Particles Background Component
const ParticlesBackground = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const colors = ["#6B2D7B", "#D42027", "#8BC63F", "#FFD700"];
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 6 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 6,
      duration: Math.random() * 4 + 4,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="particles">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        />
      ))}
    </div>
  );
};



// Animated Logo Component
const AnimatedLogo = () => {
  return (
    <div className="relative w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 mx-auto mb-6 sm:mb-8">
      {/* Outer glowing rings */}
      <div className="absolute inset-0 rounded-full border-4 border-ggf-red/30 animate-ping" style={{ animationDuration: '3s' }} />
      <div className="absolute inset-2 rounded-full border-2 border-ggf-purple/40 animate-pulse" style={{ animationDuration: '2s' }} />
      <div className="absolute inset-4 rounded-full border-2 border-ggf-green/30 animate-pulse" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }} />
      
      {/* Logo container */}
      <div className="absolute inset-6 sm:inset-8 rounded-full bg-gradient-to-br from-ggf-purple via-ggf-purple-dark to-ggf-purple overflow-hidden logo-float shadow-2xl glow-purple">
        <div className="absolute inset-0 flex items-center justify-center">
          <img 
            src="/GGF.png" 
            alt="GGF Logo" 
            className="w-full h-full object-contain p-2 drop-shadow-2xl"
            onError={(e) => {
              // Fallback if logo doesn't load
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          {/* Fallback text logo */}
          <div className="hidden items-center justify-center flex-col">
            <span className="text-4xl sm:text-5xl md:text-6xl font-black text-white font-['Montserrat']">GGF</span>
          </div>
        </div>
      </div>
      
      {/* Orbiting icons */}
      <div className="absolute inset-0 animate-spin-slow">
        <div className="absolute -top-2 left-1/2 -translate-x-1/2">
          <HiAcademicCap className="w-6 h-6 sm:w-8 sm:h-8 text-ggf-yellow animate-bounce-slow" />
        </div>
        <div className="absolute top-1/2 -right-2 -translate-y-1/2">
          <GiMedicalPack className="w-6 h-6 sm:w-8 sm:h-8 text-ggf-red animate-pulse" />
        </div>
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
          <GiSoccerBall className="w-6 h-6 sm:w-8 sm:h-8 text-ggf-green animate-bounce-slow" style={{ animationDelay: '1s' }} />
        </div>
        <div className="absolute top-1/2 -left-2 -translate-y-1/2">
          <GiTreeBranch className="w-6 h-6 sm:w-8 sm:h-8 text-ggf-green-light animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>
      </div>
    </div>
  );
};

// Social Links Component
const SocialLinks = () => {
  const socials = [
    {
      name: "Instagram",
      icon: FaInstagram,
      url: "https://www.instagram.com/godhara_ggf",
      color: "from-purple-500 via-pink-500 to-orange-400",
      hoverGlow: "hover:shadow-pink-500/50",
    },
    {
      name: "YouTube",
      icon: FaYoutube,
      url: "https://youtube.com/@godharagraduatesforum",
      color: "from-red-600 to-red-500",
      hoverGlow: "hover:shadow-red-500/50",
    },
    {
      name: "Facebook",
      icon: FaFacebook,
      url: "https://www.facebook.com/share/1GDHQmdeEe/",
      color: "from-blue-600 to-blue-500",
      hoverGlow: "hover:shadow-blue-500/50",
    },
  ];

  return (
    <div className="flex justify-center gap-4 sm:gap-6">
      {socials.map((social, index) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`social-icon group relative p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-br ${social.color} shadow-lg ${social.hoverGlow} hover:shadow-xl transition-all duration-300`}
          style={{ animationDelay: `${index * 0.1}s` }}
          aria-label={social.name}
        >
          <social.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-white/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            {social.name}
          </span>
        </a>
      ))}
    </div>
  );
};

// Feature Pills Component
const FeaturePills = () => {
  const features = [
    { icon: GiMedicalPack, label: "Medical", color: "text-ggf-red" },
    { icon: HiAcademicCap, label: "Education", color: "text-yellow-600" },
    { icon: GiSoccerBall, label: "Sports", color: "text-ggf-green" },
    { icon: GiTreeBranch, label: "Environment", color: "text-green-600" },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-2xl mx-auto">
      {features.map((feature, index) => (
        <div
          key={feature.label}
          className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-white/80 backdrop-blur-sm rounded-full border border-ggf-purple/20 hover:border-ggf-purple/50 hover:bg-white shadow-sm hover:shadow-md transition-all duration-300 cursor-default"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <feature.icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${feature.color}`} />
          <span className="text-xs sm:text-sm text-gray-700 font-medium">{feature.label}</span>
        </div>
      ))}
    </div>
  );
};

// Main Component
export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <Head>
        <title>Godhra Graduates Forum | Coming Soon</title>
        <meta
          name="description"
          content="Godhra Graduates Forum (GGF) - A platform for Medical, Education, Fellowship, Sports, and Environment. Coming Soon!"
        />
        <meta name="keywords" content="GGF, Godhra Graduates Forum, Coming Soon, Medical, Education, Fellowship, Sports, Environment" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Godhra Graduates Forum | Coming Soon" />
        <meta property="og:description" content="GGF - A platform uniting graduates for Medical, Education, Fellowship, Sports, and Environment initiatives." />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Godhra Graduates Forum | Coming Soon" />
        <meta name="twitter:description" content="GGF - A platform uniting graduates for Medical, Education, Fellowship, Sports, and Environment initiatives." />
      </Head>

      <main className="relative min-h-screen overflow-hidden">
        {/* Animated Background */}
        <ParticlesBackground />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/60 pointer-events-none" />
        
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-ggf-purple/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-ggf-red/15 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-ggf-green/10 rounded-full blur-3xl animate-pulse-slow" />

        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8 sm:py-12">
          {/* Logo */}
          <div className="animate-fade-in-down">
            <AnimatedLogo />
          </div>

          {/* Title */}
          <div className="text-center mb-6 sm:mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black mb-2 sm:mb-4 tracking-tight">
              <span className="gradient-text">Godhra Graduates</span>
              <br />
              <span className="text-ggf-purple-dark">Forum</span>
            </h1>
            <div className="flex items-center justify-center gap-2 mt-3 sm:mt-4">
              <HiSparkles className="w-4 h-4 sm:w-5 sm:h-5 text-ggf-gold animate-pulse" />
              <span className="text-base sm:text-lg md:text-xl text-gray-600 font-light tracking-wide">
                Something Amazing is Coming
              </span>
              <HiSparkles className="w-4 h-4 sm:w-5 sm:h-5 text-ggf-gold animate-pulse" />
            </div>
          </div>

          {/* Feature Pills */}
          <div className="mb-10 sm:mb-14 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <FeaturePills />
          </div>

          {/* Social Links */}
          <div className="mb-8 sm:mb-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <h3 className="text-center text-gray-500 text-xs sm:text-sm uppercase tracking-widest mb-4 sm:mb-6">
              Connect With Us
            </h3>
            <SocialLinks />
          </div>
        </div>

        {/* Footer */}
        <footer className="relative z-10 py-4 sm:py-6 border-t border-gray-200">
          <div className="flex flex-col items-center gap-2">
            <p className="text-gray-500 text-xs sm:text-sm flex items-center gap-1.5">
              Made with <FaHeart className="w-3 h-3 text-ggf-red animate-pulse" /> by GSC Team
            </p>
            <p className="text-gray-400 text-xs">
              © {new Date().getFullYear()} Godhra Graduates Forum. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
