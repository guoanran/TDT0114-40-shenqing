import React, { useState } from 'react';
import { 
  Eye, 
  EyeOff, 
  Search, 
  ChevronDown, 
  ChevronRight, 
  Play, 
  SkipBack, 
  SkipForward, 
  Maximize2, 
  Layers, 
  Settings, 
  Navigation, 
  MapPin, 
  Box, 
  MousePointer2, 
  Ruler, 
  ArrowLeft,
  ArrowRight,
  Info,
  Check,
  Plus,
  Minus,
  Globe,
  Database
} from 'lucide-react';

interface ThematicExperienceViewProps {
  onBack: () => void;
  onGetNow?: () => void;
}

const ThematicExperienceView: React.FC<ThematicExperienceViewProps> = ({ onBack, onGetNow }) => {
  const [isWaterExpanded, setIsWaterExpanded] = useState(true);
  const [isAgricultureExpanded, setIsAgricultureExpanded] = useState(true);
  const [visibleLayers, setVisibleLayers] = useState<Set<string>>(new Set(['corn']));

  const toggleLayer = (id: string) => {
    const next = new Set(visibleLayers);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setVisibleLayers(next);
  };

  const waterProducts = [
    { id: 'black-water', label: '黑臭水体数据', source: '遥感卫星应用国家工程研究中心' },
    { id: 'water-monitoring', label: '水资源监测数据', source: '遥感卫星应用国家工程研究中心' },
  ];

  const agricultureProducts = [
    { id: 'corn', label: '玉米分布', source: '遥感卫星应用国家工程研究中心' },
    { id: 'rice', label: '水稻分布', source: '遥感卫星应用国家工程研究中心' },
    { id: 'soybean', label: '大豆分布', source: '遥感卫星应用国家工程研究中心' },
    { id: 'farmland', label: '耕地分布', source: '遥感卫星应用国家工程研究中心' },
    { id: 'abandoned', label: '撂荒监测', source: '遥感卫星应用国家工程研究中心' },
  ];

  return (
    <div className="flex-1 flex bg-[#020617] overflow-hidden relative animate-in fade-in duration-500 font-sans text-slate-200">
      
      {/* 1. Main Map Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80" 
          className="w-full h-full object-cover opacity-80" 
          alt="Satellite Map" 
        />
        {/* Visualized Distribution Layer Overlay */}
        <div className="absolute inset-0 bg-green-900/10 mix-blend-overlay pointer-events-none" />
        
        <div className="absolute inset-0 flex items-center justify-center opacity-60">
           <div className="w-[400px] h-[300px] bg-orange-500/40 rounded-full blur-3xl transform rotate-12" />
           <div className="w-[200px] h-[200px] bg-orange-400/30 rounded-full blur-2xl translate-x-20 -translate-y-10" />
        </div>
      </div>

      {/* 2. Left Sidebar Control Panel */}
      <aside className="w-80 bg-[#0b101e]/95 backdrop-blur-2xl border-r border-white/10 flex flex-col z-10 shadow-2xl relative">
         {/* Unified Header Label */}
         <div className="flex items-center px-5 py-5 border-b border-white/5 bg-blue-600/5">
            <Database size={18} className="text-blue-400 mr-3" />
            <span className="text-base font-black text-white tracking-wider">遥感专题数据</span>
         </div>

         {/* Accordion Content */}
         <div className="flex-1 overflow-y-auto no-scrollbar">
            {/* Category: Water */}
            <div className="border-b border-white/5">
               <button 
                onClick={() => setIsWaterExpanded(!isWaterExpanded)}
                className={`w-full flex items-center justify-between px-5 py-4 hover:bg-white/5 transition-colors ${isWaterExpanded ? 'bg-white/5' : ''}`}
               >
                  <span className="text-sm font-bold text-gray-300">水环境应用产品</span>
                  <ChevronDown size={14} className={`text-gray-500 transition-transform ${isWaterExpanded ? 'rotate-0' : '-rotate-90'}`} />
               </button>
               {isWaterExpanded && (
                  <div className="animate-in fade-in slide-in-from-top-1 duration-300">
                    {waterProducts.map((prod) => (
                      <div 
                        key={prod.id}
                        onClick={() => toggleLayer(prod.id)}
                        className={`group px-5 py-4 flex items-start space-x-4 cursor-pointer transition-all border-l-2 ${
                          visibleLayers.has(prod.id) 
                          ? 'bg-blue-600/10 border-blue-500 shadow-inner' 
                          : 'border-transparent hover:bg-white/5'
                        }`}
                      >
                         <button className={`mt-0.5 transition-colors ${visibleLayers.has(prod.id) ? 'text-blue-400' : 'text-gray-600 group-hover:text-gray-300'}`}>
                            {visibleLayers.has(prod.id) ? <Eye size={18} /> : <EyeOff size={18} />}
                         </button>
                         <div className="flex-1 min-w-0">
                            <div className={`text-sm font-bold truncate ${visibleLayers.has(prod.id) ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                              {prod.label}
                            </div>
                            <p className="text-[10px] text-gray-500 mt-1 truncate">{prod.source}</p>
                         </div>
                      </div>
                    ))}
                  </div>
               )}
            </div>

            {/* Category: Agriculture */}
            <div className="border-b border-white/5">
               <button 
                onClick={() => setIsAgricultureExpanded(!isAgricultureExpanded)}
                className={`w-full flex items-center justify-between px-5 py-4 hover:bg-white/5 transition-colors ${isAgricultureExpanded ? 'bg-white/5' : ''}`}
               >
                  <span className="text-sm font-bold text-gray-300">农业遥感应用产品</span>
                  <ChevronDown size={14} className={`text-gray-500 transition-transform ${isAgricultureExpanded ? 'rotate-0' : '-rotate-90'}`} />
               </button>

               {isAgricultureExpanded && (
                  <div className="animate-in fade-in slide-in-from-top-1 duration-300">
                    {agricultureProducts.map((prod) => (
                      <div 
                        key={prod.id}
                        onClick={() => toggleLayer(prod.id)}
                        className={`group px-5 py-4 flex items-start space-x-4 cursor-pointer transition-all border-l-2 ${
                          visibleLayers.has(prod.id) 
                          ? 'bg-blue-600/10 border-blue-500 shadow-inner' 
                          : 'border-transparent hover:bg-white/5'
                        }`}
                      >
                         <button className={`mt-0.5 transition-colors ${visibleLayers.has(prod.id) ? 'text-blue-400' : 'text-gray-600 group-hover:text-gray-300'}`}>
                            {visibleLayers.has(prod.id) ? <Eye size={18} /> : <EyeOff size={18} />}
                         </button>
                         <div className="flex-1 min-w-0">
                            <div className={`text-sm font-bold truncate ${visibleLayers.has(prod.id) ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                              {prod.label}
                            </div>
                            <p className="text-[10px] text-gray-500 mt-1 truncate">{prod.source}</p>
                         </div>
                      </div>
                    ))}
                  </div>
               )}
            </div>
         </div>

         {/* Sidebar Bottom Branding */}
         <div className="p-4 border-t border-white/5 bg-black/20">
            <div className="text-[10px] text-gray-600 uppercase tracking-tighter">Powered by Spatial-AI Engine</div>
         </div>
      </aside>

      {/* 3. Floating Map Elements */}
      <div className="absolute top-6 left-96 z-10">
         <button 
          onClick={onBack}
          className="flex items-center space-x-2 bg-[#0b101e]/80 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-xl text-gray-400 hover:text-white transition-all shadow-xl group"
         >
           <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
           <span className="text-xs font-bold">退出体验</span>
         </button>
      </div>

      {/* Legend Card */}
      <div className="absolute bottom-32 left-86 z-10 ml-[340px]">
        <div className="bg-[#0b101e]/80 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-2xl space-y-4 min-w-[120px]">
           <div className="text-xs font-bold text-white border-b border-white/5 pb-2">图例:</div>
           <div className="flex items-center space-x-3">
              <div className="w-8 h-4 bg-orange-500/60 border border-orange-500/80 rounded shadow-sm" />
              <span className="text-xs text-gray-300">活跃区域</span>
           </div>
        </div>
      </div>

      {/* Bottom Time Slider Panel */}
      <div className="absolute bottom-6 left-96 right-24 z-10 flex items-center space-x-6 px-8 py-4 bg-[#0b101e]/70 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
         <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-blue-400 transition-colors">
              <SkipBack size={20} />
            </button>
            <button className="w-10 h-10 bg-blue-600 hover:bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-blue-900/40 transition-all active:scale-95">
              <Play size={22} fill="currentColor" className="ml-1" />
            </button>
            <button className="p-2 text-gray-400 hover:text-blue-400 transition-colors">
              <SkipForward size={20} />
            </button>
         </div>

         <div className="text-xl font-black text-white font-mono tracking-tighter w-16">2022</div>

         <div className="flex-1 relative h-6 group">
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 bg-white/10 rounded-full" />
            <div className="absolute left-0 right-[40%] top-1/2 -translate-y-1/2 h-1 bg-blue-500 rounded-full" />
            <div className="absolute left-[60%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full shadow-lg cursor-pointer transform -translate-x-1/2 group-hover:scale-125 transition-transform" />
            
            <div className="absolute top-6 inset-x-0 flex justify-between px-1">
               {[2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025].map(year => (
                 <div key={year} className="text-[10px] text-gray-600 font-mono">{year}</div>
               ))}
            </div>
         </div>
      </div>

      {/* Right Controls Stack */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-10 flex flex-col space-y-2">
         {[
           { icon: <Layers size={18} />, label: '图层管理' },
           { icon: <Settings size={18} />, label: '地图配置' },
           { icon: <Box size={18} />, label: '3D/2D' },
           { icon: <Plus size={18} />, label: '放大' },
           { icon: <Minus size={18} />, label: '缩小' },
           { icon: <MapPin size={18} />, label: '定位' },
           { icon: <Navigation size={18} />, label: '指北针' },
           { icon: <Ruler size={18} />, label: '测量工具' }
         ].map((tool, i) => (
           <button 
            key={i}
            className="w-10 h-10 bg-[#0b101e]/80 backdrop-blur-md border border-white/10 rounded flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-500/50 transition-all shadow-xl"
            title={tool.label}
           >
             {tool.icon}
           </button>
         ))}
      </div>

      {/* Bottom Right CTA Action */}
      <div className="absolute bottom-6 right-6 z-10 flex items-center space-x-6">
         <button 
          onClick={onGetNow}
          className="px-10 py-3 bg-orange-600 hover:bg-orange-500 text-white rounded-xl font-black text-sm shadow-xl shadow-orange-900/40 transition-all active:scale-95"
         >
           立即获取
         </button>

         <div className="group relative w-16 h-16 rounded-xl overflow-hidden border-2 border-white/10 shadow-2xl cursor-pointer hover:border-blue-500 transition-all">
            <img src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=100&q=80" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all" alt="Layer Switch" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent" />
            <div className="absolute bottom-1 right-1 text-[8px] font-black text-white bg-black/40 px-1 rounded">影像</div>
         </div>
      </div>

      {/* Map Labels/Decor */}
      <div className="absolute top-[40%] right-[30%] pointer-events-none opacity-20 transform rotate-[-30deg]">
         <div className="flex items-center space-x-4 text-white">
            <Globe size={48} className="animate-spin-slow" />
            <span className="text-4xl font-black italic tracking-tighter opacity-50 uppercase">星图地球</span>
         </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}} />

    </div>
  );
};

export default ThematicExperienceView;