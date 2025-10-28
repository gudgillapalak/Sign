import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Video, Upload } from "lucide-react";

const GesturesToText = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="text-6xl mb-4">✋</div>
              <h1 className="text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  Gestures to Text
                </span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Recognizes various sign language gestures and translates them into meaningful English text.
              </p>
            </div>
            
            <Card className="p-8 rounded-3xl shadow-card">
              <div className="space-y-6">
                <div className="aspect-video bg-accent rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <Video className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Camera feed will appear here</p>
                  </div>
                </div>
                
                <div className="bg-background rounded-2xl p-6 min-h-[100px]">
                  <h3 className="font-semibold mb-2">Translated Text:</h3>
                  <p className="text-2xl text-muted-foreground">
                    {/* API integration placeholder */}
                    Start signing to see translation...
                  </p>
                </div>
                
                <div className="flex gap-4">
                  <Button className="flex-1 rounded-full">
                    <Video className="mr-2 h-4 w-4" />
                    Start Camera
                  </Button>
                  <Button variant="outline" className="flex-1 rounded-full">
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Video
                  </Button>
                </div>
                
                <div className="bg-accent/50 rounded-2xl p-4">
                  <p className="text-sm text-muted-foreground">
                    <strong>API Endpoint:</strong> /gestures_to_text
                    <br />
                    Backend integration placeholder - connect your Python API here
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default GesturesToText;
