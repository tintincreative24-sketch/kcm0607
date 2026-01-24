import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { Car, Phone, Mail, MapPin, Instagram, Youtube, Facebook } from "lucide-react";

export const Footer = forwardRef<HTMLElement>((_, ref) => {
  return (
    <footer ref={ref} className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                <Car className="w-6 h-6 text-navy" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold text-gradient-gold">
                  화성CAR끄니까!!
                </span>
                <span className="text-[10px] text-muted-foreground">
                  PREMIUM CAR DEALER
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              투명한 딜, 빠른 출고, 최적의 프로모션으로<br />
              당신의 드림카를 현실로 만듭니다.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-foreground">
              바로가기
            </h3>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                HOME
              </Link>
              <Link to="/cars" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                상품 전체
              </Link>
              <Link to="/cart" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                장바구니
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                고객 문의
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-foreground">
              연락처
            </h3>
            <div className="flex flex-col gap-3">
              <a href="tel:031-123-4567" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                031-123-4567
              </a>
              <a href="mailto:contact@hwaseongcar.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                contact@hwaseongcar.com
              </a>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>경기도 화성시 동탄대로 123<br />프리미엄 자동차 타워 5층</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-foreground">
              SNS
            </h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <p className="text-xs text-muted-foreground">
              영업시간: 평일 09:00 - 19:00<br />
              토요일 10:00 - 17:00 (일/공휴일 휴무)
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">
              © 2024 화성CAR끄니까!! All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                개인정보처리방침
              </a>
              <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                이용약관
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";
