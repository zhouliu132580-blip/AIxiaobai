/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Zap, 
  Target, 
  MousePointer2, 
  Cpu, 
  TrendingUp, 
  Compass,
  Layers,
  Sparkles
} from 'lucide-react';

// --- Types ---
interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  content: string[];
  highlight: string;
  bgImage: string;
  icon: React.ElementType;
  accent: string;
  type?: 'default' | 'grid';
}

// --- Data ---
const slides: SlideData[] = [
  {
    id: 0,
    title: "AI小白入门指南",
    subtitle: "不追工具，只练能力",
    content: [
      "面对AI爆发，焦虑是必然的",
      "但解决焦虑的方法不是追逐每一个工具",
      "而是培养核心的协作底层逻辑"
    ],
    highlight: "工具总会过时，但协作能力永远有用",
    bgImage: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=2000",
    icon: Sparkles,
    accent: "text-cyan-400"
  },
  {
    id: 1,
    title: "找准方向",
    subtitle: "明确你与AI的关系",
    content: [
      "🔥 只想提效：关注写文案、做表格、省时间",
      "🚀 想转行AI：深入原理，了解产品逻辑",
      "不同的路，有不同的学法"
    ],
    highlight: "先想明白要去哪，才不会盲目跟风",
    bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000",
    icon: Target,
    accent: "text-blue-400"
  },
  {
    id: 2,
    title: "找个最小切入点",
    subtitle: "从解决一件小事开始",
    content: [
      "不要等“学完所有知识”再动手",
      "解决一份周报、查一组数据、构思一个提纲",
      "感受AI带来的“正反馈”"
    ],
    highlight: "正反馈比刷5节入门课都管用",
    bgImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2000",
    icon: MousePointer2,
    accent: "text-emerald-400"
  },
  {
    id: 10,
    title: "AI 能力进阶 10 大等级",
    subtitle: "从认知到创造，与 AI 共进化",
    type: 'grid',
    content: [
      "L1 认知空白：从未主动使用AI工具",
      "L2 好奇尝试：浅尝辄止，很快放弃",
      "L3 简单搬运：当作搜索引擎直接复制",
      "L4 基础执行：掌握基础提示完成任务",
      "L5 进阶协作：学会思维链处理常规工作",
      "L6 系统设计：系统化设计提示多轮迭代",
      "L7 流程整合：AI集成工作流自动化",
      "L8 规模提效：构建多代理工作流Agent",
      "L9 认知融合：开发创新工具知识重构",
      "L10 人机共创：决策底层融入战略创新"
    ],
    highlight: "进化之路：从工具使用者到AI共创引领者",
    bgImage: "https://images.unsplash.com/photo-1620712943543-bcc4628c925d?auto=format&fit=crop&q=80&w=2000",
    icon: Layers,
    accent: "text-indigo-400"
  },
  {
    id: 3,
    title: "看懂底层逻辑",
    subtitle: "从“聊天”到“做事”的进化",
    content: [
      "💬 只能聊天：简单的问答对白",
      "✍️ 提示词：学会指挥AI做对事",
      "🛠️ 调用工具：查资料、做表格、写代码",
      "🧠 专属知识：记住你的习惯与专业知识",
      "🤖 自动任务：自主完成复杂工作流"
    ],
    highlight: "AI的进化只有一个目标：从‘会聊天’变成‘能靠谱做事’",
    bgImage: "https://images.unsplash.com/photo-1620712943543-bcc4628c925d?auto=format&fit=crop&q=80&w=2000",
    icon: Cpu,
    accent: "text-purple-400"
  },
  {
    id: 4,
    title: "找到自己的节奏",
    subtitle: "不要被速度搞懵",
    content: [
      "只要学的慢，就可以不用学（是玩笑也是实话）",
      "不用逼自己学会所有，只要学会你需要的那部分",
      "保持关注，但不盲从"
    ],
    highlight: "和AI协作是能力，不是负担",
    bgImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=2000",
    icon: Compass,
    accent: "text-orange-400"
  },
  {
    id: 5,
    title: "开始你的协作之路",
    subtitle: "慢慢走，就不会落后",
    content: [
      "AI发展再快，人依然是核心",
      "找准方向、从小事入手、坚持协作",
      "你就是未来的一流AI玩家"
    ],
    highlight: "培养协作能力，从今天的第一个场景和对话开始",
    bgImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=2000",
    icon: TrendingUp,
    accent: "text-rose-400"
  }
];

// --- Components ---

const ProgressBar = ({ current, total }: { current: number, total: number }) => (
  <div className="fixed top-0 left-0 w-full h-1 bg-white/10 z-50">
    <motion.div 
      className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
      initial={{ width: 0 }}
      animate={{ width: `${((current + 1) / total) * 100}%` }}
      transition={{ type: 'spring', stiffness: 50, damping: 20 }}
    />
  </div>
);

