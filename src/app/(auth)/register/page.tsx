"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Link from "next/link";
import { Heart, Loader2, Upload } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNumber: "",
    age: "",
    gender: "Male",
    maritalStatus: "Never Married",
    lookingFor: "Any",
    searchRadius: "50",
    password: "",
    confirmPassword: "",
    address: "",
    religion: "",
    education: "",
    occupation: "",
    bio: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const uploadImageToCloudinary = async (file: File) => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      throw new Error("Cloudinary configuration is missing. Check .env.local");
    }

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", uploadPreset);

    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: "POST",
      body: data,
    });

    if (!res.ok) {
      const errResponse = await res.json().catch(() => ({}));
      throw new Error(errResponse?.error?.message || "Failed to upload image");
    }

    const json = await res.json();
    return json.secure_url; // Returns the uploaded image URL
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (Number(formData.age) < 18) {
      toast.error("You must be at least 18 years old.");
      return;
    }

    setIsLoading(true);

    try {
      let profileImageUrl = "";

      if (profileImageFile) {
        toast.loading("Uploading image...", { id: "upload" });
        profileImageUrl = await uploadImageToCloudinary(profileImageFile);
        toast.success("Image uploaded", { id: "upload" });
      } else {
        toast.error("Profile picture is required.");
        setIsLoading(false);
        return;
      }

      toast.loading("Registering account...", { id: "register" });
      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          profileImage: profileImageUrl,
          age: Number(formData.age),
          searchRadius: Number(formData.searchRadius),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message, { id: "register" });
        router.push(`/verify?email=${encodeURIComponent(formData.email)}`);
      } else {
        toast.error(data.message || "Registration failed", { id: "register" });
      }
    } catch (err: any) {
      toast.error(err.message || "An unexpected error occurred", { id: "register" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-gray-50/50">
       <Link href="/" className="mb-4 flex items-center justify-center font-bold text-2xl mt-8">
        <Heart className="mr-2 h-8 w-8 text-pink-500" />
        Partner Hub
      </Link>

      <div className="w-full max-w-2xl space-y-8 rounded-2xl bg-white p-6 shadow-xl ring-1 ring-gray-900/5 sm:p-10 mb-8">
        <div className="text-center">
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">Create an account</h2>
          <p className="mt-2 text-sm text-gray-500">Find your perfect match today.</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {/* Required Details */}
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Full Name *</label>
              <input required name="name" type="text" value={formData.name} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Email Address *</label>
              <input required name="email" type="email" value={formData.email} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Password *</label>
              <input required name="password" type="password" minLength={6} value={formData.password} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm" />
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Confirm Password *</label>
              <input required name="confirmPassword" type="password" minLength={6} value={formData.confirmPassword} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm" />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-900 mb-2">Contact Number *</label>
               <input required name="contactNumber" type="tel" value={formData.contactNumber} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm" />
            </div>
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2 lg:grid-cols-3">
               <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Age *</label>
                <input required name="age" type="number" min={18} value={formData.age} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Your Gender *</label>
                <select required name="gender" value={formData.gender} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm bg-white">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Marital Status *</label>
                <select required name="maritalStatus" value={formData.maritalStatus} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm bg-white">
                  <option value="Never Married">Never Married (Single)</option>
                  <option value="Divorced">Divorced</option>
                  <option value="Widowed">Widowed</option>
                  <option value="Awaiting Divorce">Awaiting Divorce</option>
                  <option value="Annulled">Annulled</option>
                </select>
              </div>
              
              {/* Match Preferences */}
              <div className="sm:col-span-2 lg:col-span-3 border-t border-gray-200 mt-2 pt-6">
                 <h3 className="text-sm font-semibold text-pink-600 uppercase tracking-wider mb-4">Match Preferences</h3>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Looking For *</label>
                <select required name="lookingFor" value={formData.lookingFor} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm bg-white">
                  <option value="Any">Anyone</option>
                  <option value="Female">Females Only</option>
                  <option value="Male">Males Only</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div className="sm:col-span-2 lg:col-span-2">
                <label className="block text-sm font-medium text-gray-900 mb-2">Search Radius (in kilometers) *</label>
                <div className="flex items-center gap-4">
                  <input required name="searchRadius" type="range" min="5" max="500" step="5" value={formData.searchRadius} onChange={handleChange} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-600" />
                  <span className="w-16 text-center font-semibold text-pink-600">{formData.searchRadius} km</span>
                </div>
              </div>
            </div>
            
            {/* Image Upload */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-900 mb-2">Profile Picture *</label>
               <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                  <div className="text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-300" aria-hidden="true" />
                    <div className="mt-4 flex text-sm leading-6 text-gray-600 justify-center">
                      <label htmlFor="file-upload" className="relative cursor-pointer rounded-md bg-white font-semibold text-pink-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-pink-600 focus-within:ring-offset-2 hover:text-pink-500">
                        <span>Upload a file</span>
                        <input id="file-upload" name="file-upload" type="file" accept="image/*" className="sr-only" onChange={(e) => {
                          if (e.target.files && e.target.files.length > 0) {
                             setProfileImageFile(e.target.files[0]);
                          }
                        }} />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    {profileImageFile && (
                      <p className="text-sm font-medium text-green-600 mt-2">Selected: {profileImageFile.name}</p>
                    )}
                    <p className="text-xs leading-5 text-gray-600">PNG, JPG, GIF up to 10MB</p>
                  </div>
                </div>
            </div>
          </div>

          <hr className="border-gray-200" />
          <h3 className="text-lg font-medium text-gray-900">Optional Details</h3>

          {/* Optional Details */}
           <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
             <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Address</label>
              <input name="address" type="text" value={formData.address} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Religion</label>
              <input name="religion" type="text" value={formData.religion} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm" />
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Education</label>
              <input name="education" type="text" value={formData.education} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm" />
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Occupation</label>
              <input name="occupation" type="text" value={formData.occupation} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm" />
            </div>
             <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-900 mb-2">Bio</label>
              <textarea name="bio" rows={3} value={formData.bio} onChange={handleChange} className="w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-pink-600 sm:text-sm" placeholder="Tell us a little about yourself..."></textarea>
            </div>
           </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full justify-center rounded-md bg-pink-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-pink-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 disabled:opacity-50 disabled:cursor-not-allowed items-center"
            >
               {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Account
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold leading-6 text-pink-600 hover:text-pink-500">
            Log in here
          </Link>
        </p>
      </div>
    </div>
  );
}
