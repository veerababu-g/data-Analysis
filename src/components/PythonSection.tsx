import { useState } from 'react';
import { Clock, Type, Play, RotateCcw } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function PythonSection() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <TimeConverter />
        <DuplicateRemover />
      </div>
    </div>
  );
}

function TimeConverter() {
  const [minutes, setMinutes] = useState<string>('130');
  const [result, setResult] = useState<{ hrs: number; mins: number } | null>(null);

  const convert = () => {
    const total = parseInt(minutes);
    if (isNaN(total)) return;
    setResult({
      hrs: Math.floor(total / 60),
      mins: total % 60
    });
  };

  return (
    <div className="bg-white rounded-xl border border-platinum-200 overflow-hidden shadow-sm">
      <div className="bg-platinum-50 px-6 py-4 border-b border-platinum-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock size={18} className="text-amber-500" />
          <h3 className="font-bold text-platinum-900">Time Converter</h3>
        </div>
        <span className="text-[10px] font-mono bg-amber-100 text-amber-700 px-2 py-1 rounded uppercase">Python Logic</span>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-platinum-700">Enter Minutes</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              className="flex-1 bg-platinum-50 border border-platinum-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
              placeholder="e.g. 130"
            />
            <button
              onClick={convert}
              className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
            >
              <Play size={16} />
              Run
            </button>
          </div>
        </div>

        <div className="bg-platinum-900 rounded-lg p-4 font-mono text-sm overflow-x-auto">
          <pre className="text-amber-400">
{`# Logic Implementation
def convert_minutes(total_minutes):
    hours = total_minutes // 60
    minutes = total_minutes % 60
    return f"{hours} hrs {minutes} minutes"`}
          </pre>
        </div>

        {result && (
          <div className="bg-amber-50 border border-amber-100 rounded-lg p-6 text-center animate-in fade-in slide-in-from-bottom-2">
            <p className="text-amber-600 text-sm font-medium mb-1">Result</p>
            <p className="text-3xl font-bold text-amber-900">
              {result.hrs} <span className="text-lg font-medium text-amber-700">hrs</span> {result.mins} <span className="text-lg font-medium text-amber-700">minutes</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function DuplicateRemover() {
  const [input, setInput] = useState<string>('platinumrx');
  const [result, setResult] = useState<string>('');

  const removeDuplicates = () => {
    let res = "";
    for (let char of input) {
      if (!res.includes(char)) {
        res += char;
      }
    }
    setResult(res);
  };

  return (
    <div className="bg-white rounded-xl border border-platinum-200 overflow-hidden shadow-sm">
      <div className="bg-platinum-50 px-6 py-4 border-b border-platinum-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Type size={18} className="text-blue-500" />
          <h3 className="font-bold text-platinum-900">Duplicate Remover</h3>
        </div>
        <span className="text-[10px] font-mono bg-blue-100 text-blue-700 px-2 py-1 rounded uppercase">String Logic</span>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-platinum-700">Enter String</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-platinum-50 border border-platinum-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              placeholder="e.g. hello world"
            />
            <button
              onClick={removeDuplicates}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
            >
              <Play size={16} />
              Run
            </button>
          </div>
        </div>

        <div className="bg-platinum-900 rounded-lg p-4 font-mono text-sm overflow-x-auto">
          <pre className="text-blue-400">
{`# Logic Implementation
def remove_duplicates(s):
    result = ""
    for char in s:
        if char not in result:
            result += char
    return result`}
          </pre>
        </div>

        {result && (
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-6 text-center animate-in fade-in slide-in-from-bottom-2">
            <p className="text-blue-600 text-sm font-medium mb-1">Result</p>
            <p className="text-3xl font-bold text-blue-900 tracking-wider">
              {result}
            </p>
            <p className="text-xs text-blue-500 mt-2">
              Original: <span className="line-through">{input}</span> ({input.length} chars) → New: {result.length} chars
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
