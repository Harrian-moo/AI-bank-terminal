import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Linkedin, Github, Twitter, ExternalLink, ArrowRight, Wallet, TrendingUp, Sparkles } from 'lucide-react';

interface FlipCardData {
  name: string;
  username: string;
  image: string;
  bio: string;
  stats: {
    following: number;
    followers: number;
    posts: number;
  };
  socialLinks?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
}

interface FlipCardProps {
  data: FlipCardData;
  isMinimal?: boolean;
  bgImage?: string;
}

export const FlipCard = ({ data, isMinimal = false, bgImage }: FlipCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative h-[280px] w-[210px] select-none [perspective:1000px] cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="w-full h-full relative transition-all duration-500"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 140, damping: 20 }}
      >
        {/* FRONT SIDE */}
        <div 
          className="absolute inset-0 w-full h-full rounded-[24px] border border-white/10 dark:border-neutral-800/85 bg-neutral-900/30 backdrop-blur-xl flex flex-col items-center justify-center p-4.5 overflow-hidden [backface-visibility:hidden] shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)] group-hover:border-red-500/25 transition-colors duration-300"
          style={{ 
            backfaceVisibility: 'hidden',
            backgroundImage: bgImage ? `url(${bgImage})` : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          {isMinimal ? (
            <>
              {/* Ultra clean cover protection to make text float perfectly on top of any background image */}
              <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/10 transition-colors duration-300" />
              
              {/* Centered Title */}
              <div className="z-10 flex flex-col justify-center items-center h-full text-center">
                <div className="px-4 py-2.5 rounded-2xl bg-neutral-950/75 backdrop-blur-md border border-white/20 shadow-[0_4px_20px_rgba(0,0,0,0.6)] group-hover:bg-neutral-950/90 transition-all duration-300">
                  <h4 className="text-[15px] font-bold text-white tracking-widest font-sans whitespace-nowrap">
                    {data.name}
                  </h4>
                </div>
              </div>

              {/* Minimal Flip Indicator */}
              <div className="absolute bottom-2.5 right-3 text-[7px] text-white/50 bg-neutral-950/50 backdrop-blur-sm px-2 py-0.5 rounded-full flex items-center gap-0.5 pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity">
                <span>FLIP</span>
                <ArrowRight size={8} />
              </div>
            </>
          ) : (
            <>
              {/* Standard full profile style */}
              <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-red-500/10 via-red-500/5 to-transparent pointer-events-none" />
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-red-500/5 rounded-full blur-2xl pointer-events-none" />

              {/* Profile Header */}
              <div className="w-full flex gap-3 items-center z-10">
                <div className="relative shrink-0">
                  <div className="absolute inset-x-0 -bottom-1 h-3 bg-red-500/15 rounded-full blur-sm" />
                  <img 
                    src={data.image} 
                    alt={data.name} 
                    className="w-10 h-10 rounded-xl object-cover border border-white/20 shadow-md referrerPolicy='no-referrer'"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0 text-left">
                  <h4 className="text-[12px] font-semibold text-white tracking-wide truncate">{data.name}</h4>
                  <p className="text-[9px] text-[#E30013] font-mono truncate">@{data.username}</p>
                </div>
              </div>

              {/* Center Graphic/Product Tag */}
              <div className="flex-1 flex flex-col justify-center items-center py-2 z-10">
                <div className="w-9 h-9 rounded-full bg-red-500/5 border border-red-500/10 flex items-center justify-center mb-1 bg-gradient-to-br from-red-500/10 to-transparent">
                  <Sparkles size={13} className="text-[#E30013] animate-pulse" />
                </div>
                <span className="text-[8px] tracking-[0.2em] font-mono text-zinc-500 uppercase">Interactive Asset</span>
              </div>

              {/* Stats Section */}
              <div className="w-full grid grid-cols-3 gap-2 border-t border-white/5 pt-3 z-10">
                <div className="text-center">
                  <p className="text-[11px] font-bold text-white font-mono">{data.stats.posts}</p>
                  <p className="text-[7.5px] text-zinc-500 uppercase tracking-wider font-mono">Posts</p>
                </div>
                <div className="text-center border-x border-white/5">
                  <p className="text-[11px] font-bold text-[#E30013] font-mono">
                    {data.stats.followers >= 1000 ? `${(data.stats.followers / 1000).toFixed(1)}k` : data.stats.followers}
                  </p>
                  <p className="text-[7.5px] text-zinc-500 uppercase tracking-wider font-mono">Followers</p>
                </div>
                <div className="text-center">
                  <p className="text-[11px] font-bold text-white font-mono">{data.stats.following}</p>
                  <p className="text-[7.5px] text-zinc-500 uppercase tracking-wider font-mono">Following</p>
                </div>
              </div>

              {/* Flip Hint */}
              <div className="absolute bottom-1 right-2 mt-1 text-[7px] text-zinc-500 flex items-center gap-0.5 pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity">
                <span>FLIP</span>
                <ArrowRight size={8} />
              </div>
            </>
          )}
        </div>

        {/* BACK SIDE */}
        <div 
          className="absolute inset-0 w-full h-full rounded-[24px] border border-white/10 dark:border-neutral-800/85 bg-neutral-950/95 backdrop-blur-xl flex flex-col justify-between p-4.5 overflow-hidden [backface-visibility:hidden] shadow-[0_12px_32px_-12px_rgba(0,0,0,0.8)] [transform:rotateY(180deg)]"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-neutral-950 via-neutral-900 to-neutral-950 pointer-events-none" />
          <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/5 rounded-full blur-2xl pointer-events-none" />

          {/* Bio Description Area */}
          <div className="flex-1 flex flex-col justify-start z-10 pt-1">
            <span className="text-[8px] font-bold tracking-widest text-[#E30013] uppercase font-mono mb-2">ABOUT THE SPACE</span>
            <p className="text-[10.5px] text-zinc-200 leading-relaxed font-light text-left">
              {data.bio}
            </p>
          </div>

          {/* Social Links and CTA Area */}
          <div className="border-t border-white/5 pt-3 z-10 flex flex-col gap-2.5">
            {/* Social Share Buttons (rendered optionally if social links provide) */}
            <div className="flex items-center gap-2">
              <span className="text-[8px] text-zinc-500 uppercase tracking-wider font-mono">Credits:</span>
              <span className="text-[8px] text-[#E30013] font-bold font-mono ml-auto">AI AUTHORIZED</span>
            </div>

            {/* CTA action button */}
            <button 
              className="w-full py-1.5 rounded-xl bg-gradient-to-r from-[#FF1E27] to-[#E30013] hover:from-[#ff3a41] hover:to-[#ff1e27] text-white text-[9.5px] font-semibold tracking-wider flex items-center justify-center gap-1 cursor-pointer hover:shadow-[0_4px_12px_rgba(227,0,19,0.3)] duration-300"
              onClick={(e) => {
                e.stopPropagation();
                alert(`正在为您跳转至 ${data.name} 场景办理页面...`);
              }}
            >
              <span>立即申请</span>
              <ExternalLink size={9.5} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
