// 예외처리
// try catch finally

function parseUser(text) {
  try {
    return JSON.parse(text); // 텍스트를 JSON 객체를 반환
  } catch (error) {
    console.log("읽기 실패", error.name);
    return null;
  } finally {
    // 반드시 작업을 하고 가야한다
    console.log("JSON 파싱 작업 종료");
  }
}

console.log(parseUser('{"name": "김칸트"}'));
console.log(parseUser('{name: "홍길동"}'));
console.clear();
// Error Raise : 에러 생성
// 출금 (잔액, 출금요청금액)
function withdraw(balance, amount) {
  // 잔액보다 출금요청금액이 큰 경우
  if (amount > balance)
    throw new Error(`잔액이 부족합니다. (잔액: ${balance}원)`);
}

try {
  withdraw(10000, 20000);
} catch (error) {
  console.log("실패:", error.message);
}
console.clear();

// 배열 스프레드
const nums = [1, 2, 3];
// nums 를 토탈안에
const total = [...nums, 4, 5]; // [1, 2, 3, 4, 5]

console.log(total);

// 객체 스프레드
const settings = { theme: "dark", fontSize: 16 };

const globalSettings = { ...settings, fontFmaily: "nanum gothic" };

console.log(globalSettings);

console.clear();
// ? : 조건이 참이면 앞의 값, 거짓이면 뒤의 값
// ?? 왼쪽 값이 null 또는 undefined이면 오른쪽 값
const user = { name: "김칸트", age: 23, level: 11 };

console.log(user.skill?.image); //에러 대신에 undefined
// console.log(user.getLevel());
console.log(user.getLevel?.()); // 없는 메서드도 안전하게.. 이런 방식이 있다..

console.clear();
// ?? 널 병합연산자
// A ?? B; // A 가 Null 이면 B, A가 Null 이 아니면 A

console.log(user.level ?? 50); // 10
console.log(user.nickname ?? "익명사용자");
