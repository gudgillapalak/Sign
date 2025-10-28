import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Play } from "lucide-react";

const TextToSign = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="text-6xl mb-4">💬</div>
              <h1 className="text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  Text to Sign
                </span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Converts typed English sentences into sign language animations or videos for visual learning and accessibility.
              </p>
            </div>
            
            <Card className="p-8 rounded-3xl shadow-card">
              <div className="space-y-6">
                <div>
                  <label htmlFor="text-input" className="block text-sm font-medium mb-2">
                    Enter Text to Translate
                  </label>
                  <Textarea
                    id="text-input"
                    placeholder="Type your message here..."
                    className="rounded-3xl min-h-[150px]"
                  />
                </div>
                
                <Button className="w-full rounded-full">
                  <Play className="mr-2 h-4 w-4" />
                  Generate Sign Language
                </Button>
                
                <div className="aspect-video bg-accent rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <Play className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Sign language animation will appear here</p>
                  </div>
                </div>
                
                <div className="bg-accent/50 rounded-2xl p-4">
                  <p className="text-sm text-muted-foreground">
                    <strong>API Endpoint:</strong> /text_to_sign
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

export default TextToSign;
