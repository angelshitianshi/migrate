import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  ArrowRight, ChevronDown, Globe, BarChart3, FileText, Compass,
  CheckCircle, Star, Menu, X, ArrowUpRight, Zap, Shield, Clock
} from "lucide-react";

// ── Asset URLs ──────────────────────────────────────────────────────────────
const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663756700543/hTGSUxUhKyvezP9PTfavde/hero-bg-oVuMfQiaaw8aMNfokfjNvz.webp";
const WORLD_MAP = "https://d2xsxph8kpxj0f.cloudfront.net/310519663756700543/hTGSUxUhKyvezP9PTfavde/world-map-ZmxXhKiJJ4F98cBtSZjNCU.webp";
const LOGO_ICON = "https://d2xsxph8kpxj0f.cloudfront.net/310519663756700543/hTGSUxUhKyvezP9PTfavde/logo-icon-bmQmDpD4zRAPBgFEZ7AJAN.webp";
const FEATURE_ANALYSIS = "https://d2xsxph8kpxj0f.cloudfront.net/310519663756700543/hTGSUxUhKyvezP9PTfavde/feature-analysis-Emdqzs4QEDZhifvHu45UQm.webp";
const FEATURE_REPORT = "https://d2xsxph8kpxj0f.cloudfront.net/310519663756700543/hTGSUxUhKyvezP9PTfavde/feature-report-SNRV2D9LaQjX6a8ZQwaARr.webp";

// ── Data ─────────────────────────────────────────────────────────────────────
const destinations = [
  { flag: "🇨🇦", name: "加拿大", program: "联邦快速通道 · FSW", match: 91, time: "12–18月", cost: "~¥30万", tags: ["教育优质", "福利完善", "快速通道"] },
  { flag: "🇦🇺", name: "澳大利亚", program: "技术独立移民 · 189", match: 86, time: "12–24月", cost: "~¥25万", tags: ["无需雇主", "阳光气候", "多元文化"] },
  { flag: "🇵🇹", name: "葡萄牙", program: "D7 被动收入居留", match: 78, time: "6–12月", cost: "~¥15万", tags: ["无移民监", "欧盟通行", "低成本"] },
  { flag: "🇩🇪", name: "德国", program: "机会卡 · Chancenkarte", match: 74, time: "6–12月", cost: "~¥10万", tags: ["免费教育", "工业强国", "蓝卡"] },
  { flag: "🇸🇬", name: "新加坡", program: "就业准证 · EP", match: 71, time: "3–6月", cost: "~¥5万", tags: ["亚洲枢纽", "低税率", "华人友好"] },
  { flag: "🇳🇿", name: "新西兰", program: "技术移民 · SMC", match: 68, time: "12–18月", cost: "~¥20万", tags: ["自然环境", "宜居城市", "教育"] },
];

const steps = [
  { num: "01", icon: <FileText size={20} />, title: "填写个人档案", desc: "输入年龄、学历、工作经验、语言成绩、资产状况及移民偏好，全程约 5 分钟。" },
  { num: "02", icon: <BarChart3 size={20} />, title: "AI 智能评估", desc: "算法对比全球 20+ 国家移民政策，计算您在每个项目的得分与成功率。" },
  { num: "03", icon: <Globe size={20} />, title: "获取专属报告", desc: "Top 3 推荐国家、逐项得分分析、差距提升建议，一份报告看清移民路径。" },
  { num: "04", icon: <Compass size={20} />, title: "制定行动计划", desc: "材料清单、申请时间轴、提分建议，帮助您从「想移民」到「真正出发」。" },
];

const stats = [
  { num: "20+", label: "覆盖国家" },
  { num: "50+", label: "移民项目" },
  { num: "98%", label: "用户满意度" },
  { num: "3min", label: "获取报告" },
];

const features = [
  { icon: <Zap size={18} />, title: "实时政策数据库", desc: "每周同步各国最新移民政策、分数线变动及配额信息，确保推荐基于最新规则。" },
  { icon: <Shield size={18} />, title: "硬规则精准过滤", desc: "优先排除不符合硬性门槛的项目，避免浪费时间在无法申请的路径上。" },
  { icon: <BarChart3 size={18} />, title: "差距量化分析", desc: "不仅告诉您「能不能」，更告诉您「差多少」以及「如何提升」。" },
  { icon: <Clock size={18} />, title: "全流程时间轴", desc: "从准备材料到拿到身份，每个阶段的预期时间和关键节点一目了然。" },
  { icon: <CheckCircle size={18} />, title: "材料清单生成", desc: "根据您的目标国家和申请路径，自动生成个性化的材料准备清单。" },
  { icon: <Star size={18} />, title: "持续跟踪更新", desc: "档案保存后，当政策变动影响您的匹配度时，第一时间推送通知。" },
];

