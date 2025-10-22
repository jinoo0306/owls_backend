"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.insertDummyChatData = insertDummyChatData;
const database_1 = require("../config/database");
// 더미 채팅 데이터 생성 함수
async function insertDummyChatData() {
    try {
        console.log("🚀 더미 채팅 데이터 삽입 시작...");
        // 기존 데이터 확인
        const existingData = await (0, database_1.executeQuery)("SELECT COUNT(*) as count FROM chat_history");
        console.log(`📊 현재 채팅 데이터 개수: ${existingData[0].count}`);
        // 더미 데이터 배열
        const dummyChatData = [
            // 세션 1: 정비 서비스 문의
            {
                session_id: "session_001",
                user_id: 1,
                sequence: 1,
                question: "오토바이 정비는 언제 받을 수 있나요?",
                answer: "정비 서비스는 평일 오전 9시부터 오후 6시까지 가능합니다. 예약을 원하시면 전화로 문의해주세요.",
                request_text: "정비 서비스 예약 문의",
                inquiry_detail: "오토바이 정비 시간 및 예약 방법 문의",
                recommended_solution: "전화 예약 또는 온라인 예약 시스템 이용",
                answer_type: "ai",
                is_last_message: 0,
            },
            {
                session_id: "session_001",
                user_id: 1,
                sequence: 2,
                question: "온라인 예약은 어떻게 하나요?",
                answer: "온라인 예약은 저희 웹사이트에서 가능합니다. 차량 번호와 원하는 날짜를 입력하시면 됩니다.",
                request_text: "온라인 예약 방법 문의",
                inquiry_detail: "웹사이트를 통한 정비 예약 절차 문의",
                recommended_solution: "웹사이트 예약 페이지 안내 및 사용법 설명",
                answer_type: "ai",
                is_last_message: 1,
            },
            // 세션 2: 요금 문의
            {
                session_id: "session_002",
                user_id: 2,
                sequence: 1,
                question: "렌탈 요금이 얼마인가요?",
                answer: "렌탈 요금은 모델에 따라 다릅니다. 기본 모델은 월 15만원부터 시작됩니다.",
                request_text: "렌탈 요금 문의",
                inquiry_detail: "오토바이 렌탈 비용 및 요금제 문의",
                recommended_solution: "상담원 연결하여 상세 요금 안내",
                answer_type: "rule",
                is_last_message: 0,
            },
            {
                session_id: "session_002",
                user_id: 2,
                sequence: 2,
                question: "보증금은 얼마나 필요한가요?",
                answer: "보증금은 렌탈 기간에 따라 다르며, 일반적으로 월 렌탈비의 2-3개월분입니다.",
                request_text: "보증금 문의",
                inquiry_detail: "렌탈 보증금 금액 및 조건 문의",
                recommended_solution: "상담원 연결하여 개별 상담 진행",
                answer_type: "rule",
                is_last_message: 1,
            },
            // 세션 3: 상품 문의
            {
                session_id: "session_003",
                user_id: 3,
                sequence: 1,
                question: "배달용 오토바이 추천해주세요",
                answer: "배달용으로는 125cc 모델을 추천드립니다. 연비가 좋고 유지비가 저렴합니다.",
                request_text: "배달용 오토바이 추천 문의",
                inquiry_detail: "배달업무용 오토바이 모델 추천 및 사양 문의",
                recommended_solution: "125cc 모델 상세 정보 제공 및 시승 예약 안내",
                answer_type: "ai",
                is_last_message: 0,
            },
            {
                session_id: "session_003",
                user_id: 3,
                sequence: 2,
                question: "시승은 가능한가요?",
                answer: "네, 시승 가능합니다. 사전 예약 후 방문해주시면 됩니다.",
                request_text: "시승 예약 문의",
                inquiry_detail: "오토바이 시승 가능 여부 및 예약 방법 문의",
                recommended_solution: "시승 예약 시스템 안내 및 예약 절차 설명",
                answer_type: "ai",
                is_last_message: 1,
            },
            // 세션 4: 예약 요청
            {
                session_id: "session_004",
                user_id: 4,
                sequence: 1,
                question: "내일 오후에 정비 예약하고 싶어요",
                answer: "내일 오후 예약을 도와드리겠습니다. 몇 시경이 편하신가요?",
                request_text: "정비 예약 요청",
                inquiry_detail: "내일 오후 정비 예약 시간 문의",
                recommended_solution: "상담원 연결하여 구체적인 예약 시간 조율",
                answer_type: "rule",
                is_last_message: 0,
            },
            {
                session_id: "session_004",
                user_id: 4,
                sequence: 2,
                question: "오후 2시는 어떠세요?",
                answer: "오후 2시 예약이 가능합니다. 차량 번호와 연락처를 알려주시면 예약을 완료해드리겠습니다.",
                request_text: "오후 2시 정비 예약 확정",
                inquiry_detail: "오후 2시 정비 예약 확정 및 고객 정보 수집",
                recommended_solution: "예약 완료 및 확인 문자 발송",
                answer_type: "rule",
                is_last_message: 1,
            },
            // 세션 5: 일반 문의
            {
                session_id: "session_005",
                user_id: 5,
                sequence: 1,
                question: "회사 위치가 어디인가요?",
                answer: "저희 회사는 서울시 강남구 테헤란로에 위치해 있습니다. 지하철 2호선 강남역에서 도보 5분 거리입니다.",
                request_text: "회사 위치 문의",
                inquiry_detail: "회사 주소 및 교통편 문의",
                recommended_solution: "회사 위치 안내 및 오시는 길 제공",
                answer_type: "ai",
                is_last_message: 0,
            },
            {
                session_id: "session_005",
                user_id: 5,
                sequence: 2,
                question: "주차는 가능한가요?",
                answer: "네, 지하 주차장이 있어서 주차 가능합니다. 2시간 무료 주차 서비스를 제공합니다.",
                request_text: "주차 시설 문의",
                inquiry_detail: "회사 주차장 이용 가능 여부 및 요금 문의",
                recommended_solution: "주차장 이용 안내 및 무료 주차 서비스 설명",
                answer_type: "ai",
                is_last_message: 1,
            },
        ];
        // 데이터 삽입
        for (const data of dummyChatData) {
            const query = `
        INSERT INTO chat_history (
          session_id, user_id, sequence, question, answer, 
          request_text, inquiry_detail, recommended_solution, 
          answer_type, is_last_message, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
      `;
            await (0, database_1.executeQuery)(query, [
                data.session_id,
                data.user_id,
                data.sequence,
                data.question,
                data.answer,
                data.request_text,
                data.inquiry_detail,
                data.recommended_solution,
                data.answer_type,
                data.is_last_message,
            ]);
        }
        console.log(`✅ ${dummyChatData.length}개의 더미 채팅 데이터가 성공적으로 삽입되었습니다!`);
        // 삽입 후 데이터 확인
        const finalData = await (0, database_1.executeQuery)("SELECT COUNT(*) as count FROM chat_history");
        console.log(`📊 삽입 후 총 채팅 데이터 개수: ${finalData[0].count}`);
        // 세션별 데이터 확인
        const sessionData = await (0, database_1.executeQuery)(`
      SELECT session_id, COUNT(*) as message_count 
      FROM chat_history 
      GROUP BY session_id 
      ORDER BY session_id
    `);
        console.log("📋 세션별 메시지 개수:");
        sessionData.forEach((row) => {
            console.log(`   - ${row.session_id}: ${row.message_count}개 메시지`);
        });
    }
    catch (error) {
        console.error("❌ 더미 데이터 삽입 중 오류 발생:", error);
        throw error;
    }
}
// 스크립트 실행
if (require.main === module) {
    insertDummyChatData()
        .then(() => {
        console.log("🎉 더미 데이터 삽입 완료!");
        process.exit(0);
    })
        .catch((error) => {
        console.error("💥 더미 데이터 삽입 실패:", error);
        process.exit(1);
    });
}
//# sourceMappingURL=insertDummyChatData.js.map