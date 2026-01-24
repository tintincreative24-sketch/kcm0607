import { useState, useMemo } from "react";
import { Car } from "@/data/cars";
import { formatPrice, formatPriceShort } from "@/data/cars";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface CarOptions {
  color: string;
  interior: string;
  wheel: string;
  additionalOptions: string[];
  optionPrice: number; // 옵션 추가 가격
}

interface CarOptionDialogProps {
  car: Car;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (options: CarOptions) => void;
}

// 옵션 가격 매핑
const optionPrices: Record<string, Record<string, number>> = {
  color: {
    "화이트": 0,
    "블랙": 0,
    "실버": 0,
    "그레이": 0,
    "레드": 500000,
    "미네랄 화이트": 0,
    "산 마리노 블루": 1500000,
    "브루클린 그레이": 1200000,
    "다이아몬드 화이트": 0,
    "오닉스 블랙": 1500000,
    "실버 메탈릭": 800000,
    "펄 화이트": 0,
    "솔리드 블랙": 0,
    "미드나이트 실버": 1500000,
    "딥 블루": 1800000,
    "레드 멀티코트": 2000000,
    "팬텀 블랙": 0,
    "펄 화이트": 0,
    "아틀란틱 블루": 800000,
    "파이어 옐로우": 1200000,
    "심연 블랙": 0,
    "화이트 펄": 0,
    "심홍": 1500000,
  },
  interior: {
    "가죽 (블랙)": 0,
    "가죽 (베이지)": 500000,
    "가죽 (브라운)": 800000,
    "알칸타라": 1200000,
    "Vernasca 가죽 (블랙)": 0,
    "Vernasca 가죽 (베이지)": 800000,
    "알칸타라/가죽": 2000000,
    "아르티코 가죽 (블랙)": 0,
    "나파 가죽 (베이지)": 2500000,
    "다이나믹 가죽": 1800000,
    "블랙 프리미엄": 0,
    "화이트 프리미엄": 2000000,
    "크림 프리미엄": 2200000,
    "N 로고 가죽": 0,
    "스포츠 버킷시트": 1500000,
    "나파 가죽 (블랙)": 0,
    "나파 가죽 (베이지)": 1500000,
    "퀼팅 가죽": 1200000,
  },
  wheel: {
    "17인치 알로이 휠": 0,
    "18인치 알로이 휠": 500000,
    "19인치 알로이 휠": 1500000,
    "20인치 알로이 휠": 2500000,
    "19인치 M 휠": 1500000,
    "20인치 M 휠": 2800000,
    "21인치 M 휠": 4500000,
    "19인치 AMG 휠": 1800000,
    "20인치 AMG 휠": 3200000,
    "21인치 AMG 휠": 5000000,
    "19인치 스텔스 휠": 0,
    "20인치 사이버스트림 휠": 2500000,
    "22인치 터빈 휠": 4500000,
    "19인치 N 휠": 0,
    "20인치 N 휠": 1500000,
  },
  additional: {
    "선루프": 1800000,
    "네비게이션 시스템": 1200000,
    "하이파이 오디오": 800000,
    "가죽 시트": 1500000,
    "통풍 시트": 800000,
    "열선 시트": 500000,
    "레인 센서": 300000,
    "후방 카메라": 500000,
    "스마트 크루즈 컨트롤": 1200000,
    "무선 충전": 200000,
  },
};

// 차량별 옵션 데이터
const getCarOptions = (manufacturer: string) => {
  const baseColors = ["화이트", "블랙", "실버", "그레이", "레드"];
  const baseInteriors = ["가죽 (블랙)", "가죽 (베이지)", "가죽 (브라운)", "알칸타라"];
  const baseWheels = ["17인치 알로이 휠", "18인치 알로이 휠", "19인치 알로이 휠", "20인치 알로이 휠"];

  if (manufacturer === "BMW") {
    return {
      colors: ["미네랄 화이트", "산 마리노 블루", "브루클린 그레이", ...baseColors],
      interiors: ["Vernasca 가죽 (블랙)", "Vernasca 가죽 (베이지)", "알칸타라/가죽", ...baseInteriors],
      wheels: ["19인치 M 휠", "20인치 M 휠", "21인치 M 휠", ...baseWheels],
    };
  }
  if (manufacturer === "Mercedes-Benz") {
    return {
      colors: ["다이아몬드 화이트", "오닉스 블랙", "실버 메탈릭", ...baseColors],
      interiors: ["아르티코 가죽 (블랙)", "나파 가죽 (베이지)", "다이나믹 가죽", ...baseInteriors],
      wheels: ["19인치 AMG 휠", "20인치 AMG 휠", "21인치 AMG 휠", ...baseWheels],
    };
  }
  if (manufacturer === "Tesla") {
    return {
      colors: ["펄 화이트", "솔리드 블랙", "미드나이트 실버", "딥 블루", "레드 멀티코트"],
      interiors: ["블랙 프리미엄", "화이트 프리미엄", "크림 프리미엄"],
      wheels: ["19인치 스텔스 휠", "20인치 사이버스트림 휠", "22인치 터빈 휠"],
    };
  }
  if (manufacturer === "Hyundai") {
    return {
      colors: ["팬텀 블랙", "펄 화이트", "아틀란틱 블루", "파이어 옐로우", ...baseColors],
      interiors: ["N 로고 가죽", "스포츠 버킷시트", "알칸타라", ...baseInteriors],
      wheels: ["19인치 N 휠", "20인치 N 휠", ...baseWheels],
    };
  }
  if (manufacturer === "Kia") {
    return {
      colors: ["심연 블랙", "화이트 펄", "심홍", "실버", ...baseColors],
      interiors: ["나파 가죽 (블랙)", "나파 가죽 (베이지)", "퀼팅 가죽", ...baseInteriors],
      wheels: ["18인치 알로이 휠", "19인치 알로이 휠", "20인치 알로이 휠", ...baseWheels],
    };
  }

  return {
    colors: baseColors,
    interiors: baseInteriors,
    wheels: baseWheels,
  };
};

