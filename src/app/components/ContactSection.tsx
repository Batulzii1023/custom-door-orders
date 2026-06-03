import { Phone, MapPin, MessageCircle, Clock } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" style={{ background: "#1F2428" }} className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div>
            <div
              className="text-primary uppercase mb-3"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.15em" }}
            >
              Холбоо барих
            </div>
            <h2
              className="text-foreground uppercase leading-none mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 2.8rem)", letterSpacing: "0.02em" }}
            >
              ЗАХИАЛГАА ӨГӨХӨД БЭЛЭН ҮҮ?
            </h2>
            <p
              className="text-muted-foreground mb-10 leading-relaxed"
              style={{ fontFamily: "'Noto Sans', sans-serif", fontSize: "0.95rem" }}
            >
              Хүссэн хэмжээ, загвараараа захиалгаа өгөөрэй. Бид таны захиалгыг хүлээн авч,
              чанартай хаалгыг богино хугацаанд хүргэх болно.
            </p>

            <div className="space-y-6" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
              <ContactItem
                icon={Phone}
                label="Утас"
                value="9500-6668"
                sub="9900-0711"
                href="tel:95006668"
              />
              <ContactItem
                icon={MapPin}
                label="Хаяг байршил"
                value="СХД 30-р хороо"
                sub="Чулуут 7-ын 25 тоот"
              />
              <ContactItem
                icon={Clock}
                label="Ажлын цаг"
                value="Даваа – Бямба"
                sub="09:00 – 18:00"
              />
              <ContactItem
                icon={MessageCircle}
                label="Холбоо барих"
                value="Утсаар холбогдох"
                sub="Захиалга өгөх"
                href="tel:95006668"
              />
            </div>

            {/* Call to action phones */}
            <div className="flex gap-4 mt-10">
              <a
                href="tel:95006668"
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-sm hover:opacity-90 transition-opacity"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.06em" }}
              >
                <Phone size={16} />
                9500-6668
              </a>
              <a
                href="tel:99000711"
                className="flex-1 flex items-center justify-center gap-2 border border-primary/40 text-primary py-4 rounded-sm hover:bg-primary/10 transition-colors"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.06em" }}
              >
                <Phone size={16} />
                9900-0711
              </a>
            </div>
          </div>

          {/* Right: Order form */}
          <div className="bg-background border border-white/8 rounded-sm p-8">
            <h3
              className="text-foreground mb-6 uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "1.3rem", letterSpacing: "0.04em" }}
            >
              Захиалгын маягт
            </h3>
            <form
              className="space-y-4"
              style={{ fontFamily: "'Noto Sans', sans-serif" }}
              onSubmit={(e) => {
                e.preventDefault();
                alert("Захиалга амжилттай илгээгдлээ! Бид тантай удахгүй холбогдоно.");
              }}
            >
              <div>
                <label className="block text-muted-foreground mb-1.5" style={{ fontSize: "0.82rem" }}>
                  Нэр
                </label>
                <input
                  type="text"
                  placeholder="Таны нэр"
                  required
                  className="w-full bg-secondary border border-white/10 rounded-sm px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                  style={{ fontSize: "0.9rem" }}
                />
              </div>
              <div>
                <label className="block text-muted-foreground mb-1.5" style={{ fontSize: "0.82rem" }}>
                  Утасны дугаар
                </label>
                <input
                  type="tel"
                  placeholder="9XXX-XXXX"
                  required
                  className="w-full bg-secondary border border-white/10 rounded-sm px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                  style={{ fontSize: "0.9rem" }}
                />
              </div>
              <div>
                <label className="block text-muted-foreground mb-1.5" style={{ fontSize: "0.82rem" }}>
                  Хаалганы төрөл
                </label>
                <select
                  className="w-full bg-secondary border border-white/10 rounded-sm px-4 py-3 text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                  style={{ fontSize: "0.9rem" }}
                >
                  <option value="">Төрлийг сонгоно уу</option>
                  <option>Хар тугалгатай хаалга (рентген хамгаалалт)</option>
                  <option>Нерж ган хаалга</option>
                  <option>Техникийн хаалга (T1)</option>
                  <option>Автомат гулсдаг хаалга</option>
                  <option>Тусгай захиалгын хаалга</option>
                </select>
              </div>
              <div>
                <label className="block text-muted-foreground mb-1.5" style={{ fontSize: "0.82rem" }}>
                  Нэмэлт мэдээлэл
                </label>
                <textarea
                  rows={4}
                  placeholder="Хэмжээ, өнгө, тоо ширхэг болон бусад мэдээллийг бичнэ үү..."
                  className="w-full bg-secondary border border-white/10 rounded-sm px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
                  style={{ fontSize: "0.9rem" }}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-4 rounded-sm hover:opacity-90 transition-opacity"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.08em" }}
              >
                ЗАХИАЛГА ИЛГЭЭХ
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  sub,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon size={18} className="text-primary" />
      </div>
      <div>
        <div className="text-muted-foreground" style={{ fontSize: "0.75rem", letterSpacing: "0.06em" }}>
          {label}
        </div>
        <div className="text-foreground mt-0.5" style={{ fontSize: "0.95rem" }}>
          {value}
        </div>
        {sub && (
          <div className="text-muted-foreground" style={{ fontSize: "0.85rem" }}>
            {sub}
          </div>
        )}
      </div>
    </div>
  );

  return href ? (
    <a href={href} className="block hover:opacity-80 transition-opacity">
      {inner}
    </a>
  ) : (
    <div>{inner}</div>
  );
}
