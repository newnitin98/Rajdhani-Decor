"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Heart, MessageCircle } from "lucide-react";

function InstagramIcon({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

// TODO: Replace with real Instagram post data (image URLs, captions, likes/comments)
// from the production Instagram Basic Display API integration.
const mockPosts = [
  { id: 1, gradient: "from-[#8B6914] via-[#5c3d20] to-[#2c1e10]", likes: "124", comments: "8", caption: "New curtain collection arrived ✨" },
  { id: 2, gradient: "from-[#1a3040] via-[#2d5a7a] to-[#0d1e2a]", likes: "89", comments: "5", caption: "Premium sofa fabric textures" },
  { id: 3, gradient: "from-[#5a3570] via-[#2d1a3a] to-[#1a0d2a]", likes: "203", comments: "14", caption: "Wallpaper transformation 🏡" },
  { id: 4, gradient: "from-[#C4A35A] via-[#8B6914] to-[#5c3d20]", likes: "156", comments: "11", caption: "Champagne velvet drapes" },
  { id: 5, gradient: "from-[#2d5a2d] via-[#1a2d1a] to-[#0d1a0d]", likes: "78", comments: "3", caption: "Custom sofa covers — any size" },
  { id: 6, gradient: "from-[#C4923A] via-[#7a5520] to-[#3a2a10]", likes: "167", comments: "9", caption: "Showroom interior — visit us!" },
];

export default function InstagramSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-24 lg:py-36 bg-[#2c2c2c] relative overflow-hidden">
      {/* Gold border top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-5"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] flex items-center justify-center shadow-lg shadow-[#dd2a7b]/30">
              <InstagramIcon size={24} className="text-white" />
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#c9a96e] text-xs tracking-[0.4em] uppercase font-sans font-medium mb-3"
          >
            Follow Our Journey
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl text-white font-light mb-2"
          >
            @rajdhanidecor.jbp
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/40 font-sans text-sm"
          >
            Daily décor inspiration, new arrivals and styling tips
          </motion.p>
        </div>

        {/* Mock Instagram grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-12"
        >
          {mockPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.35 + i * 0.06 }}
              className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
            >
              {/* TODO: Replace with actual <Image> from next/image using Instagram post photos */}
              <div className={`absolute inset-0 bg-gradient-to-br ${post.gradient}`} />

              {/* Instagram-style overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100">
                <div className="flex items-center gap-1.5 text-white text-sm font-sans font-medium">
                  <Heart size={14} className="fill-white" />
                  {post.likes}
                </div>
                <div className="flex items-center gap-1.5 text-white text-sm font-sans font-medium">
                  <MessageCircle size={14} className="fill-white" />
                  {post.comments}
                </div>
              </div>

              {/* Caption tooltip on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-[9px] font-sans line-clamp-1">{post.caption}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Note about real integration */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-center mb-10"
        >
          <p className="text-white/30 text-xs font-sans italic max-w-md mx-auto">
            ✦ These are placeholder tiles. Actual Instagram photos and reels from
            @rajdhanidecor.jbp will be embedded via the Instagram API in the production version.
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://www.instagram.com/rajdhanidecor.jbp/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white font-sans font-semibold text-sm tracking-wider uppercase rounded-full hover:shadow-xl hover:shadow-[#dd2a7b]/30 transition-all duration-300"
          >
            <InstagramIcon size={16} />
            Follow on Instagram
            <ExternalLink size={13} className="opacity-70 group-hover:opacity-100" />
          </a>
          <div className="text-white/30 font-sans text-sm hidden sm:block">·</div>
          <p className="text-white/40 font-sans text-sm">
            DM us for quick inquiries
          </p>
        </motion.div>
      </div>

      {/* Gold border bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent" />
    </section>
  );
}
