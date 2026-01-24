import { Link } from "react-router-dom";
import { Trash2, ShoppingCart, ArrowRight, ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCartStore } from "@/store/cartStore";
import { formatPrice, formatPriceShort } from "@/data/cars";

const Cart = () => {
  const { items, removeFromCart, clearCart, getTotalPrice } = useCartStore();
  const totalPrice = getTotalPrice();
  const estimatedDiscount = Math.round(totalPrice * 0.03); // 3% 예상 할인

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center py-16">
              <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-muted flex items-center justify-center">
                <ShoppingCart className="w-12 h-12 text-muted-foreground" />
              </div>
              <h1 className="font-display text-3xl font-bold mb-4">
                장바구니가 비어있습니다
              </h1>
              <p className="text-muted-foreground mb-8">
                마음에 드는 차량을 장바구니에 담아보세요.
              </p>
              <Link to="/cars">
                <Button variant="hero" size="lg">
                  차량 둘러보기
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="mb-8">
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              쇼핑 계속하기
            </Link>
            <h1 className="font-display text-3xl md:text-4xl font-bold">장바구니</h1>
            <p className="text-muted-foreground mt-2">
              {items.length}개의 차량이 담겨있습니다
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, index) => (
                <Card
                  key={item.car.id}
                  variant="premium"
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      {/* Image */}
                      <Link to={`/car/${item.car.id}`} className="shrink-0">
                        <div className="w-32 h-24 md:w-48 md:h-32 rounded-lg overflow-hidden">
                          <img
                            src={item.car.imageUrl}
                            alt={item.car.modelName}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      </Link>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <span className="text-xs font-medium text-primary tracking-widest uppercase">
                              {item.car.manufacturer}
                            </span>
                            <Link to={`/car/${item.car.id}`}>
                              <h3 className="font-display text-lg md:text-xl font-bold hover:text-primary transition-colors">
                                {item.car.modelName}
                              </h3>
                            </Link>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-muted-foreground hover:text-destructive shrink-0"
                            onClick={() => removeFromCart(item.car.id)}
                          >
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        </div>

                        <p className="text-sm text-muted-foreground line-clamp-2 mt-2 hidden md:block">
                          {item.car.promotionTagline}
                        </p>

                        <div className="mt-4 space-y-2">
                          <div className="text-xs text-muted-foreground space-y-1">
                            <div>색상: {item.options.color}</div>
                            <div>내장재: {item.options.interior}</div>
                            <div>휠: {item.options.wheel}</div>
                            {item.options.additionalOptions.length > 0 && (
                              <div>추가 옵션: {item.options.additionalOptions.join(", ")}</div>
                            )}
                            {item.options.optionPrice > 0 && (
                              <div className="text-primary">옵션 추가: +{formatPriceShort(item.options.optionPrice)}</div>
                            )}
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t border-border/50">
                            <div className="text-sm text-muted-foreground">
                              수량: 1대
                            </div>
                            <div className="text-right">
                              {item.options.optionPrice > 0 && (
                                <div className="text-xs text-muted-foreground line-through mb-1">
                                  {formatPriceShort(item.car.price)}
                                </div>
                              )}
                              <div className="font-display text-lg md:text-xl font-bold text-gradient-gold">
                                {formatPriceShort(item.car.price + item.options.optionPrice)}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Clear Cart */}
              <div className="text-right">
                <Button
                  variant="ghost"
                  className="text-muted-foreground hover:text-destructive"
                  onClick={clearCart}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  장바구니 비우기
                </Button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card variant="premium" className="sticky top-24">
                <CardContent className="p-6 space-y-6">
                  <h2 className="font-display text-xl font-bold">주문 요약</h2>

                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">차량 가격 합계</span>
                      <span>{formatPrice(totalPrice)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">예상 프로모션 할인</span>
                      <span className="text-primary">-{formatPrice(estimatedDiscount)}</span>
                    </div>
                    <div className="border-t border-border pt-4">
                      <div className="flex justify-between">
                        <span className="font-medium">최종 예상 금액</span>
                        <span className="font-display text-2xl font-bold text-gradient-gold">
                          {formatPriceShort(totalPrice - estimatedDiscount)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        * 최종 금액은 상담 후 확정됩니다
                      </p>
                    </div>
                  </div>

                  <Link to="/contact">
                    <Button variant="hero" size="xl" className="w-full">
                      최종 견적 상담 신청
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>

                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">
                      상담 신청 시 전문 딜러가 24시간 내 연락드립니다
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cart;
