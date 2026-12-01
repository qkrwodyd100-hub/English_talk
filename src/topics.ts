// Topic codes → Korean labels shown to learners (e.g. practice-prompt context line).
// Every topic in builtInSentences must have an entry here; topics.test.ts enforces it.

const topicNames: Record<string, string> = {
  'airport-services': '공항 이용', 'asking-for-directions': '길 묻기', 'asking-for-help': '도움 요청', 'asking-for-photo-help': '사진 부탁', 'asking-locals-for-help': '현지인에게 도움 요청', 'attraction-information': '관광지 정보', 'business-meetings': '비즈니스 미팅', 'cafe-orders': '카페 주문', 'checking-understanding': '이해 확인', 'clothing-shopping': '옷 쇼핑', 'compliments-and-encouragement': '칭찬과 격려', 'confident-conversation-closings': '자신 있는 대화 마무리', 'conversation-reactions': '대화 반응', 'day-trip-booking': '당일 여행 예약', 'detailed-travel-questions': '상세 여행 질문', 'dining-requests': '식사 요청', 'emergencies-and-local-help': '긴급 상황과 현지 도움', 'emergencies-and-police': '긴급 상황과 경찰', 'ending-a-conversation': '대화 마무리', 'everyday-conversation': '일상 대화', 'feelings-and-emotions': '감정 표현', 'flight-booking': '항공권 예약', 'getting-oriented': '방향 파악', 'hobbies-and-interests': '취미와 관심사', 'hotel-and-dining': '호텔과 식사', 'hotel-check-in': '호텔 체크인', 'hotel-check-out': '호텔 체크아웃', 'hotel-room-problems': '호텔 객실 문제', 'hotel-services': '호텔 서비스', 'immigration-and-customs': '입국 심사와 세관', 'local-culture-and-language': '현지 문화와 언어', 'local-dining-customs': '현지 식사 예절', 'local-information': '현지 정보', 'market-bargaining': '시장 흥정', 'medical-symptoms': '증상 설명', 'meeting-locals': '현지인 만나기', 'meeting-new-people': '새로운 사람 만나기', 'messages-and-email': '메시지와 이메일', 'opinions-and-recommendations': '의견과 추천', 'payments-and-returns': '결제와 반품', 'pharmacy-and-medicine': '약국과 의약품', 'phone-and-tech-support': '전화와 기술 지원', 'phone-calls': '전화 통화', 'phone-calls-and-arrangements': '전화와 약속 잡기', 'polite-disagreement': '정중한 반대', 'polite-formal-requests': '격식 있는 정중한 요청', 'polite-requests': '정중한 요청', 'public-transportation': '대중교통', 'restaurant-basics': '식당 기본 표현', 'restaurant-reservations-and-ordering': '식당 예약과 주문', 'scenery-appreciation': '풍경 감상', 'scheduling-and-appointments': '일정과 약속', 'sharing-travel-experiences': '여행 경험 나누기', 'shopping-and-payments': '쇼핑과 결제', 'shows-and-nightlife': '공연과 밤 문화', 'sightseeing-and-transport': '관광과 교통', 'sizes-and-store-policies': '사이즈와 매장 정책', 'souvenirs-and-shipping': '기념품과 배송', 'survival-communication': '기본 생존 회화', 'taxis-and-rides': '택시와 차량 호출', 'travel-essentials': '여행 필수 표현', 'travel-photos': '여행 사진', 'travel-purpose': '여행 목적', 'travel-review-essentials': '여행 복습 핵심', 'travel-support-calls': '여행 지원 전화', 'weather-and-climate': '날씨와 기후', 'weather-forecast': '일기 예보', 'weather-small-talk': '날씨 잡담',
}

const extraTopicNames: Record<string, string> = {
  'airport-transit-advanced': '출입국 심화',
  'urban-transit-advanced': '대중교통 심화',
  'restaurant-bar-advanced': '식당·바 심화',
  'golf-course-basics': '골프장',
  'department-store-advanced': '백화점·쇼핑 심화',
  'daily-life-integration': '의식주 통합 실전',
  'everyday-small-talk': '일상 스몰토크',
  'native-reactions': '원어민 리액션',
  'phone-appointments': '전화 예약',
  'messages-rescheduling': '약속 변경 문자',
  'money-payments-trouble': '결제 트러블',
  'bank-atm-help': '은행·ATM',
  'health-followup': '병원 후속 진료',
  'pharmacy-dosage': '약 복용법',
  'invitations-plans': '초대·약속 잡기',
  'polite-declining': '정중한 거절',
  'opinions-recommendations': '의견·추천',
  'polite-complaints': '정중한 불만',
  'real-life-mission-travel': '실전 미션·여행',
  'real-life-mission-daily': '실전 미션·일상',
  'real-life-mission-farewell': '실전 미션·작별',
}

export function topicName(topic: string): string {
  return topicNames[topic] ?? extraTopicNames[topic] ?? topic
}
