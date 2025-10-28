import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import Footer from "@/components/Footer";

const Index = () => {
  const features = [
    {
      emoji: "🅰️",
      title: "Alphabets to Text",
      description: "Detects hand signs of alphabets (A–Z) and shows the recognized alphabet as text output in real time.",
      link: "/alphabets-to-text"
    },
    {
      emoji: "✋",
      title: "Gestures to Text",
      description: "Recognizes various sign language gestures and translates them into meaningful English text.",
      link: "/gestures-to-text"
    },
    {
      emoji: "💬",
      title: "Text to Sign",
      description: "Converts typed English sentences into sign language animations or videos for visual learning and accessibility.",
      link: "/text-to-sign"
    },
    {
      emoji: "🎙️",
      title: "Speech to Sign",
      description: "Converts spoken audio into sign language animations or videos, enabling hearing users to communicate with Deaf users.",
      link: "/speech-to-sign"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <Hero />
        
        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">Features</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our AI-powered tools designed to make communication accessible for everyone
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
