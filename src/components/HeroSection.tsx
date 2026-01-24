import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cars } from "@/data/cars";

export function HeroSection() {
  const featuredCar = cars[0]; // BMW M4

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">단독 확보 물량 즉시 출고</span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              당신의<br />
              <span className="text-gradient-gold">드라이빙 꿈</span>을<br />
              현실로
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              '화성CAR끄니까'에서 프리미엄 자동차를 가장 합리적인 조건으로 만나보세요. 
              투명한 딜과 빠른 출고로 VIP급 서비스를 경험하세요.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/cars">
                <Button variant="hero" size="xl" className="w-full sm:w-auto">
                  차량 둘러보기
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="xl" className="w-full sm:w-auto">
                  상담 문의하기
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-border/50">
              <div>
                <div className="text-3xl font-display font-bold text-gradient-gold">500+</div>
                <div className="text-sm text-muted-foreground">누적 판매</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-gradient-gold">98%</div>
                <div className="text-sm text-muted-foreground">고객 만족도</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-gradient-gold">7일</div>
                <div className="text-sm text-muted-foreground">평균 출고</div>
              </div>
            </div>
          </div>

          {/* Featured Car Image */}
          <div className="relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-3xl blur-2xl transform scale-110" />
              
              {/* Car Image */}
              <div className="relative rounded-2xl overflow-hidden border border-border/30">
                <img
                  src={featuredCar.imageUrl}
                  alt={featuredCar.modelName}
                  className="w-full h-auto object-cover"
                />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-background/80 backdrop-blur-md border border-border/50">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-primary font-medium">{featuredCar.manufacturer}</div>
                      <div className="font-display text-xl font-bold">{featuredCar.modelName}</div>
                    </div>
                    <Link to={`/car/${featuredCar.id}`}>
                      <Button variant="gold" size="sm">
                        자세히 보기
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
