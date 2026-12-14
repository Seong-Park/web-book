# 내 웹북 서재 (Multi-Book Web Library)

하나의 **Cloudflare Pages** 프로젝트 안에서 폴더별로 수백 권의 인터랙티브 웹북을 무료로 호스팅할 수 있도록 설계된 다권 웹북 서재입니다.

## 폴더 구조
```text
web-book/
├── index.html          # 전체 웹북 서재 (책 검색 & 책장 목록)
├── library.css         # 서재 스타일 (라이트/다크 모드)
├── books.js            # 책 목록 메타데이터 (새 책 추가 시 여기만 1개 추가!)
├── _headers            # Cloudflare Pages 보안 및 정적 에셋 캐시 헤더
└── singularity/        # 1번 웹북: 《마침내 특이점이 시작된다》
    ├── index.html
    ├── styles.css
    ├── app.js
    ├── content.js
    └── assets/images/  # Nano Banana 3 개념 일러스트 6종
```

## 새 웹북 추가하는 방법 (3단계)
1. 루트에 새 책 폴더 생성 (예: `book-2/index.html`, `styles.css`, `app.js`, `content.js`, `assets/`)
2. 루트의 `books.js` 배열에 새 책 정보 1개 추가
3. `git push origin main` → Cloudflare Pages가 자동 배포!

## 라이브 주소
- **서재 메인:** https://web-book-aud.pages.dev/
- **1번 웹북 (마침내 특이점이 시작된다):** https://web-book-aud.pages.dev/singularity/
