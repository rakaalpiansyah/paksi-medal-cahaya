import React from 'react';

const VideoSection = () => {
  return (
    <section className="section-padding relative">
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Video Container */}
        <div 
          className="glass-card rounded-3xl p-3 md:p-6 opacity-0 animate-fade-in-up shadow-2xl" 
          style={{ animationDelay: '0.2s' }}
        >
          <div className="relative w-full overflow-hidden rounded-2xl bg-black" style={{ paddingTop: '56.25%' }}>
            {/* 16:9 Aspect Ratio Container */}
            <iframe 
              className="absolute top-0 left-0 w-full h-full border-0"
              src="https://www.youtube.com/embed/OqhtRPrqoM8?rel=0&modestbranding=1" 
              title="Video Kegiatan PAKSI"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>

      </div>
    </section>
  );
};

export default VideoSection;
