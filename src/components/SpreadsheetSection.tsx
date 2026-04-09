import { useState, useMemo } from 'react';
import { FileSpreadsheet, Table as TableIcon, Clock, BarChart3, Info } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TICKET_DATA, FEEDBACK_DATA } from '../constants';
import { cn } from '@/src/lib/utils';

export default function SpreadsheetSection() {
  const [activeTab, setActiveTab] = useState<'data' | 'analysis'>('data');

  // Question 1: VLOOKUP Logic
  const feedbackWithDates = useMemo(() => {
    return FEEDBACK_DATA.map(feedback => {
      const ticket = TICKET_DATA.find(t => t.cms_id === feedback.cms_id);
      return {
        ...feedback,
        created_at: ticket ? ticket.created_at : 'N/A'
      };
    });
  }, []);

  // Question 2: Same Day & Hour Analysis
  const analysisResults = useMemo(() => {
    const outlets: Record<string, { total: number; sameDayHour: number }> = {};
    
    TICKET_DATA.forEach(ticket => {
      if (!outlets[ticket.outlet]) {
        outlets[ticket.outlet] = { total: 0, sameDayHour: 0 };
      }
      
      outlets[ticket.outlet].total += 1;
      
      const created = new Date(ticket.created_at);
      const closed = new Date(ticket.closed_at);
      
      const sameDay = created.toDateString() === closed.toDateString();
      const sameHour = created.getHours() === closed.getHours();
      
      if (sameDay && sameHour) {
        outlets[ticket.outlet].sameDayHour += 1;
      }
    });

    return Object.entries(outlets).map(([name, stats]) => ({
      name,
      total: stats.total,
      sameDayHour: stats.sameDayHour
    }));
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex gap-1 bg-platinum-200 p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('data')}
          className={cn(
            "px-4 py-2 rounded-md text-sm font-medium transition-all",
            activeTab === 'data' ? "bg-white text-platinum-900 shadow-sm" : "text-platinum-600 hover:text-platinum-900"
          )}
        >
          Data Lookups
        </button>
        <button
          onClick={() => setActiveTab('analysis')}
          className={cn(
            "px-4 py-2 rounded-md text-sm font-medium transition-all",
            activeTab === 'analysis' ? "bg-white text-platinum-900 shadow-sm" : "text-platinum-600 hover:text-platinum-900"
          )}
        >
          Time Analysis
        </button>
      </div>

      {activeTab === 'data' ? (
        <div className="grid grid-cols-1 gap-8">
          <div className="bg-white rounded-xl border border-platinum-200 overflow-hidden shadow-sm">
            <div className="bg-platinum-50 px-6 py-4 border-b border-platinum-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TableIcon size={18} className="text-emerald-500" />
                <h3 className="font-bold text-platinum-900">VLOOKUP / XLOOKUP Demonstration</h3>
              </div>
              <div className="flex items-center gap-2 text-xs text-platinum-500 bg-emerald-50 px-2 py-1 rounded border border-emerald-100">
                <Info size={14} />
                <span>Mapping created_at from Ticket to Feedbacks</span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="mb-6 bg-platinum-900 rounded-lg p-4 font-mono text-xs text-emerald-400">
                <p className="mb-2"># Excel Formula Used:</p>
                <p>=VLOOKUP(A2, 'ticket'!A:D, 3, FALSE)</p>
                <p className="mt-2 text-platinum-500"># Or using XLOOKUP (Modern):</p>
                <p>=XLOOKUP(A2, 'ticket'!A:A, 'ticket'!C:C)</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-platinum-50 text-platinum-600 uppercase text-[10px] font-bold tracking-wider">
                    <tr>
                      <th className="px-4 py-3 border-b border-platinum-200">CMS ID</th>
                      <th className="px-4 py-3 border-b border-platinum-200">Rating</th>
                      <th className="px-4 py-3 border-b border-platinum-200">Comment</th>
                      <th className="px-4 py-3 border-b border-platinum-200 bg-emerald-50/50 text-emerald-700">Created At (Looked Up)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-platinum-100">
                    {feedbackWithDates.map((row, i) => (
                      <tr key={i} className="hover:bg-platinum-50 transition-colors">
                        <td className="px-4 py-3 font-mono font-medium">{row.cms_id}</td>
                        <td className="px-4 py-3">
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, j) => (
                              <div key={j} className={cn("w-2 h-2 rounded-full", j < row.rating ? "bg-amber-400" : "bg-platinum-200")} />
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-platinum-500 italic">"{row.comment}"</td>
                        <td className="px-4 py-3 font-mono text-emerald-600 bg-emerald-50/30 font-medium">{row.created_at}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-platinum-200 overflow-hidden shadow-sm">
            <div className="bg-platinum-50 px-6 py-4 border-b border-platinum-200 flex items-center gap-2">
              <Clock size={18} className="text-emerald-500" />
              <h3 className="font-bold text-platinum-900">Same Day & Hour Analysis</h3>
            </div>
            <div className="p-6">
              <div className="mb-6 space-y-4">
                <div className="p-4 bg-platinum-50 rounded-lg border border-platinum-100">
                  <h4 className="text-xs font-bold text-platinum-500 uppercase tracking-widest mb-2">Logic Steps</h4>
                  <ol className="text-sm text-platinum-700 space-y-2 list-decimal list-inside">
                    <li>Extract Date part: <code className="bg-white px-1 rounded border">INT(created_at)</code></li>
                    <li>Extract Hour part: <code className="bg-white px-1 rounded border">HOUR(created_at)</code></li>
                    <li>Compare values between Created and Closed columns</li>
                    <li>Aggregate results by Outlet using Pivot Table</li>
                  </ol>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-platinum-50 text-platinum-600 uppercase text-[10px] font-bold tracking-wider">
                    <tr>
                      <th className="px-4 py-3 border-b border-platinum-200">Outlet</th>
                      <th className="px-4 py-3 border-b border-platinum-200 text-center">Total Tickets</th>
                      <th className="px-4 py-3 border-b border-platinum-200 text-center">Same Day & Hour</th>
                      <th className="px-4 py-3 border-b border-platinum-200 text-right">Efficiency %</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-platinum-100">
                    {analysisResults.map((row, i) => (
                      <tr key={i} className="hover:bg-platinum-50 transition-colors">
                        <td className="px-4 py-3 font-medium">{row.name}</td>
                        <td className="px-4 py-3 text-center">{row.total}</td>
                        <td className="px-4 py-3 text-center">
                          <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-xs font-bold">
                            {row.sameDayHour}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-platinum-900">
                          {((row.sameDayHour / row.total) * 100).toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-platinum-200 overflow-hidden shadow-sm">
            <div className="bg-platinum-50 px-6 py-4 border-b border-platinum-200 flex items-center gap-2">
              <BarChart3 size={18} className="text-emerald-500" />
              <h3 className="font-bold text-platinum-900">Outlet Performance Visualization</h3>
            </div>
            <div className="p-6 h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analysisResults} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 12 }}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="total" name="Total Tickets" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={40} />
                  <Bar dataKey="sameDayHour" name="Fast Resolution" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 flex justify-center gap-6 text-xs font-medium text-platinum-500">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-platinum-200 rounded-sm" />
                  <span>Total Tickets</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-sm" />
                  <span>Fast Resolution (Same Hour)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
