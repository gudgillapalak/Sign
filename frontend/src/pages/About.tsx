import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-5xl font-bold mb-8">
              <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                About SignEase
              </span>
            </h1>
            
            <div className="prose prose-lg max-w-none space-y-6">
              <p className="text-xl text-muted-foreground leading-relaxed">
                SignEase is an innovative platform dedicated to breaking down communication barriers between the Deaf/Hard-of-Hearing and hearing communities.
              </p>
              
              <div className="bg-card rounded-3xl p-8 shadow-card">
                <h2 className="text-3xl font-bold mb-4 text-foreground">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We believe that everyone deserves to communicate freely and naturally. Using cutting-edge AI technology, we're building tools that make sign language accessible to all, fostering a more inclusive world.
                </p>
              </div>
              
              <div className="bg-card rounded-3xl p-8 shadow-card">
                <h2 className="text-3xl font-bold mb-4 text-foreground">Our Technology</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our AI-powered platform uses advanced computer vision and natural language processing to provide real-time translation between sign language, text, and speech. We're committed to continuous improvement and expanding language support.
                </p>
              </div>
              
              <div className="bg-card rounded-3xl p-8 shadow-card">
                <h2 className="text-3xl font-bold mb-4 text-foreground">Our Impact</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By empowering communication, we're helping create opportunities in education, employment, healthcare, and everyday interactions for millions of people worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;
