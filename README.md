# korean-transfer-1won — 1원 인증 계좌 소유 확인 (Korean 1 won account ownership verification)

[![npm](https://img.shields.io/npm/v/korean-transfer-1won.svg)](https://www.npmjs.com/package/korean-transfer-1won) [![license](https://img.shields.io/npm/l/korean-transfer-1won.svg)](LICENSE)

**1원을 보내 계좌 소유를 확인하는 1원 인증 Node.js 라이브러리.** Verify Korean bank account ownership with a 1 won transfer.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won) · [개발가이드](https://apick.app/dev_guide/transfer_1won?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-transfer-1won
```

```js
const { requestTransfer1won } = require('korean-transfer-1won');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestTransfer1won({ account_num: '12345678901234', bank_code: '004' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestTransfer1won({ account_num: '12345678901234', bank_code: '004' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**1원 인증 요청** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/transfer_1won/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"account_num":"12345678901234","bank_code":"004"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/transfer_1won \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"account_num":"12345678901234","bank_code":"004"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [1원 인증 요청 개발가이드](https://apick.app/dev_guide/transfer_1won?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-transfer-1won` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-transfer-1won').requestTransfer1won({'account_num':'12345678901234','bank_code':'004'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { requestTransfer1won } = require('korean-transfer-1won');

const result = await requestTransfer1won({ account_num: '12345678901234', bank_code: '004' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestTransfer1won()` | 1원 인증 요청 | 60P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestTransfer1won(input, options?)` — 1원 인증 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `account_num` | string | 선택 | 계좌번호(숫자 8~16자리, 하이픈·공백 없이) |
| `bank_code` | string | 선택 | 은행 코드[은행코드 조회] API에서 조회 가능 |
| `bank_name` | string | 선택 | 은행명[은행코드 조회] API에서 조회된 이름으로 입력 |
| `idempotency_key` | string | 선택 | 같은 송금을 두 번 하지 않게 하는 요청 키(영문·숫자와 `- _ . :`, 1~80자)인증 1건마다 새 값을 넣고, 응답을 받지 못해 다시 부를 때는 같은 값을 그대로 넣습니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**같은 요청을 여러 번 보내도 되나요?**

idempotency_key 를 같은 값으로 보내면 같은 요청으로 처리됩니다. 재시도 때 사용하세요.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

**먼저 요금 없이 확인할 수 있나요?**

`{ test: true }` 옵션으로 요금 없는 고정 응답을 받아 연동을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-account-holder | [npm](https://www.npmjs.com/package/korean-account-holder) | [GitHub](https://github.com/lead788/korean-account-holder) |
| korean-name-rrn-verify | [npm](https://www.npmjs.com/package/korean-name-rrn-verify) | [GitHub](https://github.com/lead788/korean-name-rrn-verify) |

## 링크

- [개발가이드](https://apick.app/dev_guide/transfer_1won?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-transfer-1won)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
