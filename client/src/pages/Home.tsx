import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Loader2, Check } from "lucide-react";
import { supabase } from "@/lib/supabase";



/**
 * LITL Precision Ring - Pre-Kickstarter Landing Page
 * 
 * Design Philosophy: Minimalist Precision
 * - Warm white background emphasizes jewelry quality
 * - Deep charcoal text for high contrast and readability
 * - Warm bronze accent for precious metal association
 * - Generous spacing and whitespace for refinement
 * - Clear visual hierarchy: headline → ring visual → email form
 * 
 * Conversion Strategy: "Ludicrously simple and very leading"
 * - Single-field email form (minimal friction)
 * - Clear call-to-action button
 * - Trust signals (coming soon, Kickstarter)
 * - Mobile-responsive design
 */

export default function Home() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      // Insert email into Supabase
      const { error: insertError } = await supabase
        .from('emails')
        .insert([{ email }]);

      if (insertError) {
        // Check if it's a duplicate email error
        if (insertError.code === '23505') {
          setError("This email is already on our list!");
        } else {
          console.error('Supabase error:', insertError);
          setError("Something went wrong. Please try again.");
        }
        setIsLoading(false);
        return;
      }

      setIsSuccess(true);
      setEmail("");
      
      // Reset success message after 3 seconds
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (err) {
      console.error('Error:', err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col m-4">
      <div className="flex flex-col h-full border-4 border-primary relative">
        {/* Wordmark in Upper Left */}
        <div className="absolute top-4 left-4 z-10 w-20">
          <img 
            src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663106704055/UDejaFDVygOUgrom.png" 
            alt="LITL Precision Ring" 
            className="w-full h-auto"
          />
        </div>
        {/* Hero Section */}
        <section className="flex-1 flex flex-col items-center justify-center px-4 py-8 md:py-10">
          <div className="max-w-2xl w-full flex flex-col items-center">
            {/* Ring Visual */}
            <div className="mb-3 md:mb-4 w-full flex justify-center">
              <img
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663106704055/NRkvswlbncaQyAqq.png"
                alt="LITL Precision Fidget Ring - Silver and carbon fiber design"
                className="w-full max-w-xs h-auto"
              />
            </div>

            {/* Headline - Stacked Vertically */}
            <h1 className="text-center mb-3 text-foreground text-3xl md:text-4xl leading-tight">
              <div>Precision Engineered.</div>
              <div>Beautifully Refined.</div>
            </h1>

            {/* Value Proposition - Three Tightly Spaced Lines */}
            <div className="text-center text-base md:text-lg mb-4 text-muted-foreground font-light leading-tight space-y-0.5">
              <p>A fidget ring that's first</p>
              <p>a piece of jewelry.</p>
              <p>Designed for extended wear—comfortable, durable, satisfying.</p>
            </div>

            {/* Email Form with Red Border Box */}
            <form onSubmit={handleSubmit} className="w-full max-w-md mt-2 border-2 border-primary p-6 rounded">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-primary text-center mb-4">
                  Coming to Kickstarter. Join the list to stay updated.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading || isSuccess}
                    className="input-primary flex-1"
                    required
                  />
                  <Button
                    type="submit"
                    disabled={isLoading || isSuccess}
                    className="btn-primary w-full sm:w-auto whitespace-nowrap"
                  >
                    {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    {isSuccess && <Check className="w-4 h-4 mr-2" />}
                    {isLoading ? "Joining..." : isSuccess ? "Joined!" : "Notify Me"}
                  </Button>
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                {isSuccess && (
                  <p className="text-sm text-green-600 font-semibold">
                    ✓ Thanks for joining! Check your email for updates.
                  </p>
                )}
              </div>
            </form>


          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-4 px-4">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-center items-center gap-6 text-muted-foreground">
            {/* Social Links - Center */}
            <div className="flex gap-4 text-sm">
              <a href="#" className="text-primary hover:text-primary/80 transition-colors">
                Twitter
              </a>
              <a href="#" className="text-primary hover:text-primary/80 transition-colors">
                Instagram
              </a>
              <a href="#" className="text-primary hover:text-primary/80 transition-colors">
                Contact
              </a>
            </div>
            {/* Copyright - Far Right, Much Smaller */}
            <p className="text-xs">
              © 2026 LITL LLC
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
