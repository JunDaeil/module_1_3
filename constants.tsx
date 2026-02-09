
import { Asset, PortfolioStats, Activity } from './types';

export const ASSETS: Asset[] = [
  { id: '1', name: 'Bitcoin', symbol: 'BTC', marketCap: '1.2T', balance: 0.12, price: 64200.50, change7d: 5.1, change30d: -27.4, change1y: 112, changeToday: 7.7, icon: 'BTC' },
  { id: '2', name: 'Ethereum', symbol: 'ETH', marketCap: '350B', balance: 2.5, price: 3450.20, change7d: 3.2, change30d: -15.2, change1y: 85, changeToday: 4.2, icon: 'ETH' },
  { id: '3', name: 'Monero', symbol: 'XMR', marketCap: '3B', balance: 15, price: 165.40, change7d: 1.1, change30d: -5.4, change1y: 12, changeToday: 2.1, icon: 'XMR' },
  { id: '4', name: 'Cardano', symbol: 'ADA', marketCap: '20B', balance: 5000, price: 0.45, change7d: 8.5, change30d: -12.1, change1y: -5, changeToday: 5.5, icon: 'ADA' },
  { id: '5', name: 'Chainlink', symbol: 'LINK', marketCap: '11B', balance: 250, price: 18.20, change7d: 4.4, change30d: -10.5, change1y: 45, changeToday: 3.8, icon: 'LINK' },
  { id: '6', name: 'Solana', symbol: 'SOL', marketCap: '65B', balance: 120, price: 145.30, change7d: 12.1, change30d: 5.4, change1y: 450, changeToday: 8.2, icon: 'SOL' },
];

export const PORTFOLIO_STATS: PortfolioStats = {
  totalBalance: 7033.22,
  dailyChange: 7.7,
  monthlyChange: -27.4,
  allocation: [
    { name: 'BTC', value: 45, color: '#F7931A' },
    { name: 'ETH', value: 30, color: '#627EEA' },
    { name: 'CRO', value: 10, color: '#002D72' },
    { name: 'ADA', value: 5, color: '#0033AD' },
    { name: 'SHIB', value: 5, color: '#FFA000' },
    { name: 'OTHER', value: 5, color: '#9E9E9E' },
  ]
};

export const RECENT_ACTIVITIES: Activity[] = [
  { id: 'a1', type: 'buy', asset: 'Shiba Inu', amount: '22,013,222 SHIB', price: '$0.000037', time: 'Yesterday' },
  { id: 'a2', type: 'sell', asset: 'Bitcoin', amount: '0.001 BTC', price: '$64,200', time: '2 days ago' },
];
