import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Phone, Check, Gauge, Zap, Fuel, Clock } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cars, formatPrice, formatPriceShort } from "@/data/cars";
import { useCartStore } from "@/store/cartStore";
import { useToast } from "@/hooks/use-toast";
import { CarOptionDialog, CarOptions } from "@/components/CarOptionDialog";

const CarDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const addToCart = useCartStore((state) => state.addToCart);
  const cartItems = useCartStore((state) => state.items);
  const [isOptionDialogOpen, setIsOptionDialogOpen] = useState(false);

  const car = cars.find((c) => c.id === id);

  if (!car) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-4xl font-bold mb-4">차량을 찾을 수 없습니다</h1>
            <p className="text-muted-foreground mb-8">요청하신 차량 정보가 존재하지 않습니다.</p>
            <Link to="/cars">
              <Button variant="gold">차량 목록으로 돌아가기</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const isInCart = cartItems.some((item) => item.car.id === car.id);

  const handleAddToCartClick = () => {
    setIsOptionDialogOpen(true);
  };

  const handleOptionConfirm = (options: CarOptions) => {
    addToCart(car, options);
    toast({
      title: "장바구니에 추가되었습니다",
      description: `${car.modelName}이(가) 선택한 옵션과 함께 장바구니에 추가되었습니다.`,
    });
  };

  const specItems = [
    { icon: Gauge, label: "엔진", value: car.specs.engine },
    { icon: Zap, label: "출력", value: car.specs.power },
    { icon: Clock, label: "0-100km/h", value: car.specs.acceleration },
    { icon: Fuel, label: "연비", value: car.specs.fuelEconomy },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            뒤로 가기
          </button>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="space-y-4 animate-fade-in">
              <div className="relative rounded-2xl overflow-hidden border border-border/30">
                <img
                  src={car.imageUrl}
                  alt={car.modelName}
                  className="w-full h-auto object-cover"
                />
                {car.isAvailable && (
                  <div className="absolute top-4 left-4 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                    즉시 출고 가능
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8 animate-slide-up">
              {/* Header */}
              <div>
                <span className="text-sm font-medium text-primary tracking-widest uppercase">
                  {car.manufacturer}
                </span>
                <h1 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-4">
                  {car.modelName}
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {car.promotionTagline}
                </p>
              </div>

              {/* Price */}
              <div className="p-6 rounded-xl bg-secondary border border-border/50">
                <div className="text-sm text-muted-foreground mb-1">프로모션 적용가</div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-3xl font-bold text-gradient-gold">
                    {formatPriceShort(car.price)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    ({formatPrice(car.price)})
                  </span>
                </div>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-4">
                {specItems.map((spec) => (
                  <div
                    key={spec.label}
                    className="p-4 rounded-xl bg-card border border-border/30"
                  >
                    <div className="flex items-center gap-2 text-primary mb-2">
                      <spec.icon className="w-4 h-4" />
                      <span className="text-xs font-medium">{spec.label}</span>
                    </div>
                    <div className="font-medium">{spec.value}</div>
                  </div>
                ))}
              </div>

              {/* Features */}
              <div>
                <h3 className="font-display text-lg font-bold mb-4">주요 옵션</h3>
                <div className="flex flex-wrap gap-2">
                  {car.features.map((feature) => (
                    <span
                      key={feature}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm"
                    >
                      <Check className="w-3 h-3" />
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="hero"
                  size="xl"
                  className="flex-1"
                  onClick={handleAddToCartClick}
                  disabled={isInCart}
                >
                  <ShoppingCart className="w-5 h-5" />
                  {isInCart ? "장바구니에 담김" : "장바구니 담기"}
                </Button>
                <Link to="/contact" className="flex-1">
                  <Button variant="outline" size="xl" className="w-full">
                    <Phone className="w-5 h-5" />
                    출고 상담 요청
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Option Dialog */}
          <CarOptionDialog
            car={car}
            open={isOptionDialogOpen}
            onOpenChange={setIsOptionDialogOpen}
            onConfirm={handleOptionConfirm}
          />

          {/* Description */}
          <Card variant="premium" className="mt-16">
            <CardContent className="p-8">
              <h2 className="font-display text-2xl font-bold mb-6">상세 설명</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {car.description}
              </p>
              <div className="mt-8 p-6 rounded-xl bg-primary/5 border border-primary/20">
                <h3 className="font-display text-lg font-bold text-primary mb-2">
                  '화성CAR끄니까' 특별 혜택
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    단독 확보 물량으로 빠른 출고 보장
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    최저 금리 금융 프로그램 연계
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    1년 무상 AS 및 정기 점검 서비스
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    첫 등록 서류 대행 무료
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CarDetail;
