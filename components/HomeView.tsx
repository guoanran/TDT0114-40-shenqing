import React, { useRef, useEffect, useState } from 'react';
import Globe from 'react-globe.gl';
import { 
  ArrowRight, 
  Layers, 
  Scan, 
  Maximize2, 
  GitCompare, 
  Box, 
  Map as MapIcon, 
  ChevronRight, 
  ChevronLeft,
  Image, 
  ChevronDown,
  BrainCircuit,
  Bot,
  ExternalLink,
  Database,
  Sparkles,
  Sprout,
  Trees,
  Home,
  Building,
  Route,
  Trophy,
  Waves,
  Store,
  Zap,
  Hammer,
  Grid,
  Cloud,
  Droplets,
  Construction,
  Leaf,
  Flower,
  Flower2,
  Wheat,
  CircleDot,
  Thermometer,
  Sun,
  Droplet,
  Filter,
  Truck,
  Mountain,
  Activity,
  Calendar,
  Hexagon,
  Cpu,
  Newspaper,
  QrCode,
  Globe as GlobeIcon,
  Rocket
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (page: string) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const globeEl = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [activeFoundationIndex, setActiveFoundationIndex] = useState(0);
  const [activeSection, setActiveSection] = useState(0);

  // 屏索引定义
  const sectionIds = ['hero', 'foundation', 'algorithms', 'cocreation', 'news', 'journey'];

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);

    if (globeEl.current) {
      const globe = globeEl.current;
      globe.controls().autoRotate = true;
      // 顺时针旋转
      globe.controls().autoRotateSpeed = 0.8;
      globe.controls().enableZoom = false;
      globe.pointOfView({ lat: 20, lng: 110, altitude: 1.6 });
    }

    const handleScroll = () => {
      if (containerRef.current) {
        const scrollTop = containerRef.current.scrollTop;
        const height = window.innerHeight;
        const index = Math.round(scrollTop / height);
        if (index !== activeSection) {
          setActiveSection(index);
        }
      }
    };

    const container = containerRef.current;
    container?.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', updateDimensions);
      container?.removeEventListener('scroll', handleScroll);
    };
  }, [activeSection]);

  const scrollToSection = (index: number) => {
    containerRef.current?.scrollTo({
      top: index * window.innerHeight,
      behavior: 'smooth'
    });
  };

  const foundationData = [
    {
      title: '影像数据',
      desc: '汇聚高分、哨兵、Landsat等多源光学与雷达遥感影像实现全球全天候观测覆盖。',
      tags: ['光学影像', '雷达影像', '高光谱'],
      icon: <Image size={24} />,
      image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80',
      targetPage: 'resource'
    },
    {
      title: '主题地图',
      desc: '提供自然资源、生态环境、城市治理等领域的高精度专题地图服务。',
      tags: ['土地利用', '植被覆盖', '水体分布'],
      icon: <MapIcon size={24} />,
      image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80',
      targetPage: 'map-center'
    },
    {
      title: '时空矢量',
      desc: '包含行政区划、路网水系、主要建筑物轮廓等基础地理信息矢量要素。',
      tags: ['基础路网', 'POI兴趣点', '行政边界'],
      icon: <Layers size={24} />,
      image: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=800&q=80',
      targetPage: 'resource-search'
    },
    {
      title: '场景专题',
      desc: '针对特定业务场景定制的综合时空数据包，如应急救灾、重大活动保障等。',
      tags: ['应急响应', '活动保障', '重点区域'],
      icon: <Sparkles size={24} />,
      image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80',
      targetPage: 'resource'
    }
  ];

  // 算法要素列表
  const algorithmFeatures = [
    { label: '耕地', icon: <Sprout size={24} className="text-emerald-400" /> },
    { label: '林地', icon: <Trees size={24} className="text-green-500" /> },
    { label: '草地', icon: <Leaf size={24} className="text-lime-400" /> },
    { label: '园地', icon: <Flower size={24} className="text-teal-400" /> },
    { label: '道路', icon: <Route size={24} className="text-blue-500" /> },
    { label: '水系', icon: <Waves size={24} className="text-blue-400" /> },
    { label: '硬化土地', icon: <Layers size={24} className="text-slate-400" /> },
    { label: '裸土地', icon: <Grid size={24} className="text-orange-300" /> },
    { label: '堆土', icon: <Mountain size={24} className="text-stone-400" /> },
    { label: '建筑', icon: <Building size={24} className="text-cyan-400" /> },
    { label: '棚房', icon: <Home size={24} className="text-blue-300" /> },
    { label: '大棚', icon: <Store size={24} className="text-emerald-300" /> },
    { label: '露天体育场', icon: <Trophy size={24} className="text-indigo-400" /> },
    { label: '光伏板', icon: <Zap size={24} className="text-yellow-400" /> },
    { label: '水稻', icon: <Sprout size={24} className="text-green-600" /> },
    { label: '小麦', icon: <Wheat size={24} className="text-yellow-600" /> },
    { label: '玉米', icon: <Wheat size={24} className="text-amber-500" /> },
    { label: '棉花', icon: <Cloud size={24} className="text-white" /> },
    { label: '大豆', icon: <CircleDot size={24} className="text-stone-300" /> },
    { label: '油菜', icon: <Flower2 size={24} className="text-yellow-500" /> },
    { label: '黑臭水体', icon: <Droplets size={24} className="text-slate-600" /> },
    { label: '温度指数', icon: <Thermometer size={24} className="text-red-400" /> },
    { label: '干度指数', icon: <Sun size={24} className="text-orange-400" /> },
    { label: '归一化水指数', icon: <Droplet size={24} className="text-blue-400" /> },
    { label: '排污口', icon: <Filter size={24} className="text-slate-500" /> },
    { label: '水华', icon: <Activity size={24} className="text-emerald-400" /> },
    { label: '土壤含水量', icon: <Droplets size={24} className="text-blue-300" /> },
    { label: '工程车辆', icon: <Truck size={24} className="text-indigo-500" /> },
  ];

  const itemWidth = 290;
  const itemHeight = 520;
  const gap = 30;
  const containerWidth = 1316;
  const containerHeight = 540;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveFoundationIndex(prev => (prev + 1) % foundationData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [foundationData.length]);

  return (
    <div 
      ref={containerRef}
      className="flex-1 h-screen overflow-y-auto no-scrollbar scroll-smooth snap-y snap-mandatory bg-[#020617] text-white selection:bg-blue-500/30"
    >
      {/* 侧边导航指示器 */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-[100] flex flex-col space-y-4">
        {sectionIds.map((id, idx) => (
          <button
            key={id}
            onClick={() => scrollToSection(idx)}
            className="group flex items-center justify-end"
          >
            <span className={`mr-4 text-[10px] font-black uppercase tracking-widest transition-all duration-300 opacity-0 group-hover:opacity-100 ${activeSection === idx ? 'text-blue-400 opacity-100' : 'text-gray-500'}`}>
              {idx + 1}
            </span>
            <div className={`w-2.5 h-2.5 rounded-full border-2 transition-all duration-500 ${activeSection === idx ? 'bg-blue-500 border-blue-500 scale-125 shadow-[0_0_15px_rgba(59,130,246,0.8)]' : 'bg-transparent border-gray-600 group-hover:border-gray-400'}`} />
          </button>
        ))}
      </div>

      {/* 1. 第一屏：英雄页 */}
      <section id="hero" className="snap-start shrink-0 h-screen relative flex flex-col items-center justify-center px-6 overflow-hidden bg-black">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506318137071-a8e063b4999a?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-30 mix-blend-screen z-0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,23,42,0.4)_0%,rgba(2,6,23,0.9)_80%,#000000_100%)] z-[1]" />
        <div className="absolute inset-0 z-[15] pointer-events-none bg-[radial-gradient(circle_at_75%_50%,rgba(59,130,246,0.2)_0%,transparent_55%)]" />

        <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
           <Globe
            ref={globeEl}
            width={dimensions.width}
            height={dimensions.height}
            backgroundColor="rgba(0,0,0,0)"
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
            bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
            showAtmosphere={true}
            atmosphereColor="#051233"
            atmosphereAltitude={0.2}
          />
        </div>

        <div className="absolute inset-0 z-20 pointer-events-none">
           {[...Array(80)].map((_, i) => (
             <div 
                key={`star-bg-${i}`}
                className="absolute bg-white rounded-full opacity-20"
                style={{
                  width: Math.random() * 1.2 + 0.5 + 'px',
                  height: Math.random() * 1.2 + 0.5 + 'px',
                  top: Math.random() * 100 + '%',
                  left: Math.random() * 100 + '%',
                }}
             />
           ))}
           {[...Array(30)].map((_, i) => (
             <div 
                key={`star-twinkle-${i}`}
                className="absolute bg-white rounded-full animate-pulse"
                style={{
                  width: Math.random() * 1.8 + 1 + 'px',
                  height: Math.random() * 1.8 + 1 + 'px',
                  top: Math.random() * 100 + '%',
                  left: Math.random() * 100 + '%',
                  opacity: Math.random() * 0.6 + 0.2,
                  animationDelay: Math.random() * 10 + 's',
                  animationDuration: Math.random() * 4 + 2 + 's',
                  boxShadow: Math.random() > 0.9 ? '0 0 8px rgba(255,255,255,0.6)' : 'none'
                }}
             />
           ))}
        </div>

        <div className="relative z-30 flex flex-col items-center text-center space-y-12 max-w-7xl animate-in fade-in zoom-in-95 duration-1000">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight text-white drop-shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:animate-[textBreathe_2.5s_ease-in-out_infinite] transition-all cursor-default">
            聚时空数据之核，创市场化服务之翼
          </h1>
          <p className="text-blue-100/60 text-xl md:text-2xl max-w-5xl font-normal tracking-wide">
            领航时空引擎 · 智启无限可能 <span className="mx-4 opacity-30 text-gray-500">|</span> 构筑数字底座 · 解锁未来图景
          </p>
          <button 
            onClick={() => onNavigate('resource')}
            className="group px-12 py-4 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 rounded-full font-bold text-xl flex items-center space-x-3 transition-all transform hover:scale-105 shadow-[0_15px_35px_rgba(30,58,138,0.4)] active:scale-95"
          >
            <span>立即探索时空资源</span>
            <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform duration-300" />
          </button>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 animate-bounce cursor-pointer opacity-30 hover:opacity-100 transition-opacity" onClick={() => scrollToSection(1)}>
           <ChevronDown size={40} className="text-white" />
        </div>
      </section>

      {/* 2. 第二屏：全要素时空数据基座 - 高亮粒子背景 */}
      <section id="foundation" className="snap-start shrink-0 h-screen relative overflow-hidden bg-[#020617] flex flex-col justify-start pt-24 px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover opacity-20 blur-[1px]"
            alt="Space background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-transparent to-[#020617]" />
          
          {/* 从下往上的璀璨发光粒子动效 */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(60)].map((_, i) => (
              <div 
                key={`rising-particle-${i}`}
                className="absolute rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,1)] animate-[floatUp_var(--duration)_linear_infinite]"
                style={{
                  width: Math.random() * 3 + 1.5 + 'px',
                  height: Math.random() * 3 + 1.5 + 'px',
                  left: Math.random() * 100 + '%',
                  bottom: '-30px',
                  opacity: Math.random() * 0.7 + 0.3,
                  '--duration': (Math.random() * 10 + 7) + 's',
                  animationDelay: (Math.random() * 15) + 's',
                } as any}
              />
            ))}
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto space-y-12 relative z-10 w-full mt-4 text-center">
          <div className="space-y-4 animate-in slide-in-from-top duration-700">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter hover:animate-[textBreathe_2.5s_ease-in-out_infinite] transition-all cursor-default">全要素时空数据基座</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
            <p className="text-blue-100/60 text-lg max-w-2xl font-light mx-auto">整合天、空、地全天候多维数据，构建实时更新的时空资产库。</p>
          </div>
          
          <div className="relative group/carousel flex justify-center mt-6">
            <div 
              style={{ width: `${containerWidth}px`, height: `${containerHeight}px` }} 
              className="overflow-hidden flex items-center justify-center"
            >
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ 
                  gap: `${gap}px`
                }}
              >
                {foundationData.map((item, idx) => (
                  <div 
                    key={idx}
                    onMouseEnter={() => {
                      setActiveFoundationIndex(idx);
                    }}
                    style={{ width: `${itemWidth}px`, height: `${itemHeight}px` }}
                    className={`relative rounded-2xl overflow-hidden border transition-all duration-500 flex flex-col shrink-0 text-left ${
                      activeFoundationIndex === idx 
                      ? 'bg-[#1e293b]/80 border-blue-500 shadow-[0_0_50px_rgba(59,130,246,0.3)] scale-[1.02] backdrop-blur-md z-20' 
                      : 'bg-[#0b101e]/40 border-white/5 opacity-60 z-10'
                    }`}
                  >
                    <div className="h-60 relative overflow-hidden shrink-0">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b101e] via-transparent to-transparent" />
                      <div className="absolute top-5 left-6 p-3 bg-blue-600/10 rounded-xl border border-blue-500/20 text-blue-400 backdrop-blur-xl">
                        {item.icon}
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white tracking-tight">{item.title}</h3>
                        <p className="text-[13px] text-gray-400 leading-relaxed font-light line-clamp-3">{item.desc}</p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {item.tags.map(t => <span key={t} className="px-2.5 py-0.5 bg-white/5 rounded-full border border-white/5 text-[9px] text-gray-400 font-bold uppercase tracking-wider">{t}</span>)}
                        </div>
                      </div>
                      <div className="flex justify-between items-center group/btn cursor-pointer mt-4" onClick={() => onNavigate(item.targetPage)}>
                        <span className="text-[11px] font-black text-blue-400 group-hover:text-white transition-colors">浏览目录</span>
                        <div className="w-8 h-8 rounded-full border border-blue-500/20 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-lg">
                            <ChevronRight size={16} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 第三屏：智能算法矩阵 */}
      <section id="algorithms" className="snap-start shrink-0 h-screen bg-[#020617] relative flex flex-col items-center justify-start pt-24 overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
             <img 
              src="https://images.unsplash.com/photo-1589519160732-57fc498494f8?auto=format&fit=crop&w=1920&q=80" 
              className="w-full h-full object-cover mix-blend-screen animate-[mapFloating_60s_linear_infinite]" 
              alt="World Map Silhouette"
             />
          </div>
          <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full" />
        </div>

        <div className="max-w-[1440px] mx-auto px-10 space-y-10 relative z-10 w-full text-center">
          <div className="space-y-4 animate-in slide-in-from-top duration-1000">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter drop-shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:animate-[textBreathe_2.5s_ease-in-out_infinite] transition-all cursor-default">
              智能算法矩阵
            </h2>
            <p className="text-blue-100/50 text-[16px] font-light max-w-4xl mx-auto">
              提供涵盖30+智能遥感分析算法，覆盖地物分类、变化检测、目标识别等应用场景
            </p>
            <div className="pt-2">
              <button 
                onClick={() => onNavigate('intelligent-analysis')}
                className="px-12 py-4 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 rounded-full font-bold text-sm flex items-center space-x-3 mx-auto transition-all shadow-[0_15px_35px_rgba(30,58,138,0.4)] active:scale-95 transform hover:scale-105"
              >
                <span>立即体验</span>
                <ChevronRight size={18} className="bg-white/20 rounded-full" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-4 pt-6 max-w-[1400px] mx-auto">
            {algorithmFeatures.map((feat, idx) => (
              <div 
                key={idx}
                className={`group relative border border-white/5 rounded-2xl p-5 flex flex-col items-center justify-center space-y-4 bg-[#121826]/40 transition-all duration-500 cursor-pointer transform hover:bg-[#1e40af] hover:border-blue-400 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] hover:animate-[breathe_3s_ease-in-out_infinite]`}
              >
                <div className="p-2 rounded-xl bg-gradient-to-br from-white/5 to-transparent transition-all duration-500 relative z-10 group-hover:scale-110 group-hover:text-white">
                  {feat.icon}
                </div>
                <span className="text-xs font-bold text-gray-400 transition-colors duration-500 group-hover:text-white relative z-10 tracking-wide">
                  {feat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 第四屏：与开发者共创未来场景 */}
      <section id="cocreation" className="snap-start shrink-0 h-screen py-20 px-6 relative overflow-hidden bg-gradient-to-b from-[#0b0c2a] to-[#020617] flex flex-col justify-center items-center">
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)', backgroundSize: '100px 100px' }}>
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(59,130,246,0.2)_50%,transparent_100%)] h-1/4 w-full animate-[scanLine_8s_linear_infinite]" />
          </div>
          <div className="absolute top-[10%] left-[5%] text-blue-500/10 animate-[float_15s_ease-in-out_infinite]">
            <Hexagon size={120} strokeWidth={0.5} />
          </div>
          <div className="absolute bottom-[10%] right-[8%] text-purple-500/10 animate-[float_18s_ease-in-out_infinite_reverse]">
            <Cpu size={100} strokeWidth={0.5} />
          </div>
          <div className="absolute top-[40%] right-[15%] text-indigo-500/5 animate-[float_20s_ease-in-out_infinite]">
            <Layers size={140} strokeWidth={0.5} />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 blur-[150px] rounded-full animate-pulse" />
        </div>

        <div className="max-w-[1400px] mx-auto space-y-16 relative z-10 text-center w-full">
          <div className="space-y-6 animate-in slide-in-from-bottom duration-1000">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter drop-shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:animate-[textBreathe_2.5s_ease-in-out_infinite] transition-all cursor-default">与开发者共创未来场景</h2>
            <p className="text-blue-100/60 text-lg md:text-xl max-w-4xl mx-auto font-light leading-relaxed">
              开放时空底座，赋能场景创新。通过强大的 AI 与算力支撑，让每个创意精准落地。
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center gap-12 pt-8">
            <div className="group w-[520px] h-[520px] p-16 bg-[#050510]/90 border border-white/5 rounded-[3.5rem] transition-all duration-700 text-left flex flex-col justify-between shadow-2xl relative overflow-hidden hover:border-purple-500/50 hover:shadow-[0_0_60px_rgba(168,85,247,0.4)] hover:animate-[breathe-slow_4s_ease-in-out_infinite]">
              <div className="space-y-10 relative z-10">
                <div className="w-20 h-20 bg-purple-600/20 rounded-[1.5rem] flex items-center justify-center border border-purple-500/20 shadow-[inset_0_0_20px_rgba(168,85,247,0.1)] group-hover:scale-110 group-hover:bg-purple-600/30 transition-all duration-500">
                  <BrainCircuit size={44} className="text-purple-400 group-hover:text-purple-300" />
                </div>
                <div className="space-y-6">
                  <h3 className="text-4xl font-bold text-white tracking-tight leading-none group-hover:text-purple-300 transition-colors">云端模型训练</h3>
                  <p className="text-gray-400 text-lg leading-relaxed font-light">
                    提供弹性算力底座，支持海量时空样本的大大规模并行训练。预置多种地理大模型基底，赋能用户快速定制专属业务解译模型。
                  </p>
                </div>
              </div>
              <div className="relative z-10 pt-4">
                <button className="flex items-center space-x-2 text-purple-400 font-bold hover:text-purple-300 transition-colors group/link">
                  <span className="text-lg border-b border-transparent group-hover:link:border-purple-300 pb-1">立即开始模型训练</span>
                  <ExternalLink size={20} className="group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform duration-300" />
                </button>
              </div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-purple-600/5 blur-[60px] rounded-full group-hover:bg-purple-600/10 transition-colors" />
            </div>

            <div className="group w-[520px] h-[520px] p-16 bg-[#050510]/90 border border-white/5 rounded-[3.5rem] transition-all duration-700 text-left flex flex-col justify-between shadow-2xl relative overflow-hidden hover:border-blue-500/50 hover:shadow-[0_0_60px_rgba(59,130,246,0.4)] hover:animate-[breathe-slow_4s_ease-in-out_infinite]">
              <div className="space-y-10 relative z-10">
                <div className="w-20 h-20 bg-blue-600/20 rounded-[1.5rem] flex items-center justify-center border border-blue-500/20 shadow-[inset_0_0_20px_rgba(59,130,246,0.1)] group-hover:scale-110 group-hover:bg-blue-600/30 transition-all duration-500">
                  <Bot size={44} className="text-blue-400 group-hover:text-blue-300" />
                </div>
                <div className="space-y-6">
                  <h3 className="text-4xl font-bold text-white tracking-tight leading-none group-hover:text-blue-300 transition-colors">AI智能体 (Agents)</h3>
                  <p className="text-gray-400 text-lg leading-relaxed font-light">
                    构建具备感知、思考与执行能力的行业专家 Agent。通过自然语言交互实现时空资产检索、复杂分析链条编排及自动化决策生成。
                  </p>
                </div>
              </div>
              <div className="relative z-10 pt-4">
                <button className="flex items-center space-x-2 text-blue-400 font-bold hover:text-blue-300 transition-colors group/link">
                  <span className="text-lg border-b border-transparent group-hover:link:border-purple-300 pb-1">部署您的智能体</span>
                  <ExternalLink size={20} className="group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform duration-300" />
                </button>
              </div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-600/5 blur-[60px] rounded-full group-hover:bg-blue-600/10 transition-colors" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. 第五屏：新闻资讯 */}
      <section id="news" className="snap-start shrink-0 h-screen py-20 px-10 relative bg-[#111827] flex flex-col justify-center border-t border-white/5 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-[20%] left-[15%] w-[450px] h-[450px] bg-blue-600/5 blur-[120px] rounded-full animate-[float_20s_ease-in-out_infinite]" />
          <div className="absolute bottom-[20%] right-[15%] w-[450px] h-[450px] bg-indigo-600/5 blur-[120px] rounded-full animate-[float_25s_ease-in-out_infinite_reverse]" />
        </div>

        <div className="max-w-[1400px] mx-auto w-full relative z-10">
          <div className="flex flex-col items-center text-center space-y-5 -translate-y-12 mb-10 animate-in slide-in-from-top duration-1000">
            <div className="space-y-4">
              <h2 className="text-5xl font-black text-white tracking-[0.1em] leading-none hover:animate-[textBreathe_2.5s_ease-in-out_infinite] transition-all cursor-default">新闻资讯</h2>
              <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
              <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto leading-relaxed">
                聚焦时空信息领域前沿动态，解读行业发展趋势，分享技术创新成果。
              </p>
            </div>
            <button className="flex items-center space-x-2 text-blue-500 font-bold hover:text-blue-400 transition-colors group mt-2">
              <span className="text-sm tracking-widest uppercase">更多资讯</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-10 items-center justify-center animate-in slide-in-from-bottom duration-1000">
            <div className="w-[530px] h-[418px] group flex flex-col bg-[#0b101e] border border-white/5 rounded-[16px] overflow-hidden hover:border-blue-500/30 transition-all duration-500 shadow-2xl shrink-0 text-left">
              <div className="h-[240px] relative overflow-hidden bg-slate-900">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105" alt="Feature News" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b101e]/90 via-transparent to-transparent" />
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-blue-500 font-bold text-xs font-mono">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    <span>2023-12-15</span>
                  </div>
                  <h3 className="text-xl font-black text-white leading-tight group-hover:text-blue-400 transition-colors line-clamp-2">光谷信息发布新一代时空智能服务平台，引领行业数字化转型</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-light line-clamp-2">平台基于完全自主可控的云原生架构，融合了高分遥感、北斗导航与人工智能技术。</p>
                </div>
                <button className="flex items-center space-x-1 text-blue-500 font-black text-xs hover:text-blue-400 transition-all group/link mt-2">
                  <span>阅读全文</span>
                  <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="w-[530px] flex flex-col gap-2 shrink-0">
              {[
                { title: '自然资源部：全面推进实景三维中国建设，夯实数字中国时空基底', date: '2023-12-10', img: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=400&q=80' },
                { title: '国产高分卫星影像数据处理效率提升300%，AI算法立大功', date: '2023-12-05', img: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=400&q=80' },
                { title: '通导遥一体化应用场景创新大赛圆满落幕，数十个优秀项目脱颖而出', date: '2023-11-28', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80' }
              ].map((news, i) => (
                <div key={i} className="w-[530px] h-[134px] group flex items-center bg-[#0b101e] border border-white/5 rounded-[16px] p-4 hover:bg-white/5 hover:border-blue-500/20 transition-all duration-300 shadow-xl cursor-pointer text-left shrink-0">
                  <div className="w-32 h-24 rounded-[12px] overflow-hidden shrink-0 bg-slate-900 border border-white/10">
                    <img src={news.img} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" alt="" />
                  </div>
                  <div className="ml-5 space-y-2 flex-1">
                    <div className="text-[10px] text-gray-500 font-mono font-bold tracking-widest uppercase">{news.date}</div>
                    <h4 className="text-sm font-bold text-white leading-snug group-hover:text-blue-400 transition-colors line-clamp-2">{news.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. 第六屏：寻找时空资源之旅 */}
      <section id="journey" className="snap-start shrink-0 h-screen relative bg-[#00040f] overflow-hidden flex flex-col justify-between">
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-12 px-6 relative z-10">
          <div className="absolute inset-0 z-0 pointer-events-none">
             <img 
              src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1920&q=80" 
              className="w-full h-full object-cover animate-[dramaticZoom_30s_ease-in-out_infinite_alternate]" 
              alt="Deep Space Nebula" 
             />
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15)_0%,rgba(2,6,23,0.85)_100%)] opacity-85" />
          </div>
          
          <div className="space-y-6 relative z-10">
            <h2 className="text-5xl md:text-7xl font-normal text-white bg-gradient-to-r from-blue-200 via-white to-blue-400 bg-clip-text text-transparent drop-shadow-[0_10px_40px_rgba(30,58,138,0.5)]" style={{ fontFamily: "'Ma Shan Zheng', cursive" }}>
              寻找时空资源之旅
            </h2>
            <p className="text-blue-100/60 text-2xl font-light leading-relaxed max-w-4xl mx-auto">
              穿梭于星际数据瀚海，解码每一处坐标背后的价值密码。<br />从深空指令到价值发现，赋能您的时空智能探索之路。
            </p>
          </div>

          <button onClick={() => onNavigate('resource')} className="relative z-10 group/btn px-12 py-5 bg-white text-black rounded-full font-black text-xl overflow-hidden hover:scale-110 active:scale-95 transition-all duration-500 shadow-[0_20px_60px_rgba(59,130,246,0.3)]">
            <div className="absolute inset-0 bg-blue-600 translate-x-[-101%] group-hover/btn:translate-x-0 transition-transform duration-500 ease-in-out" />
            <span className="relative z-10 group-hover/btn:text-white flex items-center space-x-4">
              <span>开启资源探索大门</span>
              <ArrowRight size={22} className="group-hover/btn:translate-x-2 transition-transform duration-300" />
            </span>
          </button>
        </div>

        {/* 底部公司信息栏 */}
        <footer className="bg-[#020617] border-t border-white/5 py-14 px-[250px] relative z-20 flex flex-col space-y-10">
          <div className="flex items-center space-x-6">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-black italic">V</span>
            </div>
            <div className="h-10 w-px bg-gray-700" />
            <div className="flex flex-col">
              <div className="text-2xl font-black text-white tracking-tighter flex items-center gap-2">
                 <span>光谷信息</span>
                 <span className="w-[1px] h-4 bg-gray-600 mx-1" />
                 <span className="text-xl font-bold">市场化服务专区</span>
              </div>
              <div className="text-[10px] text-blue-500 font-bold uppercase tracking-[0.2em] mt-0.5">
                COMMERCIAL SERVICES
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="grid grid-cols-2 gap-x-20 gap-y-6 flex-1">
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-xs">
                  <span className="text-gray-500">指导单位:</span>
                  <span className="text-gray-300">湖北省地理信息中心</span>
                </div>
                <div className="flex items-start space-x-2 text-xs pt-4">
                  <span className="text-gray-500">地址:</span>
                  <span className="text-gray-300 leading-relaxed max-w-sm">湖北省武汉市东湖新技术开发区高新大道888号高农生物园总部A区19#楼</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-xs">
                  <span className="text-gray-500">主办单位:</span>
                  <span className="text-gray-300">武汉光谷信息技术股份有限公司</span>
                </div>
                <div className="flex items-center space-x-2 text-xs pt-4">
                  <span className="text-gray-500">客服:</span>
                  <span className="text-white font-black text-sm">400-6874-109</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-10 shrink-0">
               <div className="flex flex-col items-center space-y-2 group cursor-pointer">
                  <div className="w-20 h-20 bg-white rounded-lg p-1 shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                     <QrCode size="100%" className="text-slate-800" />
                  </div>
                  <span className="text-[10px] text-gray-500 font-bold tracking-wide">光谷信息公众号</span>
               </div>
               <div className="flex flex-col items-center space-y-2 group cursor-pointer">
                  <div className="w-20 h-20 bg-white rounded-lg p-1 shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                     <QrCode size="100%" className="text-slate-800" />
                  </div>
                  <span className="text-[10px] text-gray-500 font-bold tracking-wide">e图省事小程序</span>
               </div>
            </div>
          </div>
        </footer>
      </section>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes dramaticZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.6); }
        }
        @keyframes slowZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.12); }
        }
        @keyframes mapFloating {
          0% { transform: translate(-2%, -2%) scale(1.2); }
          50% { transform: translate(2%, 2%) scale(1.25); }
          100% { transform: translate(-2%, -2%) scale(1.2); }
        }
        @keyframes float {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, 30px) scale(1.05); }
          100% { transform: translate(0, 0) scale(1); }
        }
        @keyframes floatUp {
          0% { transform: translateY(0) scale(0.6) rotate(0deg); opacity: 0; }
          20% { opacity: 0.9; }
          50% { transform: translateY(-50vh) scale(1) rotate(15deg); opacity: 0.8; }
          80% { opacity: 0.9; }
          100% { transform: translateY(-110vh) scale(1.4) rotate(-15deg); opacity: 0; }
        }
        @keyframes scanLine {
          from { transform: translateY(-100%); }
          to { transform: translateY(400%); }
        }
        @keyframes breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes textBreathe {
          0%, 100% { 
            transform: scale(1); 
            text-shadow: 0 0 30px rgba(59,130,246,0.3);
          }
          50% { 
            transform: scale(1.04); 
            text-shadow: 0 0 50px rgba(59,130,246,0.6);
          }
        }
        @keyframes breathe-slow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
        .snap-y {
          scroll-snap-type: y mandatory;
        }
        .snap-start {
          scroll-snap-align: start;
        }
      `}} />
    </div>
  );
};

export default HomeView;