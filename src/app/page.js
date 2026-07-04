"use client";

import { useEffect } from "react";
import { MessageCircleCodeIcon } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/Register");
    }, 2500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-black z-50">
      <div className="flex flex-col items-center gap-4">
        <MessageCircleCodeIcon
          className="text-green-700 animate-pulse"
          size={64}
        />
        <p className="text-gray-300 font-bold hover:text-purple-600 text-l">Step inside and stay awhile!</p>

        <div className="flex gap-1">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
          <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
          <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></span>
        </div>
      </div>
    </div>
  );
}