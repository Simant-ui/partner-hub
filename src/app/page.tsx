import Link from "next/link";
import { Heart, ShieldCheck, Search, Users, Sparkles, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 glass-nav h-16 flex items-center px-4 lg:px-8">
        <Link className="flex items-center justify-center font-bold text-2xl text-pink-600" href="/">
          <Heart className="h-7 w-7 fill-pink-600 text-pink-600 mr-2" />
          Partner Hub
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-medium hover:text-pink-600 transition-colors" href="/login">
            Login
          </Link>
          <Link
            className="text-sm font-medium bg-pink-600 text-white px-5 py-2.5 rounded-full hover:bg-pink-700 transition-shadow shadow-md hover:shadow-lg"
            href="/register"
          >
            Create Account
          </Link>
        </nav>
      </header>

      <main className="flex-1 mt-16">
        {/* Hero Section */}
        <section className="relative hero-gradient py-20 lg:py-32 overflow-hidden flex flex-col items-center text-center px-4">
          <div className="absolute top-10 left-10 text-pink-300 opacity-50 blur-[2px]"><Heart size={60} /></div>
          <div className="absolute bottom-20 right-20 text-pink-400 opacity-50 blur-[1px]"><Heart size={80} /></div>
          <div className="absolute top-40 right-40 text-pink-200 opacity-30"><Sparkles size={40} /></div>
          
          <div className="z-10 max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 dark:bg-black/20 text-pink-600 dark:text-pink-400 text-sm font-medium mb-4 backdrop-blur-sm border border-pink-200 dark:border-pink-900/50">
               <Sparkles size={16} /> #1 Trusted Matrimony App
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Discover Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400">Perfect Match</span>
            </h1>
            <p className="max-w-[700px] mx-auto text-slate-600 dark:text-slate-300 text-lg md:text-xl/relaxed pt-2">
               Join a premium matchmaking experience where verified profiles, secure messaging, and advanced algorithms bring you closer to your soulmate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link
                href="/register"
                className="inline-flex h-14 items-center justify-center rounded-full bg-pink-600 px-10 text-base font-medium text-white shadow-xl shadow-pink-600/20 transition-all hover:bg-pink-700 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
              >
                Register Free Today
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 py-12">
             <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-100 dark:divide-slate-800">
               <div className="space-y-2">
                 <h3 className="text-4xl font-bold text-pink-600">100k+</h3>
                 <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Verified Profiles</p>
               </div>
               <div className="space-y-2">
                 <h3 className="text-4xl font-bold text-pink-600">50k+</h3>
                 <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Happy Marriages</p>
               </div>
               <div className="space-y-2">
                 <h3 className="text-4xl font-bold text-pink-600">4.9/5</h3>
                 <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">App Rating</p>
               </div>
               <div className="space-y-2">
                 <h3 className="text-4xl font-bold text-pink-600">24/7</h3>
                 <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Dedicated Support</p>
               </div>
             </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-slate-50 dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Why Choose Partner Hub?</h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">Everything you need to find your life partner safely and easily.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="h-14 w-14 rounded-2xl bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center mb-6">
                  <ShieldCheck className="h-7 w-7 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">100% Verified Profiles</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Every user undergoes a strict OTP verification process upon signing up to ensure a safe matchmaking ecosystem.</p>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="h-14 w-14 rounded-2xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center mb-6">
                  <Search className="h-7 w-7 text-rose-600 dark:text-rose-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Smart Matchmaking</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Our advanced algorithm connects you with compatible partners based on your age, life goals, and preferences.</p>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="h-14 w-14 rounded-2xl bg-fuchsia-100 dark:bg-fuchsia-900/30 flex items-center justify-center mb-6">
                  <Users className="h-7 w-7 text-fuchsia-600 dark:text-fuchsia-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Community Trusted</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Join a vibrant community of thousands of singles. Read our daily success stories and get inspired.</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-24 bg-white dark:bg-slate-900 overflow-hidden">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl mb-6">Find love in 3 simple steps</h2>
                  <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                    Your journey to a lifetime of happiness starts here. We've made the process incredibly seamless and effortless.
                  </p>
                  
                  <div className="space-y-8">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 mt-1">
                        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-pink-100 dark:bg-pink-900/50 text-pink-600 dark:text-pink-400 font-bold">1</div>
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-slate-900 dark:text-white">Create Your Profile</h4>
                        <p className="mt-2 text-slate-600 dark:text-slate-400">Sign up in seconds, upload your best photos, and verify your email.</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 mt-1">
                         <div className="flex items-center justify-center h-8 w-8 rounded-full bg-pink-100 dark:bg-pink-900/50 text-pink-600 dark:text-pink-400 font-bold">2</div>
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-slate-900 dark:text-white">Connect & Get Matched</h4>
                        <p className="mt-2 text-slate-600 dark:text-slate-400">Browse through thousands of verified profiles tailored specifically for you.</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-shrink-0 mt-1">
                         <div className="flex items-center justify-center h-8 w-8 rounded-full bg-pink-100 dark:bg-pink-900/50 text-pink-600 dark:text-pink-400 font-bold">3</div>
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-slate-900 dark:text-white">Interact & Get Married</h4>
                        <p className="mt-2 text-slate-600 dark:text-slate-400">Take the conversation forward, meet up safely, and plan your life together.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative image placeholder representing the process */}
                <div className="relative rounded-3xl overflow-hidden aspect-square bg-gradient-to-tr from-pink-200 to-rose-100 dark:from-pink-900/30 dark:to-rose-900/20 p-8 flex items-center justify-center shadow-2xl">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/40 to-transparent dark:from-black/20 blur-2xl"></div>
                    <div className="relative bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl p-6 w-full max-w-sm border border-white/50 dark:border-white/10 shadow-lg space-y-6">
                       <div className="flex gap-4 items-center border-b border-slate-200 dark:border-slate-800 pb-4">
                         <div className="h-16 w-16 rounded-full bg-pink-300 overflow-hidden relative"><Heart className="absolute inset-0 m-auto text-pink-600 opacity-50"/></div>
                         <div className="flex-1 space-y-2">
                           <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
                           <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-1/2"></div>
                         </div>
                       </div>
                       <div className="flex gap-4 items-center">
                         <div className="flex-1 space-y-2">
                           <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 flex ml-auto"></div>
                           <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-1/2 flex ml-auto"></div>
                         </div>
                         <div className="h-16 w-16 rounded-full bg-indigo-300 overflow-hidden relative"><CheckCircle2 className="absolute inset-0 m-auto text-indigo-600 opacity-50"/></div>
                       </div>
                       <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-center">
                         <div className="h-10 w-full bg-pink-500 rounded-full blur-sm opacity-50 animate-pulse"></div>
                       </div>
                    </div>
                </div>
              </div>
           </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-pink-600 text-white text-center px-4">
           <Heart className="mx-auto h-16 w-16 mb-6 opacity-80" />
           <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to find your Life Partner?</h2>
           <p className="text-pink-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
             Your story begins here. Register today and explore a world of verified matches.
           </p>
           <Link
              href="/register"
              className="inline-flex h-14 items-center justify-center rounded-full bg-white px-10 text-base font-bold text-pink-600 shadow-xl transition-all hover:bg-slate-50 hover:scale-105"
            >
              Get Started for Free
            </Link>
        </section>
      </main>

      <footer className="bg-slate-50 dark:bg-slate-950 py-12 px-4 md:px-6 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link className="flex items-center font-bold text-2xl text-pink-600 mb-4" href="/">
              <Heart className="h-6 w-6 fill-pink-600 text-pink-600 mr-2" />
              Partner Hub
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">
              The premier matrimonial service finding the perfect match safely, securely, and smartly.
            </p>
          </div>
          <div>
             <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Quick Links</h4>
             <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
               <li><Link href="/login" className="hover:text-pink-600 transition-colors">Login</Link></li>
               <li><Link href="/register" className="hover:text-pink-600 transition-colors">Register</Link></li>
               <li><Link href="#" className="hover:text-pink-600 transition-colors">Success Stories</Link></li>
             </ul>
          </div>
          <div>
             <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Legal</h4>
             <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
               <li><Link href="#" className="hover:text-pink-600 transition-colors">Privacy Policy</Link></li>
               <li><Link href="#" className="hover:text-pink-600 transition-colors">Terms of Service</Link></li>
               <li><Link href="#" className="hover:text-pink-600 transition-colors">Safety Tips</Link></li>
             </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 text-center">
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} Partner Hub. All rights reserved.
            </p>
        </div>
      </footer>
    </div>
  );
}
