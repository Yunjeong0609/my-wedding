/**
 * Original Warm Wedding Invitation Configuration
 *
 * 이 파일에서 청첩장의 모든 정보를 수정할 수 있습니다.
 * 이미지는 설정이 필요 없습니다. 아래 폴더에 순번 파일명으로 넣으면 자동 감지됩니다.
 *
 * 이미지 폴더 구조 (파일명 규칙):
 *   images/hero/1.jpg      - 메인 사진 (1장, 필수)
 *   images/story/1.jpg, 2.jpg, ...  - 스토리 사진들 (순번, 자동 감지)
 *   images/gallery/1.jpg, 2.jpg, ... - 갤러리 사진들 (순번, 자동 감지)
 *   images/location/1.jpg  - 약도/지도 이미지 (1장)
 *   images/og/1.jpg        - 카카오톡 공유 썸네일 (1장)
 */

const CONFIG = {
  // ── 초대장 열기 ──
  useCurtain: true,  // 커튼 열림 애니메이션 사용 여부 (true: 사용, false: 바로 본문 표시)

  // ── 메인 (히어로) ──
  groom: {
    name: "이민재",
    father: "이용무",
    mother: "김혜숙",
    fatherDeceased: false,
    motherDeceased: false
  },

  bride: {
    name: "최윤정",
    father: "최승일",
    mother: "이영우",
    fatherDeceased: false,
    motherDeceased: false
  },

  wedding: {
    date: "2027-03-27",
    time: "18:30",
    venue: "로프트가든 344",
    address: "서울 양천구 오목로 344 청학빌딩 10층",
    mapLinks: {
      kakao: "https://place.map.kakao.com/7885407",
      naver: "https://naver.me/xyTG8t3T"
    }
  },

  // ── 우리의 이야기 ──
  story: {
    title: "우리의 이야기",
    content: "2014년 3월 27일,\n우리의 봄이 시작되었습니다.\n\n2027년 3월 27일,\n마침내 꽃을 피우는 소중한 순간에 함께해 주세요."
  },

  // ── 오시는 길 ──
  // (mapLinks는 wedding 객체 내에 포함)

  // ── 마음 전하실 곳 ──
  accounts: {
    groom: [
      { role: "이민재", bank: "국민은행", number: "047102-04-190854" },
      { role: "이용무", bank: "토스뱅크", number: "1101-2819-1506" },
      { role: "김혜숙", bank: "신한은행", number: "110-616-572649" }
    ],
    bride: [
      { role: "최윤정", bank: "국민은행", number: "479001-01-278924" },
      { role: "최승일", bank: "농협은행", number: "055-01-161728" },
      { role: "이영우", bank: "국민은행", number: "023-24-0310-462" }
    ]
  },

  // ── 링크 공유 시 나타나는 문구 ──
  meta: {
    title: "이민재 ♥ 최윤정 결혼합니다",
    description: "2027년 3월 27일, 소중한 분들을 초대합니다."
  }
};
