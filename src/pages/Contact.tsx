import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: Phone,
    title: "전화 상담",
    value: "031-123-4567",
    description: "평일 09:00 - 19:00",
  },
  {
    icon: Mail,
    title: "이메일",
    value: "contact@hwaseongcar.com",
    description: "24시간 접수 가능",
  },
  {
    icon: MapPin,
    title: "방문 상담",
    value: "경기도 화성시 동탄대로 123",
    description: "프리미엄 자동차 타워 5층",
  },
  {
    icon: Clock,
    title: "영업시간",
    value: "평일 09:00 - 19:00",
    description: "토요일 10:00 - 17:00",
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    toast({
      title: "문의가 접수되었습니다",
      description: "빠른 시일 내에 연락드리겠습니다. 감사합니다!",
    });

    setFormData({
      name: "",
      phone: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="text-center mb-16 animate-slide-up">
            <span className="text-sm font-medium text-primary tracking-widest uppercase">
              Contact Us
            </span>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              고객 <span className="text-gradient-gold">문의</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              차량 구매, 금융 상담, 방문 예약 등 궁금한 점이 있으시면
              언제든지 문의해 주세요. 전문 상담사가 친절히 안내해 드립니다.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-4">
              {contactInfo.map((info, index) => (
                <Card
                  key={info.title}
                  variant="premium"
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <info.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold mb-1">{info.title}</h3>
                        <p className="text-foreground font-medium">{info.value}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {info.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card variant="premium" className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <CardContent className="p-8">
                  <h2 className="font-display text-2xl font-bold mb-6">상담 문의하기</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">이름 *</Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="홍길동"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="bg-muted border-border/50 focus:border-primary"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">연락처 *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="010-1234-5678"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="bg-muted border-border/50 focus:border-primary"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">이메일</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="example@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-muted border-border/50 focus:border-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">문의 내용 *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="관심있는 차량, 원하시는 출고 시기, 금융 조건 등을 자유롭게 적어주세요."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="bg-muted border-border/50 focus:border-primary resize-none"
                      />
                    </div>

                    <Button variant="hero" size="xl" type="submit" className="w-full">
                      <Send className="w-5 h-5" />
                      문의하기
                    </Button>
                  </form>

                  <p className="text-xs text-muted-foreground text-center mt-6">
                    문의 접수 후 24시간 이내에 전문 상담사가 연락드립니다.
                  </p>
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

export default Contact;
