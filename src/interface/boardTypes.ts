// 행사 신청자 한 명의 데이터에 어떤 항목이 들어가는지 정의한 타입들
// export를 붙이면 list.tsx 같은 다른 파일에서도 이 타입을 가져다 쓸 수 있다
export interface BoardType {
  id: string | number; // 신청 건을 구분하는 값이에요. 문자와 숫자 둘 다 가능
  name: string; // 신청자 이름
  email: string; // 신청자 이메일 주소
  phone: string; // 앞자리 0과 하이픈을 보존하기 위해 문자열로 받는다
  created_at: string; // 신청한 날짜를 문자열로 받는다
}
