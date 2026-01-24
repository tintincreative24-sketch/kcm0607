import { forwardRef } from "react";
import { Shield, Truck, Award, Clock } from "lucide-react";

const trustItems = [
  {
    icon: Shield,
    title: "투명한 딜",
    description: "숨겨진 비용 없이 모든 조건을 투명하게 공개합니다. 정직한 딜이 최고의 딜입니다.",
  },
  {
    icon: Truck,
    title: "빠른 출고",
    description: "단독 확보 물량으로 평균 7일 이내 출고. 기다림 없는 프리미엄 서비스를 경험하세요.",
  },
  {
    icon: Award,
    title: "최적 프로모션",
    description: "금융 조건, 프로모션, 옵션까지 고객 상황에 맞춘 최적의 딜을 제안합니다.",
  },
  {
    icon: Clock,
    title: "24시간 상담",
    description: "언제든 편하게 문의하세요. 전문 상담사가 신속하게 답변드립니다.",
  },
];

export const TrustSection = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section ref={ref} className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <span className="text-sm font-medium text-primary tracking-widest uppercase">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            왜 <span className="text-gradient-gold">화성CAR끄니까</span>인가?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            프리미엄 자동차 구매, 이제 복잡하게 하지 마세요.
            '화성CAR끄니까'가 가장 간단하고 합리적인 방법을 제시합니다.
          </p>
        </div>

        {/* Trust Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item, index) => (
            <div
              key={item.title}
              className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-bold mb-3">{item.title}</h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

TrustSection.displayName = "TrustSection";
