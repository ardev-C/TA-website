"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface MediaItemType {
  id: number;
  type: string;
  title: string;
  desc: string;
  url: string;
  span: string;
}

const MediaItem = ({ item }: { item: MediaItemType }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    });

    if (videoRef.current) observer.observe(videoRef.current);

    return () => {
      if (videoRef.current) observer.unobserve(videoRef.current);
    };
  }, []);

  useEffect(() => {
    if (item.type === "video" && videoRef.current) {
      if (isInView) videoRef.current.play();
      else videoRef.current.pause();
    }
  }, [isInView]);

  if (item.type === "video") {
    return (
      <video
        ref={videoRef}
        src={item.url}
        className="w-full h-full object-cover"
        muted
        loop
        playsInline
      />
    );
  }

  return (
    <img
      src={item.url}
      alt={item.title}
      className="w-full h-full object-cover"
    />
  );
};

const InteractiveBentoGallery = ({
  mediaItems,
}: {
  mediaItems: MediaItemType[];
}) => {
  const [selected, setSelected] = useState<MediaItemType | null>(null);

  return (
    <div className="w-full px-6 md:px-12 pb-16">

      {/* GRID */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 auto-rows-[80px]">
        {mediaItems.map((item) => (
          <div
            key={item.id}
            className={`relative overflow-hidden rounded-xl cursor-pointer ${item.span}`}
            onClick={() => setSelected(item)}
          >
            <MediaItem item={item} />

            {/* HOVER OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 hover:opacity-100 transition" />

            {/* TEXT */}
            <div className="absolute bottom-2 left-2 right-2 opacity-0 hover:opacity-100 transition">
              <h3 className="text-white text-xs font-semibold">
                {item.title}
              </h3>
              <p className="text-white/60 text-[10px]">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative w-[90%] max-w-5xl">
              <MediaItem item={selected} />

              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 bg-white/20 p-2 rounded-full"
              >
                <X />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InteractiveBentoGallery;