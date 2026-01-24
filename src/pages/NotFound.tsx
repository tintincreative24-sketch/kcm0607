import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <h1 className="font-display text-8xl font-bold text-gradient-gold mb-4">404</h1>
            <h2 className="font-display text-2xl font-bold mb-4">
              페이지를 찾을 수 없습니다
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md">
              요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.
              주소를 다시 확인해 주세요.
            </p>
            <div className="flex gap-4">
              <Link to="/">
                <Button variant="hero">
                  <Home className="w-5 h-5" />
                  홈으로 가기
                </Button>
              </Link>
              <Button variant="outline" onClick={() => window.history.back()}>
                <ArrowLeft className="w-5 h-5" />
                뒤로 가기
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
