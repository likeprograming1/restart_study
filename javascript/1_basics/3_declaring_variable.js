/**
 * Variable 선언하기
 * 
 * 1) var - 더 이상 쓰지 않는다.
 * 2) let
 * 3) const
 */

var name = '코드팩토리';
console.log(name);

var age = 32;
console.log(age);

let ive = '아이브';
console.log(ive);

/**
 * let과 var로 선언하면
 * 값을 추후 변경 할 수 있다.
 */

ive = '안유진';
console.log(ive);

const newJeans = '뉴진스';
console.log(newJeans);

// newJeans = '코드팩토리'; const 는 값이 변경이 안된다.

/**
 * 선언과 할당
 * 1) 변수를 선언하는 것
 * 2) 할당 : 값을 선언하지 않으면 undefined가 할당 된 다.
 */
var name;
console.log(name);

let girlFriend;
console.log(girlFriend);

const girlFriend2;
