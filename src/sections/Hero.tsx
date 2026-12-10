import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, FileText, ChevronDown } from 'lucide-react';
import { ResumeModal } from '../components/ResumeModal';
import CountUp from 'react-countup';

// Calculate years of experience dynamically starting from March 10, 2025
const getExperienceYears = () => {
    const startDate = new Date(2025, 2, 10); // March 10, 2025
    const now = new Date();
    const diffYears = (now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
    return Math.max(1, parseFloat(diffYears.toFixed(1)));
};

interface StatItem {
    value: number;
    decimals?: number;
    suffix: string;
    label: string;
}

const stats: StatItem[] = [
    { value: getExperienceYears(), decimals: 1, suffix: '+', label: 'Years Exp' },
    { value: 27, suffix: '+', label: 'Projects' },
    { value: 4, suffix: '', label: 'Internships' },
    { value: 99, suffix: '+', label: 'Certificates' },
];

interface ShardConfig {
    id: string;
    clipPath: string;
    startX: number;
    startY: number;
    startRotateX: number;
    startRotateY: number;
    startRotateZ: number;
    startScale: number;
    bgPosition: string;
}

// 14 irregular, unaligned polygon shards tiling the full card with jagged diagonal cracks
const HERO_SHARDS: ShardConfig[] = [
    {
        id: 'shard-1',
        clipPath: 'polygon(0% 0%, 24% 0%, 19% 29%, 0% 38%)',
        startX: -290,
        startY: -220,
        startRotateX: 42,
        startRotateY: -46,
        startRotateZ: -24,
        startScale: 0.68,
        bgPosition: '10% 15%',
    },
    {
        id: 'shard-2',
        clipPath: 'polygon(24% 0%, 53% 0%, 39% 42%, 19% 29%)',
        startX: -95,
        startY: -270,
        startRotateX: 52,
        startRotateY: -18,
        startRotateZ: 14,
        startScale: 0.64,
        bgPosition: '35% 15%',
    },
    {
        id: 'shard-3',
        clipPath: 'polygon(53% 0%, 78% 0%, 62% 27%, 39% 42%)',
        startX: 110,
        startY: -260,
        startRotateX: 46,
        startRotateY: 22,
        startRotateZ: -16,
        startScale: 0.66,
        bgPosition: '62% 15%',
    },
    {
        id: 'shard-4',
        clipPath: 'polygon(78% 0%, 100% 0%, 100% 33%, 81% 44%, 62% 27%)',
        startX: 300,
        startY: -210,
        startRotateX: 36,
        startRotateY: 48,
        startRotateZ: 22,
        startScale: 0.7,
        bgPosition: '88% 20%',
    },
    {
        id: 'shard-5',
        clipPath: 'polygon(0% 38%, 19% 29%, 23% 63%, 0% 71%)',
        startX: -310,
        startY: 20,
        startRotateX: -20,
        startRotateY: -50,
        startRotateZ: 18,
        startScale: 0.65,
        bgPosition: '10% 50%',
    },
    {
        id: 'shard-6',
        clipPath: 'polygon(19% 29%, 39% 42%, 46% 74%, 23% 63%)',
        startX: -140,
        startY: -60,
        startRotateX: 34,
        startRotateY: -30,
        startRotateZ: -20,
        startScale: 0.62,
        bgPosition: '32% 52%',
    },
    {
        id: 'shard-7',
        clipPath: 'polygon(39% 42%, 62% 27%, 68% 58%, 46% 74%)',
        startX: 40,
        startY: -90,
        startRotateX: -40,
        startRotateY: 26,
        startRotateZ: 26,
        startScale: 0.6,
        bgPosition: '54% 50%',
    },
    {
        id: 'shard-8',
        clipPath: 'polygon(62% 27%, 81% 44%, 68% 58%)',
        startX: 165,
        startY: -35,
        startRotateX: 48,
        startRotateY: 36,
        startRotateZ: -28,
        startScale: 0.58,
        bgPosition: '70% 44%',
    },
    {
        id: 'shard-9',
        clipPath: 'polygon(81% 44%, 100% 33%, 100% 64%, 87% 69%, 68% 58%)',
        startX: 310,
        startY: 35,
        startRotateX: -24,
        startRotateY: 50,
        startRotateZ: -18,
        startScale: 0.68,
        bgPosition: '90% 52%',
    },
    {
        id: 'shard-10',
        clipPath: 'polygon(0% 71%, 23% 63%, 28% 100%, 0% 100%)',
        startX: -280,
        startY: 230,
        startRotateX: -40,
        startRotateY: -44,
        startRotateZ: 20,
        startScale: 0.7,
        bgPosition: '14% 85%',
    },
    {
        id: 'shard-11',
        clipPath: 'polygon(23% 63%, 46% 74%, 51% 100%, 28% 100%)',
        startX: -90,
        startY: 270,
        startRotateX: -50,
        startRotateY: -16,
        startRotateZ: -14,
        startScale: 0.65,
        bgPosition: '36% 85%',
    },
    {
        id: 'shard-12',
        clipPath: 'polygon(46% 74%, 68% 58%, 51% 100%)',
        startX: 35,
        startY: 250,
        startRotateX: -46,
        startRotateY: 18,
        startRotateZ: 22,
        startScale: 0.6,
        bgPosition: '55% 80%',
    },
    {
        id: 'shard-13',
        clipPath: 'polygon(68% 58%, 87% 69%, 76% 100%, 51% 100%)',
        startX: 150,
        startY: 265,
        startRotateX: -44,
        startRotateY: 30,
        startRotateZ: -16,
        startScale: 0.66,
        bgPosition: '72% 84%',
    },
    {
        id: 'shard-14',
        clipPath: 'polygon(87% 69%, 100% 64%, 100% 100%, 76% 100%)',
        startX: 295,
        startY: 225,
        startRotateX: -38,
        startRotateY: 44,
        startRotateZ: -24,
        startScale: 0.72,
        bgPosition: '90% 88%',
    },
];

function BreakingCardShard({
    shard,
    index,
}: {
    shard: ShardConfig;
    index: number;
}) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                x: shard.startX,
                y: shard.startY,
                rotateX: shard.startRotateX,
                rotateY: shard.startRotateY,
                rotateZ: shard.startRotateZ,
                scale: shard.startScale,
            }}
            animate={{
                opacity: [0, 1, 1, 0],
                x: 0,
                y: 0,
                rotateX: 0,
                rotateY: 0,
                rotateZ: 0,
                scale: [shard.startScale, 0.985, 0.985, 1],
            }}
            transition={{
                duration: 2.15,
                delay: 0.1 + index * 0.045,
                times: [0, 0.2, 0.78, 1],
                ease: [0.16, 1, 0.3, 1],
            }}
            style={{
                clipPath: shard.clipPath,
                transformStyle: 'preserve-3d',
                backgroundColor: '#010a06',
                backgroundImage: `
                    radial-gradient(ellipse 140% 120% at ${shard.bgPosition}, rgba(16, 185, 129, 0.52) 0%, rgba(5, 150, 105, 0.26) 45%, transparent 80%),
                    linear-gradient(125deg, #010a06 0%, #021a10 48%, #04462c 100%)
                `,
            }}
            className="pointer-events-none absolute inset-0"
        >
            {/* Glowing emerald fracture bevel on each shard */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-300/20 via-transparent to-emerald-500/15" />
        </motion.div>
    );
}

