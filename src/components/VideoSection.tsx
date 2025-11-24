import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import videoSrc from "@/assets/videos/ioo.mp4";

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Video configuration - choose one option:
  // Option 1: YouTube/Vimeo embed (RECOMMENDED for large files)
  // Set VIDEO_EMBED_URL to your YouTube/Vimeo embed URL
  const VIDEO_EMBED_URL = import.meta.env.VITE_VIDEO_EMBED_URL || ""; // e.g., "https://www.youtube.com/embed/VIDEO_ID"
  
  // Option 2: Direct video file (for smaller files or CDN)
  // Using imported video from assets
  const VIDEO_URL = VIDEO_EMBED_URL || videoSrc;

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <section id="video" className="py-24 bg-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground">
            Come funziona <span className="relative inline-block">in 60 secondi
              <span className="absolute bottom-0 left-0 w-full h-3 bg-gradient-to-r from-primary/30 via-primary/50 to-transparent -z-10"></span>
            </span>
          </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Con Telemarketing On Demand hai un team professionale che chiama, qualifica e porta al tuo reparto commerciale solo lead caldi, pronti a parlare.
            </p>
          </div>

          {/* Video container */}
          <div className="max-w-4xl mx-auto relative">
            <div className="relative rounded-2xl overflow-hidden shadow-warm border-4 border-border bg-black aspect-video">
              {VIDEO_EMBED_URL ? (
                // YouTube/Vimeo Embed (Recommended for large files)
                <iframe
                  src={VIDEO_EMBED_URL}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title="Video player"
                />
              ) : (
                // Direct video file player
                <div className="relative w-full h-full">
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    controls={isPlaying}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    preload="metadata"
                    playsInline
                  >
                    <source src={VIDEO_URL} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  {!isPlaying && (
                    <div 
                      className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20 cursor-pointer z-10"
                      onClick={handlePlay}
                    >
                      <Button size="lg" className="rounded-full w-20 h-20 shadow-warm">
                        <Play className="w-8 h-8 ml-1" />
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* CTAs below video */}
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            <Button 
              size="lg" 
              className="shadow-warm hover:scale-105 transition-transform" 
              onClick={() => {
                document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Prenota ora
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default VideoSection;