const testimonials = [
  { name: "张先生", title: "IT工程师 · 已移居加拿大", text: "MigrAI 帮我发现了省提名这条路，比我自己研究节省了大量时间。报告里的差距分析非常精准，照着做雅思提分后顺利拿到 ITA。", score: "CRS 492" },
  { name: "李女士", title: "企业主 · 已获葡萄牙居留", text: "我资产充足但没有工作经验，传统移民中介都推荐投资移民，MigrAI 却发现 D7 更适合我，省了几十万。", score: "匹配度 84%" },
  { name: "王先生", title: "医生 · 正在申请澳大利亚", text: "医疗职业在澳洲 SOL 列表里，但我之前完全不知道。MigrAI 的职业评估让我意识到自己的优势，现在 EOI 已经提交。", score: "EOI 85分" },
];

// ── Animation Variants ───────────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};
const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.08 } },
};

// ── Sub-components ───────────────────────────────────────────────────────────
function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-white/50 tracking-widest uppercase mb-6">
      <span className="w-1 h-1 rounded-full bg-white/40 inline-block" />
      {children}
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDestIdx, setActiveDestIdx] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-rotate destinations
  useEffect(() => {
    const t = setInterval(() => setActiveDestIdx(i => (i + 1) % destinations.length), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0f11] text-white overflow-x-hidden">

      {/* ── NAV ─────────────────────────────────────────────────────── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0f0f11]/90 backdrop-blur-xl border-b border-white/8" : "bg-transparent"}`}>
        <div className="container flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center overflow-hidden">
              <img src={LOGO_ICON} alt="MigrAI" className="w-5 h-5 object-contain" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">MigrAI</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm text-white/50">
            {["功能介绍", "目的地", "使用流程", "用户故事"].map(item => (
              <a key={item} href="#" className="hover:text-white transition-colors duration-200">{item}</a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm text-white/50 hover:text-white transition-colors px-4 py-2">登录</button>
            <button className="text-sm font-semibold bg-white text-[#0f0f11] px-5 py-2 rounded-full hover:bg-white/90 active:scale-[0.97] transition-all duration-150">
              免费评估
            </button>
          </div>

          {/* Mobile menu */}
          <button className="md:hidden p-2 text-white/60 hover:text-white" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0f0f11] border-t border-white/8 px-6 py-4 flex flex-col gap-4"
            >
              {["功能介绍", "目的地", "使用流程", "用户故事"].map(item => (
                <a key={item} href="#" className="text-sm text-white/60 hover:text-white py-1">{item}</a>
              ))}
              <button className="mt-2 w-full bg-white text-[#0f0f11] text-sm font-semibold py-3 rounded-full">免费评估</button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── HERO ────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden grid-bg">
        {/* Background image */}
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <img src={HERO_BG} alt="" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f11]/20 via-transparent to-[#0f0f11]" />
        </motion.div>

        <motion.div className="container relative z-10 pt-24 pb-16" style={{ opacity: heroOpacity }}>
          <div className="max-w-4xl">
            <motion.div variants={stagger} initial="hidden" animate="visible">
              <motion.div variants={fadeUp}>
                <SectionLabel>AI 驱动的移民决策引擎</SectionLabel>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="font-display text-5xl md:text-7xl lg:text-8xl font-black leading-[1.05] tracking-tight mb-6"
              >
                不是每个人<br />
                <span className="italic text-white/60">都适合</span><br />
                加拿大
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-lg md:text-xl text-white/50 max-w-xl leading-relaxed mb-10"
              >
                输入您的真实条件，MigrAI 用算法为您匹配全球最合适的移民路径——
                不是最热门的，而是<strong className="text-white/80">最适合您的</strong>。
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                <button className="group flex items-center justify-center gap-2 bg-white text-[#0f0f11] font-semibold px-8 py-4 rounded-full hover:bg-white/90 active:scale-[0.97] transition-all duration-150 text-base">
                  3 分钟获取专属报告
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                </button>
                <button className="flex items-center justify-center gap-2 border border-white/15 text-white/70 hover:text-white hover:border-white/30 px-8 py-4 rounded-full transition-all duration-200 text-base">
                  查看示例报告
                  <ArrowUpRight size={15} />
                </button>
              </motion.div>
            </motion.div>
          </div>

          {/* Floating stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7, ease: "easeOut" }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl"
          >
            {stats.map((s, i) => (
              <div key={i} className="bg-white/5 border border-white/8 rounded-2xl p-4 backdrop-blur-sm">
                <div className="font-display text-3xl font-black text-white">{s.num}</div>
                <div className="text-xs text-white/40 mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <span className="text-xs tracking-widest uppercase">向下滚动</span>
          <ChevronDown size={16} />
        </motion.div>
      </section>

      {/* ── DESTINATIONS ────────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="container relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeUp}>
              <SectionLabel>覆盖目的地</SectionLabel>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-black mb-4">
              全球 20+ 热门<br />移民目的地
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/40 text-lg mb-16 max-w-lg">
              从北美到欧洲，从东南亚到大洋洲，覆盖中国家庭最关注的主流移民国家。
            </motion.p>
          </motion.div>

          {/* World map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative rounded-3xl overflow-hidden border border-white/8 mb-12"
          >
            <img src={WORLD_MAP} alt="世界地图" className="w-full object-cover" style={{ maxHeight: 420 }} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f11] via-transparent to-transparent" />
          </motion.div>

          {/* Destination cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {destinations.map((d, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06 }}
                className={`group relative bg-[#1a1a1e] border rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:border-white/20 hover:bg-[#1e1e22] ${activeDestIdx === i ? "border-white/20 bg-[#1e1e22]" : "border-white/8"}`}
                onClick={() => setActiveDestIdx(i)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{d.flag}</span>
                    <div>
                      <div className="font-semibold text-white">{d.name}</div>
                      <div className="text-xs text-white/40 mt-0.5">{d.program}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black font-display text-white">{d.match}%</div>
                    <div className="text-xs text-white/30">匹配度</div>
                  </div>
                </div>

                {/* Match bar */}
                <div className="h-1 bg-white/8 rounded-full overflow-hidden mb-4">
                  <motion.div
                    className="h-full bg-white rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${d.match}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.06 + 0.3, ease: "easeOut" }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-white/40 mb-4">
                  <span>⏱ {d.time}</span>
                  <span>💰 {d.cost}</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {d.tags.map((tag, j) => (
                    <span key={j} className="text-xs px-2.5 py-1 rounded-full bg-white/6 border border-white/8 text-white/50">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight size={14} className="text-white/40" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0c0c0e] relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp} className="flex justify-center">
              <SectionLabel>使用流程</SectionLabel>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-black">
              从输入到报告<br />
              <span className="italic text-white/40">只需 3 分钟</span>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                className="relative"
              >
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-white/15 to-transparent z-0" style={{ width: "calc(100% - 2rem)", left: "calc(100% - 1rem)" }} />
                )}

                <div className="relative z-10 bg-[#1a1a1e] border border-white/8 rounded-2xl p-6 hover:border-white/15 transition-colors duration-300">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-white/8 flex items-center justify-center text-white/60">
                      {step.icon}
                    </div>
                    <span className="font-display text-4xl font-black text-white/8">{step.num}</span>
                  </div>
                  <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ────────────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            {/* Left: text */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.div variants={fadeUp}>
                <SectionLabel>核心功能</SectionLabel>
              </motion.div>
              <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-black mb-6">
                不只是推荐<br />
                <span className="italic text-white/40">更是行动指南</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-white/40 text-lg leading-relaxed mb-8">
                MigrAI 的价值不在于告诉您「加拿大很好」，而在于告诉您
                「您的 CRS 差 40 分，雅思提到 7.0 就能弥补」。
              </motion.p>
              <motion.div variants={fadeUp}>
                <button className="group flex items-center gap-2 text-white font-semibold border border-white/20 px-6 py-3 rounded-full hover:bg-white/5 transition-all duration-200">
                  查看完整功能列表
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            </motion.div>

            {/* Right: radar chart image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden border border-white/8 glow-md">
                <img src={FEATURE_ANALYSIS} alt="能力雷达图" className="w-full object-cover" />
              </div>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-[#1a1a1e] border border-white/15 rounded-2xl p-4 backdrop-blur-sm"
              >
                <div className="text-xs text-white/40 mb-1">综合竞争力</div>
                <div className="font-display text-3xl font-black text-white">82<span className="text-lg text-white/40">/100</span></div>
                <div className="text-xs text-white/40 mt-1">适合 12 个移民项目</div>
              </motion.div>
            </motion.div>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                className="bg-[#1a1a1e] border border-white/8 rounded-2xl p-6 hover:border-white/15 hover:bg-[#1e1e22] transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-xl bg-white/8 flex items-center justify-center text-white/60 mb-4">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REPORT PREVIEW ──────────────────────────────────────────── */}
      <section className="py-24 bg-[#0c0c0e] relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: report image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative order-2 lg:order-1"
            >
              <div className="rounded-3xl overflow-hidden border border-white/8 glow-md">
                <img src={FEATURE_REPORT} alt="推荐报告预览" className="w-full object-cover" />
              </div>
              {/* Floating cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -top-4 -right-4 bg-[#1a1a1e] border border-white/15 rounded-xl p-3 text-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">🇨🇦</span>
                  <div>
                    <div className="font-semibold text-white text-xs">加拿大 FSW</div>
                    <div className="text-white/40 text-xs">匹配度 91%</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: text */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="order-1 lg:order-2"
            >
              <motion.div variants={fadeUp}>
                <SectionLabel>报告示例</SectionLabel>
              </motion.div>
              <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-black mb-6">
                一份报告<br />
                <span className="italic text-white/40">看清所有路径</span>
              </motion.h2>
              <motion.div variants={stagger} className="space-y-4 mb-8">
                {[
                  { label: "Top 3 推荐国家", desc: "基于您的档案，精选最匹配的三个移民目的地" },
                  { label: "逐项得分分析", desc: "年龄、学历、语言、工作经验每项的得分明细" },
                  { label: "差距提升建议", desc: "量化告诉您差多少分，以及具体如何提升" },
                  { label: "申请材料清单", desc: "针对目标国家的个性化材料准备清单" },
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeUp} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full border border-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm">{item.label}</div>
                      <div className="text-white/40 text-sm mt-0.5">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
              <motion.div variants={fadeUp}>
                <button className="group flex items-center gap-2 bg-white text-[#0f0f11] font-semibold px-7 py-3.5 rounded-full hover:bg-white/90 active:scale-[0.97] transition-all duration-150">
                  查看完整示例报告
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="container relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp} className="flex justify-center">
              <SectionLabel>用户故事</SectionLabel>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-black">
              他们用 MigrAI<br />
              <span className="italic text-white/40">找到了自己的路</span>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                className="bg-[#1a1a1e] border border-white/8 rounded-2xl p-6 hover:border-white/15 transition-colors duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={12} className="fill-white/60 text-white/60" />
                  ))}
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-white/30 text-xs mt-0.5">{t.title}</div>
                  </div>
                  <div className="text-xs px-2.5 py-1 rounded-full bg-white/6 border border-white/8 text-white/50">
                    {t.score}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        {/* Glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[300px] rounded-full bg-white/3 blur-[100px]" />
        </div>

        <div className="container relative z-10 text-center">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeUp} className="flex justify-center">
              <SectionLabel>立即开始</SectionLabel>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display text-5xl md:text-7xl font-black mb-6 leading-tight">
              您的移民路径<br />
              <span className="italic text-white/40">正在等待</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/40 text-lg mb-10 max-w-lg mx-auto">
              免费填写个人档案，3 分钟获取专属移民推荐报告。
              已有 <strong className="text-white/70">12,000+</strong> 位用户完成评估。
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group flex items-center justify-center gap-2 bg-white text-[#0f0f11] font-semibold px-10 py-4 rounded-full hover:bg-white/90 active:scale-[0.97] transition-all duration-150 text-base">
                免费开始评估
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <button className="flex items-center justify-center gap-2 border border-white/15 text-white/60 hover:text-white hover:border-white/30 px-10 py-4 rounded-full transition-all duration-200 text-base">
                下载 App
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────── */}
      <footer className="border-t border-white/8 py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center overflow-hidden">
                  <img src={LOGO_ICON} alt="MigrAI" className="w-4 h-4 object-contain" />
                </div>
                <span className="font-display font-bold text-base">MigrAI</span>
              </div>
              <p className="text-sm text-white/30 max-w-xs">用数据和算法，为每一位中国家庭找到最合适的移民路径。</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-16 gap-y-3 text-sm text-white/40">
              {["功能介绍", "目的地", "使用流程", "用户故事", "关于我们", "联系我们"].map(item => (
                <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/20">
            <span>© 2025 MigrAI. 保留所有权利。</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white/40 transition-colors">隐私政策</a>
              <a href="#" className="hover:text-white/40 transition-colors">服务条款</a>
              <a href="#" className="hover:text-white/40 transition-colors">免责声明</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
