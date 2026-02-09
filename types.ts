
export interface Asset {
  id: string;
  name: string;
  symbol: string;
  marketCap: string;
  balance: number;
  price: number;
  change7d: number;
  change30d: number;
  change1y: number;
  changeToday: number;
  icon: string;
}

export interface PortfolioStats {
  totalBalance: number;
  dailyChange: number;
  monthlyChange: number;
  allocation: { name: string; value: number; color: string }[];
}

export interface Activity {
  id: string;
  type: 'buy' | 'sell' | 'receive' | 'send';
  asset: string;
  amount: string;
  price: string;
  time: string;
}
