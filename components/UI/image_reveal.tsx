"use client";

import React, { useState, useEffect } from "react";
import {
  FaCampground,
  FaFire,
  FaTint,
  FaHotTub,
  FaHiking,
} from "react-icons/fa";

type Option = {
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
};

const InteractiveSelector = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [animatedOptions, setAnimatedOptions] = useState<number[]>([]);

  const options: Option[] = [
    {
      title: "Luxury Tent",
      description: "Cozy glamping under the stars",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      icon: <FaCampground size={24} className="text-white" />,
    },
    {
      title: "Campfire Feast",
      description: "Gourmet s'mores & stories",
      image:
        "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80",
      icon: <FaFire size={24} className="text-white" />,
    },
    {
      title: "Lakeside Retreat",
      description: "Private dock & canoe rides",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      icon: <FaTint size={24} className="text-white" />,
    },
    {
      title: "Mountain Spa",
      description: "Outdoor sauna & hot tub",
      image:
        "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80",
      icon: <FaHotTub size={24} className="text-white" />,
    },
    {
      title: "Guided Adventure",
      description: "Expert-led nature tours",
      image:
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80",
      icon: <FaHiking size={24} className="text-white" />,
    },
  ];

  const handleOptionClick = (index: number) => {
    if (index !== activeIndex) setActiveIndex(index);
  };

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    options.forEach((_, i) => {
      const timer = setTimeout(() => {
        setAnimatedOptions((prev) => [...prev, i]);
      }, 180 * i);
      timers.push(timer);
    });

    return () => timers.forEach((t) => clearTimeout(t));
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-[#222] text-white">
      {/* Header */}
      <div className="w-full max-w-2xl px-6 mt-8 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
          Escape in Style
        </h1>
        <p className="text-lg text-gray-300">
          Discover luxurious camping experiences.
        </p>
      </div>

      <div className="h-10" />

      {/* Options */}
      <div className="flex w-full max-w-[900px] h-[400px] overflow-hidden">
        {options.map((option, index) => (
          <div
            key={index}
            onClick={() => handleOptionClick(index)}
            className="relative flex flex-col justify-end cursor-pointer transition-all duration-700"
            style={{
              backgroundImage: `url(${option.image})`,
              backgroundPosition: "center",
              backgroundSize:
                activeIndex === index ? "cover" : "120%",
              flex: activeIndex === index ? "7" : "1",
              opacity: animatedOptions.includes(index) ? 1 : 0,
            }}
          >
            {/* Overlay */}
            <div className="absolute bottom-0 w-full p-4 bg-black/40 backdrop-blur-md">
              <div className="flex items-center gap-3">
                {option.icon}
                <div>
                  {activeIndex === index && (
                    <>
                      <div className="font-bold text-lg">
                        {option.title}
                      </div>
                      <div className="text-sm text-gray-300">
                        {option.description}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InteractiveSelector;