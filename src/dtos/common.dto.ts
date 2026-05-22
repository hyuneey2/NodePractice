/**
 * 에러 응답 DTO
 *
 * API 요청 처리 중 에러가 발생했을 때 반환하는 응답 형식입니다.
 */
export interface ErrorResponse {
  /**
   * 에러 메시지
   *
   * @example "잘못된 요청입니다."
   */
  message: string;
}