// console.log("Hello, World");
// console.log(1 + 20);
// console.log([1, 2, 3]);
// console.table([
//   { 과목: "HTML", 점수: 90 },
//   { 과목: "python", 점수: 80 },
//   { 과목: "DB", 점수: 96 },
// ]);

// var age = 30; 현재는 사용하지 않는 문법

// const name = "킴칸트"; // 상수
// let score = 80; // 변수
// score = score + 15;

// console.log(score);

// name = "김도연";

// 자료형

let age = 30;

console.log(typeof 20);
console.log(typeof "hello");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof age);
console.log(typeof null); // null은 원시값, 초기 버그
console.log(typeof 10n); // bigint
console.log(typeof [1, 2, 3]); // object
console.log(typeof { a: 1 }); // object

console.clear();

let coures = "수영기초";
const week = 3;
console.log("강좌: " + coures);
console.log(`강좌: ${coures}, ${week}주`);
coures = "Tenise Basic";
console.log(
  coures.length,
  coures.toUpperCase(), // 대문자로
  coures.toLocaleLowerCase(), // 소문자로
  coures.includes("Basic"), //  하나의 단어라도 있으면 ture 없으면 false 로 나옴
);

console.log("3" + 4); // 문자열 뒤 숫자를 문자열로 34로 나옴
console.log("3" * 4); // 왜 이러는진 모르지만 곱하기는 숫자로 생각하나? 12가 됨
// console.log(Number("3") * 4);
console.log(Number("a3") * 4); //  NaN (not a number)
console.clear(); // () 이것도 약간 필수인가봄?

// 연산자
console.log(1 == "1"); // "1" 숫자로 형을 변환한 후에 비교연산 : true
console.log(1 === "1"); // 자료형까지 비교 (이 연산자만 사용한다.) === 쓰기를 바란다고 하심.

// false => 0
console.log(0 == false); // true

// 나머지 연산(Moduler) %
console.log(10 % 3);

// 거듭제곱
console.log(2 ** 10); // 2^10 = 1024

// zero div
console.log(10 / 0);

// 조건문
const score2 = 87;

let grade;

if (score2 >= 90) {
  grade = "A";
} else if (score2 >= 80) {
  grade = "B";
} else {
  grade = "C";
}
console.log(`${score2}점은 ${grade}등급`); // ()점은 ()등급

// switch

const day = "월";

switch (day) {
  case "토":
  case "일":
    console.log("주말");
    break;
  default:
    console.log("평일");
} // 이 구조를 이해하라 함

console.clear();
// 삼항 연산자

const age2 = 21;

const label = age2 >= 20 ? "성인" : "미성년";
console.log(label);

// 논리 연산자
const isMember = true,
  hasCoupon = false;
// && = AND
console.log(isMember && hasCoupon); // AND false
// || = OR
console.log(isMember || hasCoupon); // OR ture
// ! = NOT
console.log(!isMember); // NOT false

console.clear();

// 반복문
/** 
for (초기시작값; 종료조건; 증감){
    // 반복 로직

}
*/

let a = 1;

// a++; // 후위 증가 : 증가 전의 값을 사용하고 a에 1을 더함
// ++a; // 전위 증가 : a에 1을 더하고 증가한 값을 사용

console.log(a++); // 1 출력, a++로 인해 a의 값은 2가 됨
console.log(a); // 이미 a의 값이 2로 바뀌었으므로 2 출력

let b = 1;

console.log(++b); // b에 1을 더한 후 2 출력 (b = 2)
console.log(--b); // b에서 1을 뺀 후 1 출력 (b = 1)

// a--; // 후위 감소 : 감소 전의 값을 사용하고 a에서 1을 뺌
// --a; // 전위 감소 : a에서 1을 빼고 감소한 값을 사용

// i : 0, 1, 2, 3, 4
// 5회 반복
for (let i = 0; i < 5; i++) {
  console.log(`${i + 1} 번째 반복`);
}

// while (조건) <= 조건이 true 인 동안 계속 반복
let amount = 1000;
let months = 0;

while (amount < 10000) {
  amount = amount * 1.1;
  // months++;

  if (++months === 12) break;
}

console.log(`${months}개월 뒤에 ${Math.round(amount)}원이 됩니다.`);

// 배열에서 값을 하나씩
const fruits = ["사과", "바나나", "귤"];
for (const fruit of fruits) {
  console.log(fruit);
}

const score3 = [72, 95, 88, 64, 91];
let sum = 0;
let max = score3[0]; // 72

for (const s of score3) {
  sum += s; // sum = sum +s;
  if (s > max) max = s; // 1줄로 처리가 가능
}
// 평균(), 최고()
console.log(`평균${sum / score3.length}, 최고${max}`);

console.clear();

// break, continue
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) continue; // 짝수는 건너뛴다.
  if (i > 7) break;

  console.log(i);
}

// 구구단 for 2번 반복 1단 ~ 9단 내가 한겅
for (let i = 1; i <= 9; i++) {
  for (let j = 1; j <= 9; j++) {
    console.log(`${i}x${j}=${i * j}`);
  }
}

// // 튜터님 방식
// for (let dan = 1; dan < 10; dan++) {
//   let line = "";
//   for (let n = 1; n <= 9; n++) {
//     line += ` ${dan}x${n}=${dan * n}`;
//   }
//   console.log(line);
// }
