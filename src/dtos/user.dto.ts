// 회원가입 요청 DTO
export interface UserSignUpRequest {
  email: string;
  name: string;
  gender: string;
  birth: Date;
  password: string;
  address?: string;        // 선택 사항
  detailAddress?: string;  // 선택 사항
  phoneNumber: string;
  preferences: number[];
}

// 회원가입 응답 DTO
export interface UserSignUpResponse {
  userId: number;
  preferences: string[];
}