export function Hero() {
    const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

    return (
        <section
            id="home"
            className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-3 pt-20 pb-8 sm:px-5 sm:pt-24 sm:pb-12 lg:px-7 [perspective:1600px]"
        >
            {/* Ambient background glow behind hero */}
            <div className="pointer-events-none absolute inset-0 -z-10">
                <div
                    className="absolute left-1/2 top-[-10%] h-[46rem] w-[46rem] -translate-x-1/2 rounded-full blur-[150px] opacity-45"
                    style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.22), transparent 70%)' }}
                />
            </div>

            {/* Screen-matched container */}
            <div className="relative w-full max-w-[1720px] [transform-style:preserve-3d]">
                {/* ══════════ 3D Breaking / Assembling Shards Layer (on enter / refresh) ══════════ */}
                <div
                    aria-hidden="true"
                    style={{ transformStyle: 'preserve-3d' }}
                    className="pointer-events-none absolute inset-0 z-20"
                >
                    {HERO_SHARDS.map((shard, index) => (
                        <BreakingCardShard
                            key={shard.id}
                            shard={shard}
                            index={index}
                        />
                    ))}
                </div>

                {/* ══════════ Main Unified Hero Card ══════════ */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96, rotateX: 5 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                    transition={{ duration: 0.8, delay: 1.55, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        transformStyle: 'preserve-3d',
                        backgroundColor: '#010a06',
                        backgroundImage: `
                            linear-gradient(to right, rgba(1, 10, 6, 0.98) 0%, rgba(1, 10, 6, 0.88) 32%, rgba(2, 16, 10, 0.45) 54%, transparent 72%),
                            radial-gradient(ellipse 75% 65% at 88% 28%, rgba(16, 185, 129, 0.8) 0%, rgba(5, 150, 105, 0.55) 28%, rgba(4, 120, 87, 0.28) 55%, transparent 75%),
                            linear-gradient(220deg, rgba(52, 211, 153, 0.42) 0%, rgba(16, 185, 129, 0.22) 28%, transparent 58%),
                            linear-gradient(115deg, #010a06 0%, #02140c 36%, #033521 60%, #065f3d 82%, #058a58 100%)
                        `,
                    }}
                    className="relative z-30 flex min-h-[calc(100svh-4.5rem)] lg:min-h-[92vh] lg:max-h-[940px] xl:min-h-[95vh] xl:max-h-[1000px] flex-col justify-between overflow-hidden rounded-[24px] border border-emerald-400/20 shadow-[0_25px_80px_-20px_rgba(16,185,129,0.35)] sm:rounded-[36px] lg:rounded-[44px]"
                >
                    {/* Ambient spotlight beam directly behind person */}
                    <div
                        className="pointer-events-none absolute -right-10 top-1/3 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full blur-[110px] opacity-90"
                        style={{ background: 'radial-gradient(circle, rgba(16, 185, 129, 0.58) 0%, rgba(5, 150, 105, 0.35) 38%, rgba(4, 120, 87, 0.15) 62%, transparent 75%)' }}
                    />
                    <div
                        className="pointer-events-none absolute left-[-8%] top-[-15%] h-[30rem] w-[30rem] rounded-full blur-[130px] opacity-20"
                        style={{ background: 'radial-gradient(circle, rgba(52, 211, 153, 0.3), transparent 70%)' }}
                    />

                    <div className="relative z-10 grid h-full flex-1 grid-cols-1 items-stretch lg:grid-cols-[1.12fr_0.88fr] xl:grid-cols-[1.16fr_0.84fr]">
                        {/* ─── Left Column: Pitch & Typography (Balanced for Viewport Fit) ─── */}
                        <div className="flex flex-col justify-center p-6 sm:p-8 md:p-10 lg:p-12 xl:p-14">
                            <div>
                                {/* Eyebrow / Kicker */}
                                <motion.div
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.55, delay: 0.15 }}
                                    className="flex items-center"
                                >
                                    <div className="inline-flex flex-wrap items-center gap-2 sm:gap-2.5 rounded-full border border-emerald-400/35 bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-emerald-500/15 px-3.5 py-1.5 shadow-[0_0_20px_rgba(16,185,129,0.2)] backdrop-blur-md">
                                        <span className="flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] animate-pulse" />
                                        <span className="font-mono text-xs font-bold tracking-[0.2em] text-white uppercase sm:text-sm">
                                            PRABU R
                                        </span>
                                        <span className="h-3 w-px bg-white/20 hidden sm:inline-block" />
                                        <span className="font-mono text-[0.6875rem] font-semibold tracking-wider text-emerald-300 uppercase sm:text-xs">
                                            CEO, Code Blaza Technology &bull; Full Stack Developer
                                        </span>
                                    </div>
                                </motion.div>

                                {/* Perfectly Balanced Headline */}
                                <motion.h1
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.7, delay: 0.25 }}
                                    className="mt-4 font-display text-[clamp(2.1rem,3.6vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white sm:mt-5"
                                >
                                    Building Technology.<br />
                                    <span className="text-emerald-400">Leading Innovation.</span>
                                </motion.h1>

                                {/* Description */}
                                <motion.p
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.65, delay: 0.35 }}
                                    className="mt-3.5 max-w-[54ch] text-[0.875rem] leading-relaxed text-slate-300 sm:mt-4 sm:text-[0.9375rem] lg:text-[1rem]"
                                >
                                    I am a technology entrepreneur and full stack developer passionate about building scalable software solutions, developing innovative digital products and leading technology initiatives.
                                </motion.p>
                                <motion.p
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.65, delay: 0.4 }}
                                    className="mt-2.5 max-w-[54ch] text-[0.8125rem] leading-relaxed text-slate-400 sm:text-[0.875rem]"
                                >
                                    As the CEO of Code Blaza Technology, I focus on business growth, product direction, software development and building technology-driven solutions that solve real-world problems, combining hands-on engineering experience with leadership.
                                </motion.p>

                                {/* Action Buttons */}
                                <motion.div
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.65, delay: 0.45 }}
                                    className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3"
                                >
                                    {/* About My Journey */}
                                    <a
                                        href="#journey"
                                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-5 py-3 text-xs font-medium text-emerald-200 transition-all duration-300 hover:scale-[1.02] hover:border-emerald-400/60 hover:bg-emerald-500/20 sm:px-6 sm:py-3.5 sm:text-[0.875rem]"
                                    >
                                        <span>About My Journey</span>
                                    </a>

                                    {/* View Resume Button */}
                                    <button
                                        onClick={() => setIsResumeModalOpen(true)}
                                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-xs font-medium text-slate-200 transition-all duration-300 hover:scale-[1.02] hover:border-white/40 hover:bg-white/15 hover:text-white sm:px-6 sm:py-3.5 sm:text-[0.875rem]"
                                    >
                                        <FileText className="h-4 w-4" />
                                        <span>View Resume</span>
                                    </button>

                                    {/* Colorful, suitable GitHub & LinkedIn icons next to Resume */}
                                    <div className="flex items-center gap-2">
                                        <a
                                            href="https://github.com/praburofficial"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="GitHub profile"
                                            className="grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-full border border-slate-700/80 bg-[#161b22] text-white shadow-md shadow-black/50 transition-all duration-300 hover:scale-110 hover:border-slate-500 hover:bg-[#21262d] hover:shadow-[0_0_18px_rgba(255,255,255,0.3)]"
                                        >
                                            <Github className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                                        </a>
                                        <a
                                            href="https://www.linkedin.com/in/prabu-r12092005"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="LinkedIn profile"
                                            className="grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-full border border-[#0a66c2] bg-[#0a66c2] text-white shadow-md shadow-[#0a66c2]/40 transition-all duration-300 hover:scale-110 hover:bg-[#004182] hover:shadow-[0_0_20px_rgba(10,102,194,0.75)]"
                                        >
                                            <Linkedin className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                                        </a>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Elevated Stats Card with Increased Height */}
                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.65, delay: 0.55 }}
                                className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-10 sm:gap-4"
                            >
                                {/* Increased Height Stats Card with Rotating Loop Border Line */}
                                <div className="relative w-full overflow-hidden rounded-2xl p-[1.5px] sm:rounded-3xl shadow-xl">
                                    {/* Rotating loop border line like header box border */}
                                    <motion.div
                                        className="pointer-events-none absolute inset-[-150%] gpu"
                                        style={{
                                            background:
                                                'conic-gradient(from 0deg, transparent 0deg, transparent 65deg, #34d399 90deg, #10b981 115deg, transparent 140deg, transparent 360deg)',
                                        }}
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                                    />

                                    {/* Stats Card Inner Surface */}
                                    <div className="relative z-10 grid h-full w-full grid-cols-4 divide-x divide-white/12 rounded-[calc(1rem-1.5px)] border border-white/10 bg-[#041f14]/85 px-3 py-5 backdrop-blur-xl sm:rounded-[calc(1.5rem-1.5px)] sm:px-6 sm:py-6">
                                        {stats.map((s) => (
                                            <div key={s.label} className="px-1 text-center first:pl-0.5 last:pr-0.5 sm:px-3">
                                                <dd className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-3xl">
                                                    <CountUp
                                                        end={s.value}
                                                        duration={2}
                                                        delay={1.65}
                                                        decimals={s.decimals ?? (Number.isInteger(s.value) ? 0 : 1)}
                                                        suffix={s.suffix}
                                                    />
                                                </dd>
                                                <p className="mt-1 text-[0.625rem] font-medium uppercase tracking-wider text-slate-300 sm:text-xs">
                                                    {s.label}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* ─── Right Column: Large, Prominent Person Image ─── */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="relative flex h-full min-h-[460px] w-full items-end justify-center overflow-hidden sm:min-h-[540px] lg:min-h-0 lg:justify-end"
                        >
                            <div className="relative flex h-full w-full items-end justify-center lg:justify-end">
                                <img
                                    src="/person.png"
                                    alt="Prabu R - CEO at Code Blaza Technology"
                                    width={1196}
                                    height={1315}
                                    fetchPriority="high"
                                    decoding="async"
                                    className="h-full w-auto max-w-full object-contain object-bottom sm:max-h-[640px] lg:max-h-[860px] xl:max-h-[920px] [mask-image:linear-gradient(to_bottom,transparent_0%,black_8%,black_100%)] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_16%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_8%,black_100%)] lg:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_16%,black_100%)] select-none"
                                />
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll cue indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.3, duration: 0.6 }}
                className="absolute inset-x-0 bottom-1 z-30 hidden justify-center sm:flex"
            >
                <a
                    href="#about"
                    className="group flex flex-col items-center gap-1 text-slate-400 transition-colors duration-300 hover:text-emerald-400"
                >
                    <span className="text-[0.625rem] uppercase tracking-[0.24em]">Scroll</span>
                    <ChevronDown className="h-3.5 w-3.5 animate-bounce opacity-70" />
                </a>
            </motion.div>

            <ResumeModal isOpen={isResumeModalOpen} onClose={() => setIsResumeModalOpen(false)} />
        </section>
    );
}
