export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestTransfer1wonInput {
	/** 계좌번호(숫자 8~16자리, 하이픈·공백 없이) */
	account_num?: string;
	/** 은행 코드[은행코드 조회] API에서 조회 가능 */
	bank_code?: string;
	/** 은행명[은행코드 조회] API에서 조회된 이름으로 입력 */
	bank_name?: string;
	/** 같은 송금을 두 번 하지 않게 하는 요청 키(영문·숫자와 `- _ . :`, 1~80자)인증 1건마다 새 값을 넣고, 응답을 받지 못해 다시 부를 때는 같은 값을 그대로 넣습니다. */
	idempotency_key?: string;
}
/** 1원 인증 요청 */
export function requestTransfer1won(input: RequestTransfer1wonInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	requestTransfer1won(input: RequestTransfer1wonInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestTransfer1won;
export default main;
