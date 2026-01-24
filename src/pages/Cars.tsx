import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cars, formatPriceShort } from "@/data/cars";

const Cars = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="text-center mb-12 animate-slide-up">
            <span className="text-sm font-medium text-primary tracking-widest uppercase">
              All Vehicles
            </span>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              전체 <span className="text-gradient-gold">차량</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              '화성CAR끄니까'의 모든 프리미엄 차량을 둘러보세요.
              엄선된 차량만을 최고의 조건으로 제공합니다.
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
                  {car.isAvailable && (
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
                      즉시 출고
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <CardContent className="p-6 space-y-4">
                  <span className="text-xs font-medium text-primary tracking-widest uppercase">
                    {car.manufacturer}
                  </span>

                  <h3 className="font-display text-xl font-bold">{car.modelName}</h3>

                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {car.promotionTagline}
                  </p>

                  {/* Specs Preview */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-lg bg-muted">
                      <span className="text-muted-foreground">출력</span>
                      <div className="font-medium mt-0.5">{car.specs.power}</div>
                    </div>
                    <div className="p-2 rounded-lg bg-muted">
                      <span className="text-muted-foreground">0-100</span>
                      <div className="font-medium mt-0.5">{car.specs.acceleration}</div>
                    </div>
                  </div>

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
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cars;
