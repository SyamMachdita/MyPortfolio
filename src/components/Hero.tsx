"use client";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center bg-black overflow-hidden pt-20"
    >
      {/* Abstract Background Shapes */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <div
            className="absolute top-1/4 left-0 w-1/2 h-1/2 bg-yellow-600/20 blur-[150px] rounded-full -translate-x-1/2"
          ></div>
          <div
            className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-red-600/10 blur-[120px] rounded-full translate-x-1/4"
          ></div>
        </div>

        {/* Decorative accents */}
        <div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-5">
          <div
            className="absolute top-[10%] left-[-10%] w-[120%] h-[30%] bg-linear-to-r from-transparent via-yellow-600 to-transparent rotate-[-15deg]"
          ></div>
          <div
            className="absolute top-[50%] left-[-10%] w-[120%] h-[20%] bg-linear-to-r from-transparent via-yellow-600 to-transparent rotate-[-15deg] opacity-50"
          ></div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-20 z-10 relative flex items-center min-h-[calc(100vh-100px)]">

        {/* User Photo - Placed safely behind text */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[60%] md:left-auto md:top-1/2 md:-translate-y-1/2 md:right-10 md:translate-x-0 w-[300px] h-[300px] md:w-[450px] md:h-[450px] lg:w-[550px] lg:h-[550px] z-0 opacity-30 md:opacity-100 animate-in fade-in zoom-in duration-1000">
          <div className="relative w-full h-full rounded-full overflow-hidden border-2 md:border-4 border-white/5 shadow-2xl transition-all duration-700 hover:border-white/20">
            <img
              src="/user-photo.jpg"
              alt="Syam Machdita"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent md:opacity-60"></div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-red-600/10 blur-[100px] rounded-full -z-10 animate-pulse"></div>
        </div>

        {/* Text Content */}
        <div className="text-white text-center md:text-left z-10 relative w-full pt-40 md:pt-0 pointer-events-none animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <p className="text-lg md:text-2xl font-medium mb-3 text-gray-400 tracking-wider">Hello, my name is</p>
          <h1 className="text-7xl sm:text-8xl md:text-[130px] lg:text-[120px] font-black mb-4 leading-[0.9] tracking-tighter drop-shadow-2xl">
            Syam <br /> Machdita
          </h1>
          <p className="text-2xl sm:text-3xl md:text-5xl font-bold mb-10 text-gray-200 drop-shadow-md">
            And I'm a <br className="sm:hidden" /><span className="text-red-600">Full Stack Engineer</span>
          </p>
          <a
            href="#about"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-10 py-4 md:px-12 md:py-5 rounded-md text-base md:text-lg font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-red-900/30 pointer-events-auto"
          >
            About me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
