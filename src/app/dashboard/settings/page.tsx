"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Bell, Lock, Shield, CreditCard, HelpCircle, Trash2, Webhook, EyeOff, KeyRound } from "lucide-react";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const { status } = useSession();
  const router = useRouter();

  const [activeMenu, setActiveMenu] = useState<"notifications" | "privacy" | "premium" | "help">("notifications");
  const [toggleState, setToggleState] = useState({
    emailAlerts: true,
    pushMatches: true,
    pushMessages: true,
    incognito: false,
    hideAge: false,
    hideDistance: false,
  });

  if (status === "unauthenticated") {
    router.push("/login");
    return null;
  }

  const handleToggle = (key: keyof typeof toggleState) => {
    setToggleState(prev => ({ ...prev, [key]: !prev[key] }));
    toast.success("Preference updated successfully.");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-8">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Navigation inside Settings */}
        <div className="w-full md:w-64 shrink-0 space-y-2">
            <Link href="/dashboard" className="inline-flex items-center text-slate-500 hover:text-pink-600 mb-6 transition-colors font-semibold">
              <ChevronLeft className="h-5 w-5 mr-1"/> Back to Dashboard
            </Link>
            
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Settings</h1>
            
            <nav className="space-y-1">
              <button 
                onClick={() => setActiveMenu("notifications")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeMenu === 'notifications' ? 'bg-white dark:bg-slate-900 text-pink-600 shadow-sm border border-slate-200 dark:border-slate-800' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/50'}`}
              >
                <Bell className="h-5 w-5" /> Notifications
              </button>
              <button 
                onClick={() => setActiveMenu("privacy")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeMenu === 'privacy' ? 'bg-white dark:bg-slate-900 text-pink-600 shadow-sm border border-slate-200 dark:border-slate-800' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/50'}`}
              >
                <Shield className="h-5 w-5" /> Privacy & Security
              </button>
              <button 
                onClick={() => setActiveMenu("premium")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeMenu === 'premium' ? 'bg-white dark:bg-slate-900 text-pink-600 shadow-sm border border-slate-200 dark:border-slate-800' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/50'}`}
              >
                <CreditCard className="h-5 w-5" /> Premium / Billing
              </button>
              <button 
                onClick={() => setActiveMenu("help")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeMenu === 'help' ? 'bg-white dark:bg-slate-900 text-pink-600 shadow-sm border border-slate-200 dark:border-slate-800' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/50'}`}
              >
                <HelpCircle className="h-5 w-5" /> Help & Support
              </button>
            </nav>
        </div>

        {/* Settings Content Area */}
        <div className="flex-1 bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
            
            {activeMenu === "notifications" && (
               <div className="p-6 md:p-8 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
                     <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                       <Bell className="h-6 w-6 text-pink-600"/> Notification Preferences
                     </h2>
                     <p className="text-slate-500 text-sm mt-1">Control how you want to be notified about matches and messages.</p>
                  </div>
                  
                  <div className="space-y-6">
                     <div className="flex items-center justify-between">
                        <div>
                           <h4 className="font-semibold text-slate-800 dark:text-slate-200">Email Alerts</h4>
                           <p className="text-sm text-slate-500">Receive emails for new matches and connection requests.</p>
                        </div>
                        <button 
                          onClick={() => handleToggle('emailAlerts')} 
                          className={`w-12 h-6 rounded-full transition-colors relative ${toggleState.emailAlerts ? 'bg-pink-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                        >
                          <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${toggleState.emailAlerts ? 'translate-x-6' : 'translate-x-0'}`}></span>
                        </button>
                     </div>
                     <div className="flex items-center justify-between">
                        <div>
                           <h4 className="font-semibold text-slate-800 dark:text-slate-200">Push Notifications for Matches</h4>
                           <p className="text-sm text-slate-500">Get notified immediately when someone accepts your request.</p>
                        </div>
                        <button 
                          onClick={() => handleToggle('pushMatches')} 
                          className={`w-12 h-6 rounded-full transition-colors relative ${toggleState.pushMatches ? 'bg-pink-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                        >
                          <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${toggleState.pushMatches ? 'translate-x-6' : 'translate-x-0'}`}></span>
                        </button>
                     </div>
                     <div className="flex items-center justify-between">
                        <div>
                           <h4 className="font-semibold text-slate-800 dark:text-slate-200">Push Notifications for Messages</h4>
                           <p className="text-sm text-slate-500">Get notified when your connections send you a message.</p>
                        </div>
                        <button 
                          onClick={() => handleToggle('pushMessages')} 
                          className={`w-12 h-6 rounded-full transition-colors relative ${toggleState.pushMessages ? 'bg-pink-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                        >
                          <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${toggleState.pushMessages ? 'translate-x-6' : 'translate-x-0'}`}></span>
                        </button>
                     </div>
                  </div>
               </div>
            )}

            {activeMenu === "privacy" && (
               <div className="p-6 md:p-8 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
                     <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                       <Shield className="h-6 w-6 text-pink-600"/> Privacy & Security
                     </h2>
                     <p className="text-slate-500 text-sm mt-1">Manage your visibility and secure your account.</p>
                  </div>
                  
                  <div className="space-y-6 mb-8 border-b border-slate-200 dark:border-slate-800 pb-8">
                     <div className="flex items-center justify-between">
                        <div className="pr-4">
                           <h4 className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2"><EyeOff className="h-4 w-4"/> Incognito Mode</h4>
                           <p className="text-sm text-slate-500 mt-1">Hide your profile from the Discover page. You will only be seen by people you explicitly send connection requests to.</p>
                        </div>
                        <button 
                          onClick={() => handleToggle('incognito')} 
                          className={`w-12 h-6 rounded-full shrink-0 transition-colors relative ${toggleState.incognito ? 'bg-pink-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                        >
                          <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${toggleState.incognito ? 'translate-x-6' : 'translate-x-0'}`}></span>
                        </button>
                     </div>
                     <div className="flex items-center justify-between">
                        <div className="pr-4">
                           <h4 className="font-semibold text-slate-800 dark:text-slate-200">Hide My Age</h4>
                           <p className="text-sm text-slate-500 mt-1">Don't show your exact age on your public profile card.</p>
                        </div>
                        <button 
                          onClick={() => handleToggle('hideAge')} 
                          className={`w-12 h-6 rounded-full shrink-0 transition-colors relative ${toggleState.hideAge ? 'bg-pink-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                        >
                          <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${toggleState.hideAge ? 'translate-x-6' : 'translate-x-0'}`}></span>
                        </button>
                     </div>
                     <div className="flex items-center justify-between">
                        <div className="pr-4">
                           <h4 className="font-semibold text-slate-800 dark:text-slate-200">Hide Distance</h4>
                           <p className="text-sm text-slate-500 mt-1">Don't show how far away you are from potential matches.</p>
                        </div>
                        <button 
                          onClick={() => handleToggle('hideDistance')} 
                          className={`w-12 h-6 rounded-full shrink-0 transition-colors relative ${toggleState.hideDistance ? 'bg-pink-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                        >
                          <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${toggleState.hideDistance ? 'translate-x-6' : 'translate-x-0'}`}></span>
                        </button>
                     </div>
                  </div>

                  <div className="space-y-4">
                     <h3 className="font-bold text-slate-900 dark:text-white">Account Security</h3>
                     <button className="flex items-center gap-3 text-slate-700 dark:text-slate-300 hover:text-pink-600 font-medium px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-pink-300 transition-colors w-full sm:w-auto">
                        <KeyRound className="h-5 w-5" /> Change Password
                     </button>
                  </div>

                  <div className="mt-12 pt-6 border-t border-red-100 dark:border-red-900">
                     <h3 className="font-bold text-red-600 mb-2">Danger Zone</h3>
                     <p className="text-sm text-slate-500 mb-4">Deleting your account is permanent and cannot be undone.</p>
                     <button className="flex items-center justify-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950/30 dark:hover:bg-red-900/50 px-6 py-2.5 rounded-xl font-semibold transition-colors">
                       <Trash2 className="h-4 w-4" /> Delete Account
                     </button>
                  </div>
               </div>
            )}

            {activeMenu === "premium" && (
               <div className="p-6 md:p-8 animate-in fade-in slide-in-from-right-4 duration-300 flex flex-col items-center justify-center text-center py-16">
                  <div className="h-20 w-20 bg-gradient-to-tr from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-yellow-200 dark:shadow-none">
                     <Webhook className="h-10 w-10 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Partner Hub Premium</h2>
                  <p className="text-slate-500 mb-8 max-w-md">Upgrade to get unlimited swipes, see who liked your profile, and boost your visibility in the Discover page.</p>
                  
                  <button className="bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 px-8 py-3 rounded-full text-white font-bold shadow-lg shadow-yellow-200 dark:shadow-none transition-transform hover:scale-105">
                     View Subscription Plans
                  </button>
               </div>
            )}

            {activeMenu === "help" && (
               <div className="p-6 md:p-8 animate-in fade-in slide-in-from-right-4 duration-300">
                   <div className="mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
                     <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                       <HelpCircle className="h-6 w-6 text-pink-600"/> Help & Support
                     </h2>
                     <p className="text-slate-500 text-sm mt-1">Get assistance and find answers to common questions.</p>
                  </div>
                  
                  <div className="space-y-4">
                     <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow cursor-pointer">
                        <h4 className="font-bold text-slate-800 dark:text-white">Safety Tips</h4>
                        <p className="text-sm text-slate-500 mt-1">Learn how to stay safe while matching and meeting people offline.</p>
                     </div>
                     <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow cursor-pointer">
                        <h4 className="font-bold text-slate-800 dark:text-white">Frequently Asked Questions</h4>
                        <p className="text-sm text-slate-500 mt-1">Browse our FAQs to learn more about how Partner Hub matching algorithms work.</p>
                     </div>
                     <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow cursor-pointer">
                        <h4 className="font-bold text-slate-800 dark:text-white">Contact Us</h4>
                        <p className="text-sm text-slate-500 mt-1">Submit a ticket if you're experiencing technical issues.</p>
                     </div>
                  </div>
               </div>
            )}
            
        </div>
      </div>
    </div>
  );
}
