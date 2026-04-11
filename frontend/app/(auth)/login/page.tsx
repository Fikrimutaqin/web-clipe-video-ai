"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { AudioWaveform as Wave, Loader2, Link as LinkIcon } from "lucide-react";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      await signIn("google", { callbackUrl: "/dashboard" });
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-background relative overflow-hidden">
      {/* Texture Layer */}
      <div className="absolute inset-0 bg-grid-white opacity-[0.02] pointer-events-none" />
      
      {/* Left Panel: Branding & Illustration */}
      <div className="hidden lg:flex flex-[1.2] relative items-center justify-center p-24 overflow-hidden border-r border-white/5">
        <div className="absolute inset-0 bg-gradient-ai opacity-10 blur-[120px] -z-10" />
        
        <div className="relative space-y-12 max-w-xl">
           <div className="w-24 h-24 rounded-3xl bg-gradient-ai flex items-center justify-center shadow-glow mb-16 animate-pulse">
              <Wave className="text-white w-12 h-12" />
           </div>
           
           <h2 className="text-6xl font-manrope font-[900] text-white leading-tight tracking-tight">
             Neural curation for the <span className="italic opacity-60">modern</span> creator.
           </h2>
           
           <p className="text-xl text-neutral-500 font-medium leading-relaxed">
             Join 5,000+ creators turning long-form videos into viral moments with neural empathy.
           </p>

           <div className="pt-10 grid grid-cols-2 gap-8 border-t border-white/5">
              <div>
                 <p className="text-4xl font-manrope font-black text-white">98%</p>
                 <p className="text-[10px] font-black text-neutral-600 uppercase tracking-widest mt-2">Accuracy Rate</p>
              </div>
              <div>
                 <p className="text-4xl font-manrope font-black text-white">10x</p>
                 <p className="text-[10px] font-black text-neutral-600 uppercase tracking-widest mt-2">Faster Editing</p>
              </div>
           </div>
        </div>
      </div>

      {/* Right Panel: Login Card */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-24 relative">
         <div className="w-full max-w-[480px] space-y-10">
            {/* Mobile Logo */}
            <div className="lg:hidden flex justify-center mb-10">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-ai flex items-center justify-center shadow-glow">
                     <Wave className="text-white w-6 h-6" />
                  </div>
                  <span className="font-manrope font-extrabold text-2xl text-white">ClipAI</span>
               </div>
            </div>

            <div className="text-center lg:text-left space-y-4">
               <h1 className="text-4xl font-manrope font-black text-white tracking-tight">Sign in to ClipAI</h1>
               <p className="text-neutral-500 font-medium">Choose your preferred login method to continue.</p>
            </div>

            <Card className="p-10 bg-[#161B2E] border-white/5 rounded-[40px] space-y-8 shadow-2xl relative">
               {/* Google Button */}
               <Button 
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="w-full h-16 rounded-2xl bg-white text-black hover:bg-neutral-100 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-4 transition-all active:scale-95 shadow-lg"
               >
                  {isLoading ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Google" className="w-6 h-6" />
                  )}
                  Continue with Google
               </Button>

               <div className="flex items-center gap-6">
                  <div className="h-px flex-1 bg-white/5" />
                  <span className="text-[10px] font-black text-neutral-600 uppercase tracking-widest">or</span>
                  <div className="h-px flex-1 bg-white/5" />
               </div>

               {/* Info Alert */}
               <div className="p-5 rounded-2xl bg-white/5 border border-white/5 flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                     <LinkIcon size={14} />
                  </div>
                  <div>
                     <p className="text-[10px] font-black text-white uppercase tracking-widest">Social Connection</p>
                     <p className="text-[11px] text-neutral-500 font-medium leading-relaxed mt-1">
                        You can connect your TikTok, Instagram, and YouTube accounts directly from the dashboard after signing in.
                     </p>
                  </div>
               </div>
            </Card>

            <div className="text-center space-y-8">
               <p className="text-xs text-neutral-600 font-medium">
                  By signing in, you agree to our{" "}
                  <Link href="#" className="text-neutral-400 hover:text-white transition-colors">Terms of Service</Link>
                  {" "}and{" "}
                  <Link href="#" className="text-neutral-400 hover:text-white transition-colors">Privacy Policy</Link>.
               </p>
            </div>
         </div>
      </div>
    </div>
  );
}
