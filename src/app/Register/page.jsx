// components/auth/RegisterForm.jsx
"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Camera, Loader2, User, AtSign, Mail, Lock } from "lucide-react";

import Link from "next/link";

export default function RegisterForm() {
  const router = useRouter();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAvatarClick = () => fileInputRef.current.click();

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Password mismatch hocche, abar check koro");
      return;
    }

    setLoading(true);
    try {
      let avatarUrl = "";
      if (avatarFile) {
        const uploadFormData = new FormData();
        uploadFormData.append("file", avatarFile);
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: uploadFormData,
        });
        const uploadData = await uploadRes.json();
        avatarUrl = uploadData.url;
      }

      const { error: signUpError } = await authClient.signUp.email({
        email: formData.email,
        password: formData.password,
        name: formData.name,
        username: formData.username,
        avatar: avatarUrl,
      });

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      router.push("/chat");
    } catch (err) {
      setError("Kichu ekta somossa hoyeche, abar try koro");
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full max-w-md">
      {/* Glow behind card */}
      <div className="absolute -inset-1 bg-gradient-to-br from-emerald-500/30 via-emerald-400/10 to-transparent rounded-[2rem] blur-2xl" />

      <div className="relative bg-white/[0.04] backdrop-blur-2xl border border-white/10 rounded-[2rem] shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-8">
        {/* Top accent line */}
        <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />

        <div className="text-center mb-8">
          <h1
            className="text-3xl font-semibold text-white tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Create account
          </h1>
          <p className="text-zinc-400 text-sm mt-1.5">
            Ekhane join koro, kotha bola shuru koro
          </p>
        </div>

        {/* Avatar upload */}
        <div className="flex justify-center mb-7">
          <div
            onClick={handleAvatarClick}
            className="relative w-24 h-24 rounded-full cursor-pointer group"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />
            <div className="relative w-24 h-24 rounded-full bg-white/[0.06] border border-white/15 group-hover:border-emerald-400/60 flex items-center justify-center overflow-hidden transition-all duration-300">
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt="avatar preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <Camera
                  className="text-zinc-500 group-hover:text-emerald-400 transition-colors duration-300"
                  size={24}
                />
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                <span className="text-white text-[11px] font-medium">
                  Upload
                </span>
              </div>
            </div>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            className="hidden"
          />
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl px-4 py-2.5 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <InputField
            icon={<User size={16} />}
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full name"
          />
          <InputField
            icon={<AtSign size={16} />}
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Username"
          />
          <InputField
            icon={<Mail size={16} />}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email address"
          />
          <InputField
            icon={<Lock size={16} />}
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
          />
          <InputField
            icon={<Lock size={16} />}
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm password"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-medium py-3 rounded-xl hover:shadow-[0_0_24px_rgba(16,185,129,0.4)] hover:brightness-110 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Creating...
              </>
            ) : (
              "Create account"
            )}
          </button>
        </form>

        <p className="text-center text-zinc-500 text-sm mt-6">
          Already have an account?{" "}
          <Link href="/Login"
            className="text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            Log in</Link>
          

         
        </p>
      </div>
    </div>
  );
}

function InputField({ icon, type = "text", name, value, onChange, placeholder }) {
  return (
    <div className="relative group">
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-emerald-400 transition-colors duration-200">
        {icon}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required
        placeholder={placeholder}
        className="w-full bg-white/[0.03] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm placeholder-zinc-500 outline-none focus:border-emerald-400/50 focus:bg-white/[0.05] focus:shadow-[0_0_0_3px_rgba(16,185,129,0.1)] transition-all duration-200"
      />
    </div>
  );
}