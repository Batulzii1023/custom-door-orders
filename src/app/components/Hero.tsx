import { Phone, ChevronDown } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import heroDoor from "@/imports/672370714_122172650648743681_3719594977161488217_n.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={heroDoor}
          alt="Хишигт Монгол хаалга"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(20,23,25,0.97) 0%, rgba(20,23,25,0.85) 45%, rgba(20,23,25,0.4) 100%)" }} />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-32 pt-40">
        <div className="max-w-2xl">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 border border-primary/40 bg-primary/10 px-4 py-1.5 rounded-full mb-8"
            style={{ fontFamily: "'Noto Sans', sans-serif", fontSize: "0.8rem", letterSpacing: "0.08em" }}
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary">Монголын нэг дугаар хаалганы үйлдвэр</span>
          </div>

          {/* Headline */}
          <h1
            className="text-foreground mb-6 leading-none uppercase"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              letterSpacing: "0.01em",
            }}
          >
            ЧАНАРТАЙ ХААЛГА —{" "}
            <span className="text-primary">НАЙДВАРТАЙ ХАМГААЛАЛТ</span>
          </h1>

          {/* Sub */}
          <p
            className="text-muted-foreground mb-10 max-w-lg leading-relaxed"
            style={{ fontFamily: "'Noto Sans', sans-serif", fontSize: "1.05rem" }}
          >
            Механик, нерж, хар тугалгатай болон эмнэлгийн автомат хаалгануудыг
            сэтгэлээ шингээж, захиалгаар үйлдвэрлэнэ. Хүссэн хэмжээ, загвараар.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-sm transition-all hover:opacity-90 active:scale-95"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "1.05rem", letterSpacing: "0.06em" }}
            >
              ЗАХИАЛГА ӨГӨХ
            </a>
            <a
              href="tel:95006668"
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-foreground px-8 py-3.5 rounded-sm hover:border-primary/60 hover:text-primary transition-all"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "1.05rem", letterSpacing: "0.06em" }}
            >
              <Phone size={16} />
              9500-6668
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-10 mt-14 pt-10 border-t border-white/10">
            {[
              { val: "10+", label: "Жилийн туршлага" },
              { val: "500+", label: "Хаалга нийлүүлсэн" },
              { val: "100%", label: "Захиалгаар үйлдвэрлэл" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="text-primary leading-none"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "2rem" }}
                >
                  {s.val}
                </div>
                <div
                  className="text-muted-foreground mt-1"
                  style={{ fontFamily: "'Noto Sans', sans-serif", fontSize: "0.78rem" }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#products"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground flex flex-col items-center gap-1 animate-bounce"
      >
        <ChevronDown size={20} />
      </a>
    </section>
  );
}