const Navigation = ({ 
  onPrev, 
  onNext, 
  current, 
  total 
}: { 
  onPrev: () => void, 
  onNext: () => void, 
  current: number, 
  total: number 
}) => (
  <div className="fixed bottom-8 left-0 w-full flex justify-between items-center px-8 z-50">
    <button 
      onClick={onPrev}
      disabled={current === 0}
      className={`p-4 rounded-full border border-white/20 backdrop-blur-md transition-all ${current === 0 ? 'opacity-30' : 'hover:bg-white/10 active:scale-90 hover:border-white/50'}`}
    >
      <ChevronLeft className="w-6 h-6 text-white" />
    </button>
    
    <div className="flex gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div 
          key={i} 
          className={`h-1.5 transition-all duration-300 rounded-full ${i === current ? 'w-8 bg-cyan-500 shadow-[0_0_8px_#06b6d4]' : 'w-2 bg-white/20'}`} 
        />
      ))}
    </div>

    <button 
      onClick={onNext}
      disabled={current === total - 1}
      className={`p-4 rounded-full border border-white/20 backdrop-blur-md transition-all ${current === total - 1 ? 'opacity-30' : 'hover:bg-white/10 active:scale-90 hover:border-white/50'}`}
    >
      <ChevronRight className="w-6 h-6 text-white" />
    </button>
  </div>
);

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    if (currentIndex < slides.length - 1) {
      setDirection(1);
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex(prev => prev - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95
    })
  };

  const currentSlide = slides[currentIndex];
  const Icon = currentSlide.icon;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#020205] text-white font-sans selection:bg-cyan-500/30">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.4 },
              scale: { duration: 0.4 }
            }}
            className="absolute inset-0"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] hover:scale-110"
              style={{ backgroundImage: `url(${currentSlide.bgImage})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[#020205]/40 via-[#020205]/60 to-[#020205]" />
              <div className="absolute inset-0 backdrop-blur-[2px]" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Decorative Grids/Lines */}
      <div className="absolute inset-0 z-1 pointer-events-none opacity-20">
        <div className="h-full w-full" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      {/* UI Elements */}
      <ProgressBar current={currentIndex} total={slides.length} />
      
      {/* Content Layer */}
      <main className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none">
        <div className="max-w-6xl w-full px-8 md:px-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="pointer-events-auto"
            >
              <div className="flex flex-col gap-6">
                {/* Micro Label */}
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-3"
                >
                  <div className={`p-2 rounded-lg bg-white/5 border border-white/10 ${currentSlide.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono tracking-[0.3em] uppercase opacity-50">
                    Step {currentIndex + 1} / {slides.length}
                  </span>
                </motion.div>

                {/* Main Titles */}
                <div className="space-y-4">
                  <h1 className="text-5xl md:text-8xl font-display font-medium tracking-tight leading-tight">
                    {currentSlide.title}
                  </h1>
                  {currentSlide.subtitle && (
                    <h2 className={`text-2xl md:text-3xl font-display font-light italic ${currentSlide.accent}`}>
                      {currentSlide.subtitle}
                    </h2>
                  )}
                </div>

                <div className="h-px w-24 bg-gradient-to-r from-cyan-500 to-transparent my-4" />

                {/* Content List */}
                {currentSlide.type === 'grid' ? (
                  <div className="relative mt-4 w-full max-w-5xl">
                    {/* Background Progress Path (Desktop Only) */}
                    <div className="absolute top-1/2 left-0 w-full h-px bg-white/5 -translate-y-1/2 hidden md:block" />
                    
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 relative z-10">
                      {currentSlide.content.map((item, idx) => {
                        const [level, desc] = item.split(' ');
                        const intensity = (idx + 1) / 10;
                        return (
                          <motion.div
                            key={idx}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 + (idx * 0.08), type: "spring", stiffness: 100 }}
                            className="relative group cursor-default"
                          >
                            <div className={`absolute -inset-0.5 bg-gradient-to-br from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/20 group-hover:to-purple-500/20 rounded-xl blur-sm transition-all duration-500`} />
                            <div className="relative p-4 md:p-5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md hover:border-white/40 transition-all flex flex-col gap-2 h-full">
                              <div className="flex justify-between items-center">
                                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 ${currentSlide.accent}`}>
                                  {level}
                                </span>
                                <div 
                                  className="w-1.5 h-1.5 rounded-full shadow-[0_0_8px_currentColor]"
                                  style={{ 
                                    color: `rgba(34, 211, 238, ${0.3 + (intensity * 0.7)})`,
                                    backgroundColor: 'currentColor'
                                  }}
                                />
                              </div>
                              <div className="text-sm md:text-base font-light text-white/70 leading-snug group-hover:text-white transition-colors">
                                {desc}
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <ul className="space-y-4 max-w-2xl">
                    {currentSlide.content.map((item, idx) => (
                      <motion.li 
                        key={idx}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.4 + (idx * 0.1) }}
                        className="flex items-start gap-4 text-lg md:text-xl text-white/70 leading-relaxed font-light"
                      >
                        <div className={`mt-2.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.8)]`} />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                )}

                {/* Key Highlight Card */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-12 group relative"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur opacity-30 transition duration-1000 group-hover:opacity-100" />
                  <div className="relative p-6 md:p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
                    <div className="flex items-center gap-3 mb-3">
                      <Zap className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Core Insight</span>
                    </div>
                    <p className="text-2xl md:text-3xl font-medium text-white/90">
                      {currentSlide.highlight}
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <Navigation 
        onPrev={prevSlide} 
        onNext={nextSlide} 
        current={currentIndex} 
        total={slides.length} 
      />

      {/* Floating Graphic Accents */}
      <div className="absolute top-12 right-12 flex flex-col items-end gap-1 opacity-20 hidden md:flex">
        <div className="text-[10px] font-mono">SYSTEM READY</div>
        <div className="flex gap-1">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="w-12 h-1 bg-white" />
          ))}
        </div>
      </div>
    </div>
  );
}
