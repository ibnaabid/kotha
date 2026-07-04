import React from 'react';
import { MessageSquare, Users, Phone, Settings } from 'lucide-react';
import Link from 'next/link';

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#121318] text-gray-200 flex font-sans antialiased selection:bg-purple-500/30">
      
      <aside className="w-64 bg-[#16171d] border-r border-gray-800/60 p-4 flex flex-col gap-6 h-screen sticky top-0">
        
        <div className="flex items-center gap-2 px-2 py-3">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-purple-600/20">
            M
          </div>
          <span className="font-semibold text-lg tracking-wide text-white">KOTHA</span>
        </div>

        <nav className="flex flex-col gap-1.5 flex-1">
          <Link href="/Chat/chats" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/40 transition">
            <MessageSquare size={19} />
            <span className="text-sm font-medium">Chats</span>
          </Link>
          
          <Link href="/Chat/contacts" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/40 transition">
            <Users size={19} />
            <span className="text-sm font-medium">Contacts</span>
          </Link>
          
          <Link href="/Chat/calls" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/40 transition">
            <Phone size={19} />
            <span className="text-sm font-medium">Calls</span>
          </Link>
          
          <Link href="/Chat/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-purple-600/10 text-green-400 border border-purple-500/20 shadow-sm font-semibold">
            <Settings size={19} />
            <span className="text-sm">Settings</span>
          </Link>
        </nav>

        <div className="flex items-center gap-3 bg-[#1c1d24]/60 p-2.5 rounded-xl border border-gray-800/40">
          <div className="relative w-9 h-9 rounded-full bg-gradient-to-tr from-purple-800 to-green-500 flex items-center justify-center font-bold text-white text-xs">
            AR
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#16171d]"></span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold text-white truncate">Alex Rivera</span>
            <span className="text-[10px] text-gray-500 truncate">Active status</span>
          </div>
        </div>
      </aside>
      <div className="flex-1 h-screen overflow-y-auto">
        {children}
      </div>

    </div>
  );
}