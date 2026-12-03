// 호이스팅(hoisting)
// var: 호이스팅 undefined
console.log(a);
var a = "전역변수";

// 2. let / const : 호이스팅되고 초기화 안됨
let bb = 20;
console.log(bb); // Error 발생

// 3. Function : 함수 전체가 호이스팅 된다. 정상 실행
getData();
function getData() {
  console.log("Data...");
}

// 4. Arrow Function : Hoisting 불가
const login = () => {
  console.log("로그인 성공");
};
login();

// return;
// 함수 Function
/** 
 function 함수명 (파라메타명, ...)
 {
    
 return 반환값;
 }
 
 */
function getWeatherData() {
  const b = "오늘 날씨";
  if (true) {
    const c = "if문 내에서 선언된 변수";
    console.log(b);
    console.log(c);
  }
}

getWeatherData();
console.clear();

// 함수 파라메터
function add(a, b) {
  let sum = a + b;
  return sum; // add로 리턴 return a + b
}

let result = add(10, 20);
console.log(result);

console.log(add(5, 2));

// 함수 표현식

const sub = function (a, b) {
  return a - b;
};

console.log("뺄셈 연산 : 함수표현식", sub(10, 5));

// 화살표 함수 (Arrow Function)
const mul = (a, b) => a * b;
console.log("화살표 함수:", mul(33, 22));


// 기본값
function login2(userId = "guest") {
  console.log(userId, "로그인 성공했습니다.");
}

login2("zack");
login2();

function diveide(a, b) {
  if (b === 0) return null;
  return a / b;
}

// null 병합 연산자 ??
// () ?? () 왼쪽이 null 이면 오른쪽을 반환
console.log(diveide(55, 0) ?? "0으로 나눌수 없습니다.");


//==================================================================
// 콜백 함수 (Callback Function)
// 함수를 파라메터로 전달

function repeat(time, action) {
  for (let i = 0; i < time; i++) {
    action(i);
  }
}
// repeat (5, 함수) 이해해야한담..
repeat(5, (n) => console.log(`${n}번째 실행`));


function actionFunc(n) {
  console.log(`${n}번째 실행`);

}

// repeat(10, actionFunc);
// actionFunc(10);

console.clear();

// ====================================================================
// 배열
const fruits = ["사과", "바나나"];
console.log(fruits);

fruits.push("포도"); // Array 에 마지막에 추가
console.log(fruits);

fruits.unshift("딸기") // Array 맨 앞에 추가
console.log(fruits);
console.log(fruits.length, fruits[2], fruits.at(-1));
// indexOf("검색할 값") 없는 경우 -1 이 리턴
console.log(fruits.indexOf("사과"));
console.log(fruits.indexOf("키위"));
// includes("검색값") 있으면 true 없으면 false
console.log(fruits.includes("바나나"));
console.log(fruits.includes("두리안"));

// slice(start, end): 지정한 범위의 요소를 복사하여 새로운 배열로 반환
// 시작 인덱스 포함, 종료 인덱스 제외
// 원본 배열은 변경하지 않음
const copyArray = fruits.slice(1, 3); // 인덱스 1, 2의 요소를 반환
console.log(copyArray); // 사과 바나나만 보여줌

console.clear();
//==================================================================
//객체

const user = {
  name: "김도연",
  age: 30,
  skills: ["HTML", "Javascript", "DB"]
};

// 값 -> JSON 문자열 변경
const jsonStr = JSON.stringify(user);
console.log(jsonStr);

// JSON 문자열을 => 객체(object) : parse (역직렬화 Deserialize) 
const backObj = JSON.parse(jsonStr);
console.log(backObj.name, backObj.age, backObj.skills[1]);

return;

console.log(user.name, user.age, user.skills[0]);

// 없는 key 추가
user.email = "asdf@aaa.com";  // 추가
user.age = 55;                // 수정
delete user.email;            // 삭제 

user.skills.push("TS");       // 객체의 배열속성에 추가       

console.log(user.skills);

const products = [
  { name: "키보드", price: 3000, stack: 3 },
  { name: "마우스", price: 5000, stack: 0 },
  { name: "모니터", price: 15000, stack: 10 },
];

let total = 0;
const soldOut = [];

for (const p of products) {
  total += p.price * p.stack;
  if (p.stack === 0) soldOut.push(p.name);
};
// toLocaleString(): 지역 설정에 맞게 숫자를 문자열로 변환
// 한국 기준 천 단위마다 쉼표(,) 표시
console.log(`재고 금액 합계: ${total.toLocaleString()}원`);
console.log(`품절 상품: ${soldOut}`);