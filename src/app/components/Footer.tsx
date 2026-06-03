import { Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0E1012] border-t border-white/8 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div
              className="text-primary mb-2 uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "1.1rem", letterSpacing: "0.05em" }}
            >
              Хишигт Монгол
            </div>
            <div
              className="text-muted-foreground"
              style={{ fontFamily: "'Noto Sans', sans-serif", fontSize: "0.82rem", lineHeight: 1.7 }}
            >
              Хаалгыг бол урлана урлахдаа
              <br />
              сэтгэлээ шингээж урлана даа.
            </div>
          </div>

          {/* Links */}
          <div style={{ fontFamily: "'Noto Sans', sans-serif" }}>
            <div className="text-foreground mb-3" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.1em" }}>
              БҮТЭЭГДЭХҮҮН
            </div>
            <ul className="space-y-2 text-muted-foreground" style={{ fontSize: "0.83rem" }}>
              <li><a href="#products" className="hover:text-primary transition-colors">Хар тугалгатай хаалга</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Нерж ган хаалга</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Техникийн хаалга</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Автомат хаалга</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div style={{ fontFamily: "'Noto Sans', sans-serif" }}>
            <div className="text-foreground mb-3" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.1em" }}>
              ХОЛБОО БАРИХ
            </div>
            <div className="space-y-2 text-muted-foreground" style={{ fontSize: "0.83rem" }}>
              <a href="tel:95006668" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone size={13} />
                9500-6668
              </a>
              <a href="tel:99000711" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone size={13} />
                9900-0711
              </a>
              <div className="flex items-start gap-2 mt-3">
                <MapPin size={13} className="mt-0.5 flex-shrink-0" />
                <span>СХД 30-р хороо, Чулуут 7-ын 25 тоот</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-muted-foreground" style={{ fontFamily: "'Noto Sans', sans-serif", fontSize: "0.75rem" }}>
            © 2024 Хишигт Монгол ХХК. Бүх эрх хуулиар хамгаалагдсан.
          </p>
          <p className="text-muted-foreground" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.75rem", letterSpacing: "0.06em" }}>
            МОНГОЛ ҮНДЭСНИЙ ХААЛГАНЫ ҮЙЛДВЭР
          </p>
        </div>
      </div>
    </footer>
  );
}
