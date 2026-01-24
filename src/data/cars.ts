import bmwM4Image from "@/assets/cars/bmw-m4.jpeg";
import mercedesS550Image from "@/assets/cars/mercedes-s550.webp";
import teslaModelXImage from "@/assets/cars/tesla-model-x.jpg";
import hyundaiAvanteNImage from "@/assets/cars/hyundai-avante-n.jpg";
import kiaK9Image from "@/assets/cars/kia-k9.jpg";

export interface Car {
  id: string;
  modelName: string;
  manufacturer: string;
  price: number;
  promotionTagline: string;
  description: string;
  imageUrl: string;
  isAvailable: boolean;
  specs: {
    engine: string;
    power: string;
    acceleration: string;
    topSpeed: string;
    fuelEconomy: string;
  };
  features: string[];
}

export const cars: Car[] = [
  {
    id: "bmw-m4-convertible",
    modelName: "BMW M4 컨버터블",
    manufacturer: "BMW",
    price: 128900000,
    promotionTagline: "당신의 드라이빙 꿈, M4가 현실로 만듭니다. '화성CAR끄니까' 단독 확보 물량으로 지금 바로 출고하세요!",
    description: "BMW M4 컨버터블은 오픈 에어 드라이빙의 순수한 즐거움과 M 퍼포먼스의 강렬함을 완벽하게 결합한 차량입니다. 트윈 터보 직렬 6기통 엔진의 강력한 파워와 정밀한 핸들링, 그리고 하늘을 향해 열리는 소프트탑이 만들어내는 자유로움을 경험하세요.",
    imageUrl: bmwM4Image,
    isAvailable: true,
    specs: {
      engine: "3.0L 트윈터보 직렬 6기통",
      power: "510 마력",
      acceleration: "0-100km/h 3.7초",
      topSpeed: "250km/h (제한)",
      fuelEconomy: "복합 9.2km/L",
    },
    features: ["M 스포츠 서스펜션", "헤드업 디스플레이", "하만카돈 사운드", "M 카본 패키지"],
  },
  {
    id: "mercedes-s550",
    modelName: "벤츠 S 550",
    manufacturer: "Mercedes-Benz",
    price: 189500000,
    promotionTagline: "기다림 없는 럭셔리. 벤츠 S 550, '화성CAR끄니까' 단독 확보 물량으로 VIP급 즉시 출고 조건을 만나보세요.",
    description: "메르세데스-벤츠 S 550은 럭셔리 세단의 정점을 보여주는 플래그십 모델입니다. 최첨단 기술과 장인 정신이 빚어낸 인테리어, 그리고 강력하면서도 부드러운 V8 트윈터보 엔진이 만들어내는 완벽한 승차감을 경험하세요.",
    imageUrl: mercedesS550Image,
    isAvailable: true,
    specs: {
      engine: "4.0L V8 트윈터보",
      power: "469 마력",
      acceleration: "0-100km/h 4.4초",
      topSpeed: "250km/h (제한)",
      fuelEconomy: "복합 8.5km/L",
    },
    features: ["에어매틱 서스펜션", "부르메스터 3D 사운드", "후석 엔터테인먼트", "MBUX 시스템"],
  },
  {
    id: "tesla-model-x",
    modelName: "테슬라 모델 X",
    manufacturer: "Tesla",
    price: 154900000,
    promotionTagline: "미래를 앞서가는 모델 X, '화성CAR끄니까'에서 지루한 대기 없이 가장 빠르고 스마트한 조건으로 오너가 되세요!",
    description: "테슬라 모델 X는 혁신적인 팰컨 윙 도어와 압도적인 전기 파워트레인을 갖춘 프리미엄 전기 SUV입니다. 넓은 실내 공간, 최첨단 오토파일럿 기능, 그리고 환경을 생각하는 지속 가능한 이동 수단의 새로운 기준을 제시합니다.",
    imageUrl: teslaModelXImage,
    isAvailable: true,
    specs: {
      engine: "듀얼 모터 AWD",
      power: "670 마력",
      acceleration: "0-100km/h 3.9초",
      topSpeed: "250km/h",
      fuelEconomy: "복합 5.0km/kWh",
    },
    features: ["팰컨 윙 도어", "오토파일럿", "17인치 터치스크린", "HEPA 필터"],
  },
  {
    id: "hyundai-avante-n",
    modelName: "현대 아반떼 N",
    manufacturer: "Hyundai",
    price: 42800000,
    promotionTagline: "고성능 로망을 부담 없이 즐겨라! '화성CAR끄니까'에서 아반떼 N을 20대 드라이버에게 최적화된 저금리 금융 딜로 Get!",
    description: "현대 아반떼 N은 모터스포츠에서 검증된 고성능 기술을 일상에서 즐길 수 있는 스포츠 세단입니다. 2.0 터보 엔진의 폭발적인 출력과 N 전용 서스펜션이 만들어내는 짜릿한 드라이빙의 세계로 초대합니다.",
    imageUrl: hyundaiAvanteNImage,
    isAvailable: true,
    specs: {
      engine: "2.0L 터보 GDi",
      power: "280 마력",
      acceleration: "0-100km/h 5.3초",
      topSpeed: "250km/h",
      fuelEconomy: "복합 10.2km/L",
    },
    features: ["N 스포츠 버킷시트", "전자식 LSD", "Launch Control", "N 퍼포먼스 패키지"],
  },
  {
    id: "kia-k9",
    modelName: "기아 K9",
    manufacturer: "Kia",
    price: 89500000,
    promotionTagline: "수입 세단의 허세를 걷어낸 진짜 럭셔리. '화성CAR끄니까'에서 K9의 풀옵션을 가장 합리적인 조건으로 소유하세요.",
    description: "기아 K9은 대한민국을 대표하는 프리미엄 대형 세단입니다. 수입 럭셔리 브랜드에 뒤지지 않는 품격과 첨단 기술, 그리고 압도적인 가격 경쟁력으로 진정한 럭셔리의 가치를 재정의합니다.",
    imageUrl: kiaK9Image,
    isAvailable: true,
    specs: {
      engine: "3.8L V6 GDi",
      power: "315 마력",
      acceleration: "0-100km/h 6.0초",
      topSpeed: "250km/h (제한)",
      fuelEconomy: "복합 8.9km/L",
    },
    features: ["에어 서스펜션", "렉시콘 사운드", "후석 VIP 패키지", "고급 나파 가죽"],
  },
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('ko-KR').format(price) + '원';
};

export const formatPriceShort = (price: number): string => {
  const billion = Math.floor(price / 100000000);
  const million = Math.floor((price % 100000000) / 10000);
  
  if (billion > 0) {
    return `${billion}억 ${million > 0 ? million.toLocaleString() + '만' : ''}원`;
  }
  return `${million.toLocaleString()}만원`;
};
