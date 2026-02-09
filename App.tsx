
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import AssetTable from './components/AssetTable';
import { ASSETS, PORTFOLIO_STATS, RECENT_ACTIVITIES } from './constants';
import { 
  LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell
} from 'recharts';
import { Bell, User, Wallet, ChevronRight, ArrowUpRight, BrainCircuit } from 'lucide-react';
import { getPortfolioInsights } from './services/geminiService';

const mockChartData = [
  { time: '10:00', price: 6800 },
  { time: '11:00', price: 7000 },
  { time: '12:00', price: 6900 },
  { time: '13:00', price: 7100 },
  { time: '14:00', price: 7050 },
  { time: '15:00', price: 7200 },
  { time: '16:00', price: 7033 },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('crypto');
  const [aiInsight, setAiInsight] = useState<string>('Analyzing portfolio...');
  const [isInsightLoading, setIsInsightLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      setIsInsightLoading(true);
      const insight = await getPortfolioInsights(ASSETS);
      setAiInsight(insight);
      setIsInsightLoading(false);
    };
    fetchInsights();
  }, []);

  return (
    <div className="flex bg-[#F8F9FD] min-h-screen">
      <Sidebar />
      
      <main className="ml-64 flex-1 flex flex-col">
        {/* Header */}
        <header className="px-8 py-6 flex items-center justify-between sticky top-0 bg-[#F8F9FD]/80 backdrop-blur-md z-10">
          <div className="flex gap-8 items-center">
            <h1 className="text-xl font-bold text-gray-800">My profile</h1>
            <nav className="flex gap-6 text-sm font-medium">
              <button 
                onClick={() => setActiveTab('crypto')}
                className={`transition-colors ${activeTab === 'crypto' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
              >
                Crypto assets
              </button>
              <button 
                onClick={() => setActiveTab('stocks')}
                className={`transition-colors ${activeTab === 'stocks' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
              >
                Stocks
              </button>
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-white transition-colors">
              <Wallet size={16} />
              Connect a wallet
            </button>
            <div className="p-2 text-gray-400 hover:text-gray-600 cursor-pointer">
              <Bell size={20} />
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <User size={20} />
            </div>
          </div>
        </header>

        <div className="flex-1 px-8 pb-24 grid grid-cols-12 gap-6">
          {/* Main Column */}
          <div className="col-span-12 lg:col-span-9 space-y-6">
            
            {/* Top Row Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Balance & Chart Card */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-gray-400 text-sm font-medium flex items-center gap-1">
                      Your balance <span className="opacity-50">👁️</span>
                    </p>
                    <h2 className="text-4xl font-bold text-gray-800 mt-1">
                      ${PORTFOLIO_STATS.totalBalance.toLocaleString()}
                    </h2>
                  </div>
                  <div className="flex gap-2">
                    {['Today', 'This Week', 'This Month'].map((t) => (
                      <button key={t} className="text-[10px] font-bold text-gray-400 uppercase tracking-wider hover:text-blue-600 transition-colors">
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="h-40 w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockChartData}>
                      <Line 
                        type="monotone" 
                        dataKey="price" 
                        stroke="#6366F1" 
                        strokeWidth={3} 
                        dot={false}
                        animationDuration={2000}
                      />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        labelStyle={{ display: 'none' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Allocation & Progress Card */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex gap-6">
                <div className="flex-1 relative flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={PORTFOLIO_STATS.allocation}
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {PORTFOLIO_STATS.allocation.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-xl font-bold text-gray-800">70%</span>
                  </div>
                </div>
                <div className="flex-1 flex flex-col justify-center space-y-2">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {PORTFOLIO_STATS.allocation.map((a) => (
                      <div key={a.name} className="flex items-center gap-2 text-[10px] font-bold text-gray-400">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: a.color }}></div>
                        {a.name}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Daily Deposit Limit</p>
                    <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2">
                      <div className="bg-blue-500 h-1.5 rounded-full w-[70%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Insight Bar */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-2xl border border-blue-100 flex items-start gap-4 shadow-sm animate-pulse-slow">
              <div className="p-2 bg-blue-500 rounded-lg text-white">
                <BrainCircuit size={20} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-blue-900">AI Portfolio Insight</h3>
                  <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded uppercase font-bold">New</span>
                </div>
                <p className={`text-sm text-blue-800/80 mt-1 leading-relaxed ${isInsightLoading ? 'animate-pulse' : ''}`}>
                  {aiInsight}
                </p>
              </div>
            </div>

            {/* Portfolio Controls */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-6 overflow-x-auto pb-2 scrollbar-hide">
                {['Portfolio', 'Watchlist', 'Gainers', 'Losers', 'Recommended'].map((tab) => (
                  <button 
                    key={tab} 
                    className={`text-sm font-semibold whitespace-nowrap pb-2 border-b-2 transition-colors ${tab === 'Portfolio' ? 'text-blue-600 border-blue-600' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <button className="text-xs text-blue-600 font-bold hover:underline">View all</button>
            </div>

            {/* Asset Table */}
            <AssetTable assets={ASSETS} />

          </div>

          {/* Right Column (Side Panel) */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            
            {/* Total Transactions Card */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white mb-4">
                  <ArrowUpRight size={20} />
                </div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Total transactions</p>
                <p className="text-xs text-gray-400">This week</p>
              </div>
              <div className="text-4xl font-bold text-gray-800">17</div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-800">Recent Activities</h3>
                <ChevronRight size={18} className="text-gray-400" />
              </div>
              <div className="space-y-4">
                {RECENT_ACTIVITIES.map((act) => (
                  <div key={act.id} className="flex justify-between items-center group">
                    <div>
                      <p className="text-xs font-bold text-gray-800">{act.type === 'buy' ? 'Bought' : 'Sold'} {act.asset}</p>
                      <p className="text-[10px] text-gray-400">{act.time}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-gray-800">{act.amount}</p>
                      <p className="text-[10px] text-gray-400">Avg {act.price}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full text-center text-xs font-bold text-blue-600 mt-6 hover:underline">Show all</button>
            </div>

            {/* 배당 정보 */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-1">배당 정보</h3>
              <p className="text-xs text-gray-400 mb-6">6개의 배당주를 보유중입니다</p>

              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400 font-medium">예상 연간 배당률</span>
                  <span className="font-bold text-gray-800">연 4.2%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400 font-medium">예상 배당금</span>
                  <span className="font-bold text-gray-800">148,500원</span>
                </div>
              </div>
            </div>

            {/* Promo Card */}
            <div className="rounded-3xl overflow-hidden shadow-sm relative group cursor-pointer">
              <img 
                src="https://picsum.photos/seed/crypto/600/400" 
                alt="Crypto News" 
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
                <h4 className="text-white font-bold text-sm mb-1">This week in crypto</h4>
                <p className="text-white/60 text-[10px] mb-2">Dec 23, 2024</p>
                <p className="text-white/80 text-[10px] line-clamp-2 leading-relaxed">
                  Bitcoin is up 5% , Ethereum is up 12% , El salvador buy the "deep" and more...
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Floating Action Buttons */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-3 p-2 bg-white rounded-2xl shadow-2xl border border-gray-100 z-30">
          {['Buy', 'Sell', 'Send', 'Receive', 'Donate'].map((action) => (
            <button key={action} className="px-6 py-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 transition-all active:scale-95">
              {action}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;
