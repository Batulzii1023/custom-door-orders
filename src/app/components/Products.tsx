import { ImageWithFallback } from "./figma/ImageWithFallback";
import medicalDoor from "@/imports/image.png";
import whiteDoor from "@/imports/image-1.png";
import techDoor from "@/imports/image-2.png";
import autoSlide from "@/imports/683639496_122174033672743681_4551241873245190941_n__1_.jpg";

const products = [
  {
    img: medicalDoor,
    alt: "Рентген хамгаалалттай хаалга",
    badge: "ЭМНЭЛГИЙН",
    title: "Хар тугалгатай хаалга",
    desc: "Эмнэлгийн рентген цацрагийн болон долгионы хамгаалалттай хаалга. Монгол улсад мөрдөгдөж байгаа стандартын шаардлагад нийцүүлэн үйлдвэрлэнэ.",
    tags: ["Рентген хамгаалалт", "Гоёмсог загвар", "Захиалгаар"],
    accent: "#4A8FBF",
  },
  {
    img: whiteDoor,
    alt: "Нерж хаалга",
    badge: "НЕРЖ",
    title: "Нерж ган хаалга",
    desc: "Гадна талд даацын нугас, дотроо чулуун хөвөн базальтан дүүргэлттэй. Олон өнгөний сонголттой — захиалгаар хийнэ.",
    tags: ["Дулаан тусгаарлалт", "Олон өнгийн", "Захиалгаар"],
    accent: "#A0B4C0",
  },
  {
    img: techDoor,
    alt: "Техникийн хаалга T1",
    badge: "ТЕХНИКИЙН",
    title: "T1 Техникийн хаалга",
    desc: "Үндэсний төмөр хаалга үйлдвэрлэл. Галын аюулгүйн шаардлагыг хангасан, хүчтэй, найдвартай техникийн хаалга.",
    tags: ["Галд тэсвэртэй", "Хүчирхэг бүтэц", "Захиалгаар"],
    accent: "#C04040",
  },
  {
    img: autoSlide,
    alt: "Автомат гулсдаг хаалга",
    badge: "АВТОМАТ",
    title: "Автомат гулсдаг хаалга",
    desc: "Мэс заслын өрөөний автоматаар нээгдэж хаагддаг хаалга. Тохой мэдрэгчтэй. Эмнэлгийн орчинд зориулсан тусгай загвар.",
    tags: ["Тохой мэдрэгч", "Автомат систем", "Захиалгаар"],
    accent: "#8AA87A",
  },
];

export function Products() {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-16">
          <div
            className="text-primary uppercase mb-3"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.15em" }}
          >
            Бидний бүтээгдэхүүн
          </div>
          <h2
            className="text-foreground uppercase leading-none max-w-xl"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "0.02em" }}
          >
            БҮХ ТӨРЛИЙН ХААЛГЫГ ЗАХИАЛГААР ХИЙНЭ
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <div
              key={i}
              className="group bg-card border border-white/8 rounded-sm overflow-hidden hover:border-white/20 transition-all duration-300"
              style={{ fontFamily: "'Noto Sans', sans-serif" }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-secondary">
                <ImageWithFallback
                  src={p.img}
                  alt={p.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-sm text-white"
                  style={{
                    background: p.accent,
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.72rem",
                    letterSpacing: "0.1em",
                  }}
                >
                  {p.badge}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3
                  className="text-foreground mb-2 leading-snug"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "1.15rem" }}
                >
                  {p.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed" style={{ fontSize: "0.83rem" }}>
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 bg-secondary rounded-sm text-muted-foreground"
                      style={{ fontSize: "0.72rem" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
