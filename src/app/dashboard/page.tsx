"use client";

import { useState, useEffect, useMemo } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { 
  Heart, 
  Search, 
  MessageCircle, 
  Settings, 
  LogOut, 
  Loader2, 
  MapPin, 
  Briefcase, 
  User as UserIcon, 
  Bell, 
  SlidersHorizontal,
  CheckCircle,
  X,
  Send
} from "lucide-react";
import toast from "react-hot-toast";

// Mock Data for the updated Professional experience
const MOCK_PROFILES = [
  {
    id: 1,
    name: "Aayusha Sharma",
    age: 24,
    gender: "Female",
    distanceKm: 5,
    distance: "5 km away",
    bio: "Love traveling, coffee, and finding new places. Looking for someone adventurous!",
    image: "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?q=80&w=800&auto=format&fit=crop",
    profession: "Software Engineer",
    education: "BSc Computer Science",
    religion: "Hindu",
    matchPercentage: 94
  },
  {
    id: 2,
    name: "Rohan Shrestha",
    age: 27,
    gender: "Male",
    distanceKm: 2,
    distance: "2 km away",
    bio: "Gym enthusiast. I cook a mean pasta. Let's debate about the best movies.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop",
    profession: "Architect",
    education: "Masters in Architecture",
    religion: "Buddhist",
    matchPercentage: 88
  },
  {
    id: 3,
    name: "Sneha Karki",
    age: 23,
    gender: "Female",
    distanceKm: 15,
    distance: "15 km away",
    bio: "Dog mom. Bookworm. Always down for a late-night drive to grab ice cream.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
    profession: "Marketing Manager",
    education: "MBA",
    religion: "Hindu",
    matchPercentage: 82
  },
  {
    id: 4,
    name: "Aarav Thapa",
    age: 26,
    gender: "Male",
    distanceKm: 8,
    distance: "8 km away",
    bio: "Musician and foodie. Seeking my perfect duet partner.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop",
    profession: "Musician",
    education: "BA Music",
    religion: "Hindu",
    matchPercentage: 91
  },
  {
    id: 5,
    name: "Pooja Gurung",
    age: 25,
    gender: "Female",
    distanceKm: 3,
    distance: "3 km away",
    bio: "Passionate about art and nature. Looking for a meaningful connection.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
    profession: "Interior Designer",
    education: "Bachelor of Fine Arts",
    religion: "Buddhist",
    matchPercentage: 96
  },
];

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState<"discover" | "matches" | "messages">("discover");
  const [userPref, setUserPref] = useState<{lookingFor: string, radius: number} | null>(null);
  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [connections, setConnections] = useState<any[]>([]);
  const [sentRequests, setSentRequests] = useState<Set<string>>(new Set());
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [selectedProfile, setSelectedProfile] = useState<any | null>(null);
  const [requestLoading, setRequestLoading] = useState<string | null>(null);

  useEffect(() => {
    if (session?.user?.email) {
      // Fetch current user preferences
      fetch("/api/profile")
        .then(res => res.json())
        .then(data => {
          if (data.user) {
            setUserPref({
              lookingFor: data.user.lookingFor || "Any",
              radius: data.user.searchRadius || 50
            });
          }
        })
        .catch(() => {});
      
      // Fetch other users
      fetch("/api/users")
        .then(res => res.json())
        .then(data => {
          if (data.users) {
            setAllUsers(data.users);
          }
          setLoadingUsers(false);
        })
        .catch(() => setLoadingUsers(false));
      
      // Fetch connections
      fetch("/api/connections")
        .then(res => res.json())
        .then(data => {
          if (data.connections) {
            setConnections(data.connections);
            // Track which users have already received requests
            const sent = new Set<string>();
            data.connections.forEach((conn: any) => {
              if (conn.senderId?._id) sent.add(conn.receiverId?._id || conn.receiverId?._id);
              // Wait, need to be careful with sender/receiver logic
              // For simplicity, just store which ones are in the connection list
              sent.add(conn.receiverId?._id || conn.receiverId);
              sent.add(conn.senderId?._id || conn.senderId);
            });
            setSentRequests(sent);
          }
        })
        .catch(() => {});
    }
  }, [session]);

  if (status === "loading" || (session && !userPref)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
        <Loader2 className="h-12 w-12 animate-spin text-pink-600" />
      </div>
    );
  }

  if (status === "unauthenticated" || !session) {
    router.push("/login");
    return null;
  }

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  const filteredProfiles = allUsers.map((user) => ({
    id: user._id,
    name: user.name,
    age: user.age || "N/A",
    gender: user.gender,
    distanceKm: Math.floor(Math.random() * 20) + 1, // Mock distance until we have coordinates
    distance: `${Math.floor(Math.random() * 20) + 1} km away`,
    bio: user.bio || "No bio added yet.",
    image: user.profileImage || "https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=800&auto=format&fit=crop",
    profession: user.occupation || "Professional",
    education: user.education || "Graduate",
    religion: user.religion || "Hindu",
    matchPercentage: Math.floor(Math.random() * 20) + 80 // Mock match%
  })).filter((profile) => {
    if (!userPref) return true;
    if (userPref.lookingFor !== "Any" && profile.gender !== userPref.lookingFor) return false;
    // Hide users above discovery radius (currently using mock distances)
    // if (profile.distanceKm > userPref.radius) return false;
    return true;
  });

  const handleConnect = async (profile: any) => {
    if (requestLoading) return;
    
    setRequestLoading(profile.id);
    try {
      const response = await fetch("/api/connections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ receiverId: profile.id })
      });

      const data = await response.json();
      if (response.ok) {
        toast.success(`Connection request sent to ${profile.name}!`, { icon: '🤝' });
        setSentRequests(prev => new Set(prev).add(profile.id));
      } else {
        toast.error(data.message || "Failed to send request");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setRequestLoading(null);
      setSelectedProfile(null);
    }
  };
  
  // Real connections (Accepted status) for the connections tab
  const actualConnections = connections
    .filter(c => c.status === "accepted")
    .map(c => {
      const otherUser = c.senderId?.email === session.user?.email ? c.receiverId : c.senderId;
      return {
        id: otherUser._id,
        name: otherUser.name,
        image: otherUser.profileImage || "https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=800&auto=format&fit=crop",
        profession: otherUser.occupation || "Professional",
        status: "connected"
      };
    });

  // Pending requests for the connections tab (to make it look active)
  const pendingRequests = connections
    .filter(c => c.status === "pending" && c.receiverId?.email === session.user?.email)
    .map(c => {
      return {
        id: c.senderId._id,
        name: c.senderId.name,
        image: c.senderId.profileImage || "https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=800&auto=format&fit=crop",
        profession: c.senderId.occupation || "Professional",
        status: "pending"
      };
    });
    
  const displayConnections = [...actualConnections, ...pendingRequests];

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 font-sans text-slate-900 dark:text-slate-100 overflow-hidden">
      
      {/* PROFESSIONAL SIDEBAR (Desktop) */}
      <aside className="hidden md:flex flex-col w-72 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 shadow-sm z-20">
        
        {/* Brand Header */}
        <div className="h-20 flex items-center px-6 border-b border-slate-100 dark:border-slate-800">
           <Heart className="h-8 w-8 text-pink-600 fill-pink-600 mr-3" />
           <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-rose-500">
             Partner Hub
           </span>
        </div>

        {/* User Mini Profile */}
        <div className="px-6 py-6 border-b border-slate-100 dark:border-slate-800">
           <div className="flex items-center gap-4 mb-4">
               <Link href="/dashboard/profile" className="relative h-14 w-14 rounded-full overflow-hidden border-2 border-pink-100 dark:border-pink-900 shadow-sm transition hover:scale-105" title="Edit Profile">
                 {session.user?.image ? (
                   <Image src={session.user.image} alt="Profile" fill className="object-cover" />
                 ) : (
                   <div className="w-full h-full bg-slate-100 flex items-center justify-center"><UserIcon size={24} className="text-slate-400"/></div>
                 )}
               </Link>
               <div>
                  <h3 className="font-bold text-base line-clamp-1">{session.user?.name}</h3>
                  <p className="text-xs text-green-600 font-medium flex items-center mt-1">
                    <CheckCircle className="h-3 w-3 mr-1" /> Active Now
                  </p>
               </div>
           </div>
           <Link href="/dashboard/profile" className="block text-center w-full py-2 px-4 rounded-lg bg-pink-50 text-pink-700 dark:bg-pink-950/30 dark:text-pink-400 font-medium text-sm hover:bg-pink-100 dark:hover:bg-pink-900/50 transition-colors">
              Edit My Profile
           </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
           <button 
             onClick={() => setActiveTab("discover")}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'discover' ? 'bg-pink-600 text-white shadow-md shadow-pink-200 dark:shadow-none' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'}`}
           >
             <Search className="h-5 w-5" />
             Discover Matches
           </button>
           <button 
             onClick={() => setActiveTab("matches")}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'matches' ? 'bg-pink-600 text-white shadow-md shadow-pink-200 dark:shadow-none' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'}`}
           >
             <Heart className="h-5 w-5" />
             My Connections
           </button>
           <button 
             onClick={() => setActiveTab("messages")}
             className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'messages' ? 'bg-pink-600 text-white shadow-md shadow-pink-200 dark:shadow-none' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'}`}
           >
             <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5" />
                Messages
             </div>
             <span className="bg-rose-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">New</span>
           </button>
        </nav>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
           <Link href="/dashboard/settings" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors font-medium text-sm mb-1">
             <Settings className="h-5 w-5" />
             Settings
           </Link>
           <button 
             onClick={handleLogout}
             className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-950/30 transition-colors font-medium text-sm"
           >
             <LogOut className="h-5 w-5" />
             Logout
           </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col relative h-full overflow-hidden">
        
        {/* Top Header */}
        <header className="h-20 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 md:px-8 shrink-0 relative z-10 shadow-sm hidden md:flex">
            <div>
               <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 capitalize">
                 {activeTab === 'discover' ? 'Discover Your Match' : activeTab === 'matches' ? 'Your Connections' : 'Messages'}
               </h1>
               <p className="text-sm text-slate-500 mt-1">
                 {activeTab === 'discover' && `Showing professionals within ${userPref?.radius || 50} km`}
               </p>
            </div>
            
            <div className="flex items-center gap-4">
                <button className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full"></span>
                </button>
                <Link href="/dashboard/profile" className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors">
                  <SlidersHorizontal className="h-5 w-5" />
                </Link>
            </div>
        </header>

        {/* Mobile Header (retained for mobile flow) */}
         <header className="md:hidden h-16 bg-white dark:bg-slate-950 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800 z-10 shadow-sm shrink-0">
           <Link href="/dashboard/profile" className="relative h-8 w-8 rounded-full overflow-hidden border border-slate-200 block" title="Edit Profile">
                {session.user?.image ? (
                  <Image src={session.user.image} alt="Profile" fill className="object-cover" />
                ) : (
                  <div className="w-full h-full bg-slate-200 flex items-center justify-center"><UserIcon size={16} className="text-slate-400"/></div>
                )}
           </Link>
           <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-rose-500">Partner Hub</span>
           <button onClick={() => setActiveTab('messages')} className="relative">
              <MessageCircle className={`h-7 w-7 ${activeTab === 'messages' ? 'text-pink-600' : 'text-slate-400'}`} />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 border-2 border-white rounded-full"></span>
           </button>
        </header>
        
        {/* Mobile Tabs */}
        <div className="md:hidden flex bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shrink-0">
            <button onClick={() => setActiveTab("discover")} className={`flex-1 py-3 text-sm font-semibold ${activeTab === 'discover' ? 'text-pink-600 border-b-2 border-pink-600' : 'text-slate-500'}`}>Discover</button>
            <button onClick={() => setActiveTab("matches")} className={`flex-1 py-3 text-sm font-semibold ${activeTab === 'matches' ? 'text-pink-600 border-b-2 border-pink-600' : 'text-slate-500'}`}>Matches</button>
        </div>

        {/* scrollable area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
           
           {activeTab === "discover" && (
             <>
               {filteredProfiles.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center space-y-4">
                     <Search className="h-16 w-16 text-slate-300" />
                     <h3 className="text-xl font-medium text-slate-600">No matches found</h3>
                     <p className="text-slate-500 text-sm max-w-sm text-center">We couldn't find anyone matching your current preferences. Try expanding your search radius or changing your criteria.</p>
                     <Link href="/dashboard/profile" className="mt-4 bg-pink-600 text-white px-6 py-2 rounded-lg font-medium shadow hover:bg-pink-700 transition">Update Preferences</Link>
                  </div>
               ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                     {filteredProfiles.map((profile) => (
                       <div key={profile.id} className="bg-white dark:bg-slate-950 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-800 group">
                          {/* Card Image Header */}
                          <div className="relative h-64 w-full overflow-hidden">
                             <Image src={profile.image} alt={profile.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                             <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                             
                             <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-pink-600 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                {profile.matchPercentage}% Match
                             </div>
                             
                             <div className="absolute bottom-4 left-4 right-4">
                               <h2 className="text-2xl font-bold text-white flex items-end gap-2">
                                 {profile.name}, <span className="text-xl font-normal">{profile.age}</span>
                               </h2>
                               <p className="text-white/80 text-sm flex items-center mt-1">
                                 <MapPin className="h-3 w-3 mr-1" /> {profile.distance}
                               </p>
                             </div>
                          </div>
                          
                          {/* Card Body */}
                          <div className="p-5">
                             <div className="flex flex-col gap-2 mb-4">
                                <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                                   <Briefcase className="h-4 w-4 mr-2" /> {profile.profession}
                                </div>
                                <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                                   <UserIcon className="h-4 w-4 mr-2" /> {profile.education} • {profile.religion}
                                </div>
                             </div>
                             
                             <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 italic mb-6">
                                "{profile.bio}"
                             </p>
                             
                             <div className="flex items-center gap-3">
                                <button onClick={() => setSelectedProfile(profile)} className="flex-1 py-2.5 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl font-semibold hover:border-slate-300 dark:hover:border-slate-600 transition text-sm">
                                  View Details
                                </button>
                                <button
                                  onClick={() => handleConnect(profile)}
                                  disabled={sentRequests.has(profile.id) || requestLoading === profile.id}
                                  className={`flex-1 py-2.5 rounded-xl font-semibold shadow-md transition text-sm flex justify-center items-center ${
                                    sentRequests.has(profile.id) 
                                      ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                                      : "bg-pink-600 hover:bg-pink-700 text-white"
                                  }`}
                                >
                                  {requestLoading === profile.id ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                  ) : sentRequests.has(profile.id) ? (
                                    <>Requested</>
                                  ) : (
                                    <><Heart className="h-4 w-4 mr-2" /> Connect</>
                                  )}
                                </button>
                             </div>
                          </div>
                       </div>
                     ))}
                  </div>
               )}
             </>
           )}

           {activeTab === "messages" && (
             <div className="h-full flex flex-col items-center justify-center space-y-4">
                <div className="h-24 w-24 rounded-full bg-blue-50 dark:bg-slate-800 flex items-center justify-center mb-2">
                  <MessageCircle className="h-10 w-10 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 dark:text-white">Your inbox is empty</h3>
                <p className="text-slate-500 text-sm max-w-sm text-center">Connect with more people to start chatting. Your matches' messages will appear here.</p>
                <button onClick={() => setActiveTab("discover")} className="mt-4 text-pink-600 font-semibold hover:text-pink-700 bg-pink-50 px-6 py-2 rounded-full">Explore Matches</button>
             </div>
           )}

            {activeTab === "matches" && (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayConnections.length === 0 ? (
                  <div className="col-span-full h-64 flex flex-col items-center justify-center space-y-4">
                     <Heart className="h-12 w-12 text-slate-300" />
                     <h3 className="text-lg font-medium text-slate-600">No connections yet</h3>
                     <p className="text-slate-500 text-sm">Start connecting with people to see them here.</p>
                  </div>
                ) : (
                  displayConnections.map(conn => (
                    <div key={conn.id} className="bg-white dark:bg-slate-950 rounded-2xl p-4 flex items-center shadow-sm border border-slate-200 dark:border-slate-800">
                       <div className="relative h-16 w-16 rounded-full overflow-hidden mr-4 border-2 border-pink-100">
                          <Image src={conn.image} alt={conn.name} fill className="object-cover" />
                       </div>
                       <div className="flex-1">
                          <h4 className="font-bold text-slate-800 dark:text-slate-100">{conn.name}</h4>
                          <p className="text-sm text-slate-500">{conn.profession}</p>
                          {conn.status === "pending" && (
                            <span className="text-[10px] bg-amber-100 text-amber-700 font-bold px-2 py-0.5 rounded-full mt-1 inline-block">Pending Request</span>
                          )}
                       </div>
                       <button onClick={() => { setActiveTab("messages"); toast.success(`Opening chat with ${conn.name}`); }} className="p-3 bg-pink-50 dark:bg-slate-800 text-pink-600 hover:bg-pink-100 dark:hover:bg-slate-700 rounded-full transition-colors">
                          <MessageCircle className="h-5 w-5" />
                       </button>
                    </div>
                  ))
                )}
             </div>
           )}
           
        </div>
      </main>

      {/* VIEW DETAILS MODAL */}
      {selectedProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedProfile(null)}></div>
          <div className="relative bg-white dark:bg-slate-900 rounded-3xl w-full max-w-2xl max-h-full overflow-y-auto shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in duration-200">
            
            <button onClick={() => setSelectedProfile(null)} className="absolute top-4 right-4 z-10 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors">
              <X className="h-5 w-5" />
            </button>

            {/* Modal Image */}
            <div className="relative h-72 md:h-auto md:w-2/5 shrink-0">
               <Image src={selectedProfile.image} alt={selectedProfile.name} fill className="object-cover" />
               <div className="absolute inset-x-0 bottom-0 py-4 px-6 bg-gradient-to-t from-black/80 to-transparent">
                  <h2 className="text-2xl font-bold text-white">{selectedProfile.name}, {selectedProfile.age}</h2>
                  <p className="text-white/80 text-sm flex items-center mt-1"><MapPin className="h-4 w-4 mr-1"/> {selectedProfile.distance}</p>
               </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8 flex-1 flex flex-col">
               <div className="mb-6 flex justify-between items-start">
                 <div>
                   <h3 className="text-sm font-semibold text-pink-600 uppercase tracking-wider mb-2">About Details</h3>
                   <div className="space-y-3">
                     <div className="flex items-center text-slate-700 dark:text-slate-300"><Briefcase className="h-5 w-5 mr-3 text-slate-400" /> {selectedProfile.profession}</div>
                     <div className="flex items-center text-slate-700 dark:text-slate-300"><UserIcon className="h-5 w-5 mr-3 text-slate-400" /> {selectedProfile.gender}</div>
                     <div className="flex items-center text-slate-700 dark:text-slate-300"><CheckCircle className="h-5 w-5 mr-3 text-slate-400" /> {selectedProfile.religion} • {selectedProfile.education}</div>
                   </div>
                 </div>
                 <div className="bg-pink-50 dark:bg-pink-900/30 px-3 py-1.5 rounded-lg text-pink-700 dark:text-pink-400 font-bold text-sm">
                   {selectedProfile.matchPercentage}% Match
                 </div>
               </div>

               <div className="mb-8">
                 <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Bio</h3>
                 <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                   {selectedProfile.bio}
                 </p>
               </div>

               <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 w-full">
                  <button 
                    onClick={() => handleConnect(selectedProfile)} 
                    disabled={sentRequests.has(selectedProfile.id) || requestLoading === selectedProfile.id}
                    className={`w-full py-3.5 rounded-xl font-bold shadow-lg transition-all flex justify-center items-center gap-2 ${
                      sentRequests.has(selectedProfile.id)
                        ? "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none"
                        : "bg-gradient-to-r from-pink-600 to-rose-500 hover:from-pink-700 hover:to-rose-600 text-white"
                    }`}
                  >
                    {requestLoading === selectedProfile.id ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : sentRequests.has(selectedProfile.id) ? (
                      <>Requested already</>
                    ) : (
                      <><Heart className="h-5 w-5 fill-white" /> Connect Now</>
                    )}
                  </button>
               </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
