
import React from 'react';
import { Asset } from '../types';

interface AssetTableProps {
  assets: Asset[];
}

const AssetTable: React.FC<AssetTableProps> = ({ assets }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-separate border-spacing-y-2">
        <thead>
          <tr className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
            <th className="px-4 py-2">Name</th>
            <th className="px-4 py-2">Marketcap</th>
            <th className="px-4 py-2">Balance</th>
            <th className="px-4 py-2">Price</th>
            <th className="px-4 py-2">7D</th>
            <th className="px-4 py-2">30D</th>
            <th className="px-4 py-2">1Y</th>
            <th className="px-4 py-2">Today</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => (
            <tr key={asset.id} className="bg-white hover:bg-gray-50 transition-colors group cursor-pointer shadow-sm rounded-lg">
              <td className="px-4 py-4 rounded-l-xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-xs text-gray-600">
                    {asset.symbol.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{asset.name}</p>
                    <p className="text-xs text-gray-400">{asset.symbol}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-4 text-sm text-gray-600">{asset.marketCap}</td>
              <td className="px-4 py-4 text-sm text-gray-800 font-medium">${asset.balance.toLocaleString()}</td>
              <td className="px-4 py-4 text-sm text-gray-800 font-medium">${asset.price.toLocaleString()}</td>
              <td className={`px-4 py-4 text-sm ${asset.change7d >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {asset.change7d > 0 ? '+' : ''}{asset.change7d}%
              </td>
              <td className={`px-4 py-4 text-sm ${asset.change30d >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {asset.change30d > 0 ? '+' : ''}{asset.change30d}%
              </td>
              <td className={`px-4 py-4 text-sm ${asset.change1y >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {asset.change1y > 0 ? '+' : ''}{asset.change1y}%
              </td>
              <td className={`px-4 py-4 text-sm font-semibold rounded-r-xl ${asset.changeToday >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {asset.changeToday > 0 ? '+' : ''}{asset.changeToday}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AssetTable;
