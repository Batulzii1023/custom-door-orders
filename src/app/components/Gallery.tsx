import { useState } from "react";
import { X } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import img1 from "@/imports/672370714_122172650648743681_3719594977161488217_n.jpg";
import img2 from "@/imports/673893177_122172650636743681_2903102654407877014_n.jpg";
import img3 from "@/imports/683639496_122174033672743681_4551241873245190941_n__1_.jpg";
import img4 from "@/imports/687548277_122174033690743681_1663333130473371388_n.jpg";
import img5 from "@/imports/696440499_122175162674743681_7132205369659966872_n.jpg";
import img6 from "@/imports/697210242_122175162734743681_9096942112955916124_n.jpg";
import img7 from "@/imports/703111767_122175855752743681_9015234570828705227_n.jpg";

const photos = [
  { src: img1, alt: "Нерж цагаан хаалга — ганц хаалтат", span: "col-span-1 row-span-2" },
  { src: img2, alt: "Нерж цагаан хаалга — давхар хаалтат", span: "col-span-1" },
  { src: img3, alt: "Автомат гулсдаг хаалга эмнэлэгт", span: "col-span-1" },
  { src: img4, alt: "Автомат гулсдаг хаалга — дотоод харагдац", span: "col-span-2" },
  { src: img5, alt: "Шар өнгийн техникийн хаалга", span: "col-span-1" },
  { src: img6, alt: "Ногоон өнгийн техникийн хаалга", span: "col-span-1" },
  { src: img7, alt: "Шар хаалганы эгнээ", span: "col-span-1" },
];

export function Gallery() {
  const [lightbox, setLightbox] = useState<null | { src: string; alt: string }>(null);

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12">
          <div
            className="text-primary uppercase mb-3"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.15em" }}
          >
            Манай ажлууд
          </div>
          <h2
            className="text-foreground uppercase"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "0.02em" }}
          >
            ХИЙСЭН АЖЛЫН ГАЛЕРЕЙ
          </h2>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[200px]">
          {photos.map((p, i) => (
            <div
              key={i}
              className={`overflow-hidden rounded-sm bg-secondary cursor-pointer group relative ${p.span}`}
              onClick={() => setLightbox({ src: p.src as string, alt: p.alt })}
            >
              <ImageWithFallback
                src={p.src}
                alt={p.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <span
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity border border-white/60 px-3 py-1 rounded-sm"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.08em" }}
                >
                  ТОМРУУЛАХ
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X size={28} />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-w-full max-h-[90vh] object-contain rounded-sm"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
