const TechGrid = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Radial glow from center top */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at 50% 0%, hsl(158 64% 42% / 0.05) 0%, transparent 60%)',
      }} />

      {/* Floating glow dots — varied sizes and animation variants */}
      <div className="absolute animate-float-a" style={{ top: '18%', left: '12%', animationDelay: '0s' }}>
        <div className="w-1.5 h-1.5 rounded-full bg-viridian opacity-30 animate-pulse-glow" />
      </div>
      <div className="absolute animate-float-b" style={{ top: '28%', left: '78%', animationDelay: '1.2s' }}>
        <div className="w-2 h-2 rounded-full bg-viridian opacity-20 animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
      </div>
      <div className="absolute animate-float-c" style={{ top: '55%', left: '22%', animationDelay: '2.4s' }}>
        <div className="w-1 h-1 rounded-full bg-viridian opacity-25 animate-pulse-glow" style={{ animationDelay: '1s' }} />
      </div>
      <div className="absolute animate-float-d" style={{ top: '70%', left: '65%', animationDelay: '0.8s' }}>
        <div className="w-1.5 h-1.5 rounded-full bg-viridian opacity-20 animate-pulse-glow" style={{ animationDelay: '2s' }} />
      </div>
      <div className="absolute animate-float-b" style={{ top: '40%', left: '88%', animationDelay: '3s' }}>
        <div className="w-1 h-1 rounded-full bg-viridian opacity-30 animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      </div>
      <div className="absolute animate-float-a" style={{ top: '82%', left: '38%', animationDelay: '1.8s' }}>
        <div className="w-2.5 h-2.5 rounded-full bg-viridian opacity-15 animate-pulse-glow" style={{ animationDelay: '3s' }} />
      </div>
      <div className="absolute animate-float-c" style={{ top: '12%', left: '52%', animationDelay: '2s' }}>
        <div className="w-1 h-1 rounded-full bg-viridian opacity-20 animate-pulse-glow" style={{ animationDelay: '0.8s' }} />
      </div>
      <div className="absolute animate-float-d" style={{ top: '62%', left: '5%', animationDelay: '0.4s' }}>
        <div className="w-1.5 h-1.5 rounded-full bg-viridian opacity-20 animate-pulse-glow" style={{ animationDelay: '2.5s' }} />
      </div>
      <div className="absolute animate-float-a" style={{ top: '35%', left: '45%', animationDelay: '3.5s' }}>
        <div className="w-1 h-1 rounded-full bg-viridian opacity-15 animate-pulse-glow" style={{ animationDelay: '1.2s' }} />
      </div>
      <div className="absolute animate-float-b" style={{ top: '90%', left: '80%', animationDelay: '1.5s' }}>
        <div className="w-2 h-2 rounded-full bg-viridian opacity-15 animate-pulse-glow" style={{ animationDelay: '0.3s' }} />
      </div>
    </div>
  );
};

export default TechGrid;
