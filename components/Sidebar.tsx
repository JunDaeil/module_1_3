
import React from 'react';
import { 
  Newspaper, 
  Layers, 
  Database, 
  Wallet, 
  ShieldCheck, 
  Settings, 
  CloudRain
} from 'lucide-react';

const SidebarItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <div className={`flex items-center gap-4 px-6 py-4 cursor-pointer transition-colors ${active ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
    <span className="w-5 h-5">{icon}</span>
    <span className="text-sm font-medium">{label}</span>
  </div>
);

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-[#3D405B] h-screen flex flex-col fixed left-0 top-0 z-20">
      <div className="p-8 text-white font-bold text-2xl flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
        Nexus
      </div>
      
      <nav className="flex-1 mt-4">
        <SidebarItem icon={<Newspaper size={20} />} label="News" />
        <SidebarItem icon={<Layers size={20} />} label="NFT" />
        <SidebarItem icon={<Database size={20} />} label="Stacking" active />
        <SidebarItem icon={<Wallet size={20} />} label="Wallets" />
        <SidebarItem icon={<ShieldCheck size={20} />} label="Security" />
        <SidebarItem icon={<Settings size={20} />} label="Settings" />
      </nav>

      <div className="p-6 mt-auto">
        <div className="flex items-center gap-3 text-gray-300 text-sm">
          <CloudRain size={18} />
          <span>Cloud money</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
