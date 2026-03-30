"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Link from "next/link";
import { ChevronLeft, Loader2, Save, User as UserIcon } from "lucide-react";
import Image from "next/image";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    maritalStatus: "",
    lookingFor: "",
    searchRadius: "",
    contactNumber: "",
    address: "",
    religion: "",
    education: "",
    occupation: "",
    bio: "",
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && session?.user?.email) {
      fetchProfile();
    }
  }, [status, session, router]);

  const fetchProfile = async () => {
    try {
      const res = await fetch("/api/profile");
      const data = await res.json();
      if (res.ok && data.user) {
        setFormData({
          name: data.user.name || "",
          age: data.user.age || "",
          gender: data.user.gender || "",
          maritalStatus: data.user.maritalStatus || "Never Married",
          lookingFor: data.user.lookingFor || "Any",
          searchRadius: data.user.searchRadius?.toString() || "50",
          contactNumber: data.user.contactNumber || "",
          address: data.user.address || "",
          religion: data.user.religion || "",
          education: data.user.education || "",
          occupation: data.user.occupation || "",
          bio: data.user.bio || "",
        });
      } else {
        toast.error("Failed to load profile details.");
      }
    } catch (err) {
      toast.error("Something went wrong while loading profile.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
           ...formData, 
           age: Number(formData.age),
           searchRadius: Number(formData.searchRadius) 
        }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "Profile updated!");
      } else {
        toast.error(data.message || "Failed to update profile.");
      }
    } catch (err) {
      toast.error("Failed to save changes.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading || status === "loading") {
    return <div className="min-h-screen flex justify-center items-center bg-slate-50 dark:bg-slate-950"><Loader2 className="animate-spin text-pink-500 h-10 w-10"/></div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 sm:p-8">
      <div className="max-w-3xl mx-auto">
        
        <Link href="/dashboard" className="inline-flex items-center text-slate-500 hover:text-pink-600 mb-6 transition-colors font-semibold">
          <ChevronLeft className="h-5 w-5 mr-1"/> Back to Matches
        </Link>
        
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-800">
           
           {/* Header Cover */}
           <div className="h-40 bg-gradient-to-r from-pink-500 to-rose-400 relative">
              <div className="absolute -bottom-16 left-8 h-32 w-32 rounded-full border-4 border-white dark:border-slate-900 overflow-hidden bg-slate-200 shadow-xl">
                  {session?.user?.image ? (
                     <Image src={session.user.image} alt="Profile" fill className="object-cover" />
                  ) : (
                     <div className="w-full h-full flex items-center justify-center"><UserIcon className="h-12 w-12 text-slate-400"/></div>
                  )}
              </div>
           </div>
           
           <div className="pt-20 px-8 pb-8">
             <div className="flex justify-between items-end mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
                 <div>
                   <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-1">Edit Profile</h1>
                   <p className="text-slate-500 text-sm">Update your personal information to get better matches.</p>
                 </div>
                 <div className="hidden sm:block">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-200">
                        ✓ Account Verified
                    </span>
                 </div>
             </div>
             
             <form onSubmit={handleSave} className="space-y-6">
               <div className="grid grid-cols-1 gap-y-6 gap-x-6 sm:grid-cols-2">
                 <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                   <input required name="name" type="text" value={formData.name} onChange={handleChange} className="mt-1 block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 px-4 shadow-sm focus:border-pink-500 focus:ring-pink-500 text-slate-900 dark:text-white transition-all" />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Age</label>
                   <input required name="age" type="number" min={18} value={formData.age} onChange={handleChange} className="mt-1 block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 px-4 shadow-sm focus:border-pink-500 focus:ring-pink-500 text-slate-900 dark:text-white transition-all" />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Gender</label>
                    <select required name="gender" value={formData.gender} onChange={handleChange} className="mt-1 block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 px-4 shadow-sm focus:border-pink-500 focus:ring-pink-500 text-slate-900 dark:text-white transition-all">
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Marital Status</label>
                    <select required name="maritalStatus" value={formData.maritalStatus} onChange={handleChange} className="mt-1 block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 px-4 shadow-sm focus:border-pink-500 focus:ring-pink-500 text-slate-900 dark:text-white transition-all">
                      <option value="Never Married">Never Married (Single)</option>
                      <option value="Divorced">Divorced</option>
                      <option value="Widowed">Widowed</option>
                      <option value="Awaiting Divorce">Awaiting Divorce</option>
                      <option value="Annulled">Annulled</option>
                    </select>
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Contact Number</label>
                   <input required name="contactNumber" type="text" value={formData.contactNumber} onChange={handleChange} className="mt-1 block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 px-4 shadow-sm focus:border-pink-500 focus:ring-pink-500 text-slate-900 dark:text-white transition-all" />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Location (Address)</label>
                   <input name="address" type="text" value={formData.address} onChange={handleChange} className="mt-1 block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 px-4 shadow-sm focus:border-pink-500 focus:ring-pink-500 text-slate-900 dark:text-white transition-all" />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Religion</label>
                   <input name="religion" type="text" value={formData.religion} onChange={handleChange} className="mt-1 block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 px-4 shadow-sm focus:border-pink-500 focus:ring-pink-500 text-slate-900 dark:text-white transition-all" />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Education</label>
                   <input name="education" type="text" value={formData.education} onChange={handleChange} className="mt-1 block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 px-4 shadow-sm focus:border-pink-500 focus:ring-pink-500 text-slate-900 dark:text-white transition-all" />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Profession / Occupation</label>
                   <input name="occupation" type="text" value={formData.occupation} onChange={handleChange} className="mt-1 block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 px-4 shadow-sm focus:border-pink-500 focus:ring-pink-500 text-slate-900 dark:text-white transition-all" />
                 </div>
                 <div className="sm:col-span-2">
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">About Me (Bio)</label>
                   <textarea rows={4} name="bio" value={formData.bio} onChange={handleChange} className="mt-1 block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 px-4 shadow-sm focus:border-pink-500 focus:ring-pink-500 text-slate-900 dark:text-white transition-all" placeholder="Write something interesting about yourself..."></textarea>
                 </div>
                 
                 {/* Match Preferences */}
                 <div className="sm:col-span-2 border-t border-slate-200 dark:border-slate-800 mt-2 pt-6">
                    <h3 className="text-sm font-semibold text-pink-600 uppercase tracking-wider mb-4">Match Preferences</h3>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Looking For</label>
                   <select required name="lookingFor" value={formData.lookingFor} onChange={handleChange} className="mt-1 block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3 px-4 shadow-sm focus:border-pink-500 focus:ring-pink-500 text-slate-900 dark:text-white transition-all">
                     <option value="Any">Anyone</option>
                     <option value="Female">Females Only</option>
                     <option value="Male">Males Only</option>
                     <option value="Other">Other</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Search Radius ({formData.searchRadius} km)</label>
                   <div className="mt-4 flex items-center">
                     <input required name="searchRadius" type="range" min="5" max="500" step="5" value={formData.searchRadius} onChange={handleChange} className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-pink-600" />
                   </div>
                 </div>
               </div>

               <div className="pt-6 flex justify-end border-t border-slate-200 dark:border-slate-800">
                 <button
                   type="submit"
                   disabled={isSaving}
                   className="inline-flex justify-center items-center rounded-xl bg-pink-600 py-3 px-8 text-sm font-bold text-white shadow-md transition-all hover:bg-pink-700 hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                 >
                   {isSaving ? <Loader2 className="mr-2 h-5 w-5 animate-spin"/> : <Save className="mr-2 h-5 w-5"/>}
                   Save Changes
                 </button>
               </div>
             </form>
             
           </div>
        </div>
      </div>
    </div>
  );
}
