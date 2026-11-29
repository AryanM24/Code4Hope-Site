"use client";

import React, { useState } from "react";
import Image from "next/image";

const images = [
  "/story1.JPG",
  "/story2.JPG",
  "/story3.JPG",
  "/story4.JPG",
  "/story5.JPG",
];

// A stacked photo deck: the current photo in front, its neighbours peeking
// out behind it. Only transform and opacity animate.
const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % images.length);

  const getImageStyle = (index: number): React.CSSProperties => {
    const diff = index - currentIndex;
    const last = images.length - 1;

    let translateX = 0;
    let scale = 1;
    let opacity = 1;
    let zIndex = 10;

    if (diff === 1 || diff === -last) {
      translateX = 22; // percent of the card width
      scale = 0.82;
      opacity = 0.45;
      zIndex = 5;
    } else if (diff === -1 || diff === last) {
      translateX = -22;
      scale = 0.82;
      opacity = 0.45;
      zIndex = 5;
    } else if (diff !== 0) {
      scale = 0.7;
      opacity = 0;
      zIndex = 1;
    }

    return {
      transform: `translateX(${translateX}%) scale(${scale})`,
      opacity,
      zIndex,
      transitionProperty: "transform, opacity",
      transitionDuration: "500ms",
      transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
    };
  };

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={goToNext}
        aria-label={`Show next photo (photo ${currentIndex + 1} of ${images.length})`}
        className="relative mx-auto aspect-square w-full max-w-sm rounded-2xl"
      >
        {images.map((image, index) => (
          <div
            key={image}
            className="absolute inset-0"
            style={getImageStyle(index)}
            aria-hidden={index !== currentIndex}
          >
            <Image
              src={image}
              alt={index === currentIndex ? `Code4Hope event photo ${index + 1} of ${images.length}` : ""}
              fill
              sizes="(min-width: 1024px) 384px, 50vw"
              priority={index === 0}
              className="rounded-2xl object-cover shadow-card outline outline-1 -outline-offset-1 outline-black/10"
              draggable={false}
            />
          </div>
        ))}
      </button>

      <div className="mt-6 flex items-center gap-1" role="group" aria-label="Choose a photo">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setCurrentIndex(index)}
            aria-label={`Show photo ${index + 1}`}
            aria-current={index === currentIndex}
            className="grid h-6 w-6 place-items-center rounded-full"
          >
            <span
              className={`block h-2 w-2 rounded-full transition-colors duration-150 ${
                index === currentIndex ? "bg-ink" : "bg-hairline hover:bg-stone"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
