import { Shield, Settings, Palette, Ruler, Clock, Award } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Найдвартай хамгаалалт",
    desc: "Рентген цацраг, долгионоос хамгаалах, галд тэсвэртэй, хулгайгаас хамгаалах боломжтой хаалганууд.",
  },
  {
    icon: Ruler,
    title: "Захиалгын хэмжээ",
    desc: "Таны орцны хэмжээ, загварт тохируулан яг таарсан хэмжээгээр үйлдвэрлэнэ.",
  },
  {
    icon: Palette,
    title: "Олон өнгийн сонголт",
    desc: "RAL өнгөний бүх кодоор будах боломжтой — цагаан, хар, улаан, шар, ногоон болон бусад.",
  },
  {
    icon: Settings,
    title: "Механик ажиллагаа",
    desc: "Найдвартай механик зам, хаалтын систем. Автомат болон тохой мэдрэгчтэй загварууд.",
  },
  {
    icon: Clock,
    title: "Хурдан хүргэлт",
    desc: "Захиалгаа тавьсан өдрөөс хойш богино хугацаанд үйлдвэрлэж, хүргэж өгнө.",
  },
  {
    icon: Award,
    title: "Стандартын шаардлага",
    desc: "Монгол улсад мөрдөгдөж байгаа стандарт болон эмнэлгийн шаардлагад нийцсэн.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24" style={{ background: "#1F2428" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <div
              className="text-primary uppercase mb-3"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.15em" }}
            >
              Яагаад биднийг сонгох вэ
            </div>
            <h2
              className="text-foreground uppercase leading-none"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "0.02em" }}
            >
              ХААЛГАНЫ ЧАНАРТ ИТГЭНЭ ГЭДЭГт ИТГЭНЭ
            </h2>
          </div>
          <p
            className="text-muted-foreground leading-relaxed"
            style={{ fontFamily: "'Noto Sans', sans-serif", fontSize: "0.95rem" }}
          >
            Хаалгыг бол урлана урлахдаа сэтгэлээ шингээж урлана даа. Бидэнд итгэж
            хаалга захиалдаг та бүхэндээ баярлалаа — бид таны итгэлийг хүндэтгэн
            хамгийн чанартай бүтээгдэхүүнийг хүргэхийг зорьдог.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="p-6 bg-background border border-white/8 rounded-sm hover:border-primary/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon size={20} className="text-primary" />
                </div>
                <h3
                  className="text-foreground mb-2"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "1.1rem" }}
                >
                  {f.title}
                </h3>
                <p
                  className="text-muted-foreground leading-relaxed"
                  style={{ fontFamily: "'Noto Sans', sans-serif", fontSize: "0.85rem" }}
                >
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
