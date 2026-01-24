import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cars, formatPriceShort } from "@/data/cars";

export function ProductGrid() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <span className="text-sm font-medium text-primary tracking-widest uppercase">
            Premium Selection
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            The 5 <span className="text-gradient-gold">Deals</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            '화성CAR끄니까'가 엄선한 프리미엄 차량 5종을 만나보세요.
            단독 확보 물량으로 기다림 없이 즉시 출고 가능합니다.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car, index) => (
            <Card
              key={car.id}
              variant="product"
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={car.imageUrl}
                  alt={car.modelName}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Availability Badge */}
                {car.isAvailable && (
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
                    즉시 출고
                  </div>
                )}
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <CardContent className="p-6 space-y-4">
                {/* Manufacturer */}
                <span className="text-xs font-medium text-primary tracking-widest uppercase">
                  {car.manufacturer}
                </span>

                {/* Model Name */}
                <h3 className="font-display text-xl font-bold">{car.modelName}</h3>

                {/* Tagline */}
                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                  {car.promotionTagline}
                </p>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <div>
                    <div className="text-xs text-muted-foreground">시작가</div>
                    <div className="text-lg font-bold text-gradient-gold">
                      {formatPriceShort(car.price)}
                    </div>
                  </div>
                  <Link to={`/car/${car.id}`}>
                    <Button variant="gold" size="sm">
                      상세보기
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Link to="/cars">
            <Button variant="outline" size="lg">
              전체 차량 보기
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
