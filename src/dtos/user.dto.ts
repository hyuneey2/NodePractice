/**
 * 회원가입 요청 DTO
 *
 * 사용자가 회원가입할 때 서버로 전달하는 요청 데이터입니다.
 */
export interface UserSignUpRequest {
  /**
   * 유저 이메일
   *
   * 로그인 시 아이디로 사용됩니다.
   *
   * @example "test@example.com"
   */
  email: string;

  /**
   * 유저 이름
   *
   * @example "홍길동"
   */
  name: string;

  /**
   * 유저 성별
   *
   * @example "male"
   */
  gender: string;

  /**
   * 유저 생년월일
   *
   * @example "2000-01-01"
   */
  birth: Date;

  /**
   * 유저 비밀번호
   *
   * 로그인 시 사용됩니다.
   *
   * @example "password1234!"
   */
  password: string;

  /**
   * 유저 기본 주소
   *
   * 선택 입력 값입니다.
   *
   * @example "서울특별시 강남구 테헤란로 123"
   */
  address?: string;

  /**
   * 유저 상세 주소
   *
   * 선택 입력 값입니다.
   *
   * @example "101동 202호"
   */
  detailAddress?: string;

  /**
   * 유저 전화번호
   *
   * @example "010-1234-5678"
   */
  phoneNumber: string;

  /**
   * 선호 카테고리 ID 배열
   *
   * 사용자가 선호하는 음식 카테고리의 ID 목록입니다.
   *
   * @example [1, 2, 3]
   */
  preferences: number[];
}

/**
 * 회원가입 응답 DTO
 *
 * 회원가입 성공 후 클라이언트에게 반환하는 응답 데이터입니다.
 */
export interface UserSignUpResponse {
  /**
   * 생성된 유저 ID
   *
   * @example 1
   */
  userId: number;

  /**
   * 유저가 선택한 선호 카테고리 이름 배열
   *
   * @example ["한식", "일식", "카페"]
   */
  preferences: string[];
}

/**
 * 내 정보 수정 요청 DTO
 *
 * Google 로그인 등으로 가입된 사용자가 나중에 부족한 정보를 채울 때 사용합니다.
 */
export interface UserUpdateMyInfoRequest {
  /**
   * 유저 이름
   *
   * @example "홍길동"
   */
  name?: string;

  /**
   * 유저 성별
   *
   * @example "male"
   */
  gender?: string;

  /**
   * 유저 생년월일
   *
   * @example "2000-01-01"
   */
  birth?: string;

  /**
   * 유저 기본 주소
   *
   * @example "서울특별시 강남구 테헤란로 123"
   */
  address?: string;

  /**
   * 유저 상세 주소
   *
   * @example "101동 202호"
   */
  detailAddress?: string;

  /**
   * 유저 전화번호
   *
   * @example "010-1234-5678"
   */
  phoneNumber?: string;
}

/**
 * 내 정보 수정 응답 DTO
 *
 * 수정된 사용자 정보를 반환합니다.
 */
export interface UserUpdateMyInfoResponse {
  /**
   * 유저 ID
   *
   * @example 1
   */
  id: number;

  /**
   * 유저 이메일
   *
   * @example "test@example.com"
   */
  email: string;

  /**
   * 유저 이름
   *
   * @example "홍길동"
   */
  name: string | null;

  /**
   * 유저 성별
   *
   * @example "male"
   */
  gender: string | null;

  /**
   * 유저 생년월일
   *
   * @example "2000-01-01"
   */
  birth: Date | null;

  /**
   * 유저 기본 주소
   *
   * @example "서울특별시 강남구 테헤란로 123"
   */
  address: string | null;

  /**
   * 유저 상세 주소
   *
   * @example "101동 202호"
   */
  detailAddress: string | null;

  /**
   * 유저 전화번호
   *
   * @example "010-1234-5678"
   */
  phoneNumber: string | null;
}