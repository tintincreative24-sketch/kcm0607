import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const scrollToElement = (hash: string) => {
  const id = hash.substring(1);
  const element = document.getElementById(id);
  
  if (element) {
    // 헤더 높이를 고려한 오프셋
    const headerHeight = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
};

export function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    // URL에 해시가 있는 경우
    if (location.hash) {
      // 약간의 지연을 주어 DOM이 완전히 렌더링된 후 스크롤
      setTimeout(() => {
        scrollToElement(location.hash);
      }, 100);
    } else {
      // 해시가 없으면 페이지 상단으로 스크롤 (라우트 변경 시)
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [location]);

  useEffect(() => {
    // 같은 페이지 내 해시 링크 클릭 처리
    const handleHashClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]') as HTMLAnchorElement;
      
      if (anchor && anchor.hash) {
        e.preventDefault();
        const hash = anchor.hash;
        
        // URL 업데이트 (히스토리 추가하지 않음)
        window.history.replaceState(null, "", hash);
        
        // 부드럽게 스크롤
        setTimeout(() => {
          scrollToElement(hash);
        }, 10);
      }
    };

    document.addEventListener("click", handleHashClick);
    
    return () => {
      document.removeEventListener("click", handleHashClick);
    };
  }, []);

  return null;
}

