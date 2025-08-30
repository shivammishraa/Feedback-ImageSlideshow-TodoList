import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const images = [
  "https://picsum.photos/200/300",
  "https://picsum.photos/200",
  "https://picsum.photos/id/1/200/300",
];

export default function ImageSlideshow() {
  const [index, setIndex] = useState(0);

  const nextImage = () => {
    if (index < images.length - 1) setIndex(index + 1);
  };

  const prevImage = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-xl mx-auto space-y-6">
        <Card className="p-6 space-y-4 shadow-md">
          <h2 className="text-2xl font-semibold text-center">Image Slideshow</h2>
          <div className="flex justify-center">
            <img
              src={images[index]}
              alt={`Slide ${index + 1}`}
              className="rounded-md shadow-sm transition-all duration-300"
            />
          </div>
          <div className="flex justify-between">
            <Button onClick={prevImage} disabled={index === 0}>
              Previous
            </Button>
            <Button onClick={nextImage} disabled={index === images.length - 1}>
              Next
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