const additionalOptionsList = [
  "선루프",
  "네비게이션 시스템",
  "하이파이 오디오",
  "가죽 시트",
  "통풍 시트",
  "열선 시트",
  "레인 센서",
  "후방 카메라",
  "스마트 크루즈 컨트롤",
  "무선 충전",
];

// 옵션 가격 가져오기
const getOptionPrice = (type: "color" | "interior" | "wheel", value: string): number => {
  return optionPrices[type]?.[value] || 0;
};

const getAdditionalOptionPrice = (option: string): number => {
  return optionPrices.additional[option] || 0;
};

export function CarOptionDialog({ car, open, onOpenChange, onConfirm }: CarOptionDialogProps) {
  const options = getCarOptions(car.manufacturer);
  const [selectedColor, setSelectedColor] = useState(options.colors[0]);
  const [selectedInterior, setSelectedInterior] = useState(options.interiors[0]);
  const [selectedWheel, setSelectedWheel] = useState(options.wheels[0]);
  const [selectedAdditional, setSelectedAdditional] = useState<string[]>([]);

  // 총 옵션 가격 계산
  const totalOptionPrice = useMemo(() => {
    const colorPrice = getOptionPrice("color", selectedColor);
    const interiorPrice = getOptionPrice("interior", selectedInterior);
    const wheelPrice = getOptionPrice("wheel", selectedWheel);
    const additionalPrice = selectedAdditional.reduce(
      (sum, opt) => sum + getAdditionalOptionPrice(opt),
      0
    );
    return colorPrice + interiorPrice + wheelPrice + additionalPrice;
  }, [selectedColor, selectedInterior, selectedWheel, selectedAdditional]);

  const handleAdditionalToggle = (option: string) => {
    setSelectedAdditional((prev) =>
      prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option]
    );
  };

  const handleConfirm = () => {
    onConfirm({
      color: selectedColor,
      interior: selectedInterior,
      wheel: selectedWheel,
      additionalOptions: selectedAdditional,
      optionPrice: totalOptionPrice,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">옵션 선택</DialogTitle>
          <DialogDescription>
            {car.manufacturer} {car.modelName}의 옵션을 선택해주세요.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* 색상 선택 */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">외장 색상</Label>
            <Select value={selectedColor} onValueChange={setSelectedColor}>
              <SelectTrigger>
                <SelectValue placeholder="색상을 선택하세요" />
              </SelectTrigger>
              <SelectContent>
                {options.colors.map((color) => {
                  const price = getOptionPrice("color", color);
                  return (
                    <SelectItem key={color} value={color}>
                      <div className="flex items-center justify-between w-full">
                        <span>{color}</span>
                        {price > 0 && (
                          <span className="ml-2 text-xs text-muted-foreground">
                            +{formatPriceShort(price)}
                          </span>
                        )}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {/* 내장재 선택 */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">내장재</Label>
            <Select value={selectedInterior} onValueChange={setSelectedInterior}>
              <SelectTrigger>
                <SelectValue placeholder="내장재를 선택하세요" />
              </SelectTrigger>
              <SelectContent>
                {options.interiors.map((interior) => {
                  const price = getOptionPrice("interior", interior);
                  return (
                    <SelectItem key={interior} value={interior}>
                      <div className="flex items-center justify-between w-full">
                        <span>{interior}</span>
                        {price > 0 && (
                          <span className="ml-2 text-xs text-muted-foreground">
                            +{formatPriceShort(price)}
                          </span>
                        )}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {/* 휠 선택 */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">휠 옵션</Label>
            <Select value={selectedWheel} onValueChange={setSelectedWheel}>
              <SelectTrigger>
                <SelectValue placeholder="휠을 선택하세요" />
              </SelectTrigger>
              <SelectContent>
                {options.wheels.map((wheel) => {
                  const price = getOptionPrice("wheel", wheel);
                  return (
                    <SelectItem key={wheel} value={wheel}>
                      <div className="flex items-center justify-between w-full">
                        <span>{wheel}</span>
                        {price > 0 && (
                          <span className="ml-2 text-xs text-muted-foreground">
                            +{formatPriceShort(price)}
                          </span>
                        )}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {/* 추가 옵션 */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">추가 옵션 (복수 선택 가능)</Label>
            <div className="grid grid-cols-2 gap-3">
              {additionalOptionsList.map((option) => {
                const price = getAdditionalOptionPrice(option);
                return (
                  <label
                    key={option}
                    className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent cursor-pointer"
                  >
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={selectedAdditional.includes(option)}
                        onChange={() => handleAdditionalToggle(option)}
                        className="w-4 h-4 rounded border-primary text-primary focus:ring-primary"
                      />
                      <span className="text-sm">{option}</span>
                    </div>
                    {price > 0 && (
                      <span className="text-xs text-muted-foreground">
                        +{formatPriceShort(price)}
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </div>

          {/* 총 옵션 가격 */}
          {totalOptionPrice > 0 && (
            <div className="p-4 rounded-lg bg-muted border border-border/50">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">옵션 추가 가격</span>
                <span className="font-display text-lg font-bold text-primary">
                  +{formatPriceShort(totalOptionPrice)}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-border/50 pt-2">
                <span className="text-sm font-medium">최종 가격</span>
                <span className="font-display text-xl font-bold text-gradient-gold">
                  {formatPriceShort(car.price + totalOptionPrice)}
                </span>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            취소
          </Button>
          <Button variant="gold" onClick={handleConfirm}>
            장바구니에 추가
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

