export default function Hero() {
  const COOKED_RABBIT_IMG = "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80";

  return (
    <section className="relative bg-brand-charcoal text-white overflow-hidden py-16 md:py-24">
      <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-brand-orange font-black tracking-tighter text-5xl md:text-7xl mb-4 uppercase leading-tight italic">
            The Cr<span>u</span>nch <br /> That Hops!
          </h2>
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-lg">
            Experience Kenya's first premium fried rabbit. Juicy, healthy, and the country's finest white meat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="#menu" 
              className="bg-brand-orange text-white font-black px-8 py-4 rounded-full text-lg hover:scale-105 transition-transform text-center shadow-lg shadow-brand-orange/20"
            >
              ORDER THE BUCKET
            </a>
            <a 
              href="#about" 
              className="border-2 border-white text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-white hover:text-brand-charcoal transition-all text-center"
            >
              LEARN MORE
            </a>
          </div>
        </div>
        
        <div className="md:w-1/2 mt-12 md:mt-0 relative">
          {/* Reverted to original rabbit logo badge */}
          <div className="w-64 h-64 md:w-96 md:h-96 bg-brand-orange rounded-full mx-auto border-8 border-white/20 shadow-2xl relative flex items-center justify-center text-[120px] md:text-[200px] animate-bounce-slow">
            🐰
          </div>
          {/* Floating Badge */}
          <div className="absolute -bottom-4 right-1/2 translate-x-1/2 md:translate-x-0 md:-right-4 bg-white text-brand-charcoal px-6 py-2 rounded-full font-black text-xl rotate-12 shadow-lg z-20">
            KENYA'S BEST
          </div>
        </div>
      </div>
      
      {/* Abstract background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-orange/10 -skew-x-12 transform origin-top"></div>
    </section>
  );
}
