let name = '진한';

function sayHi() {
  return '안녕, ' + name;   // 이 함수는 name 변수를 기억 (클로저)
}

name = '승진';              // 함수를 만든 뒤에 값을 바꿈

console.log(sayHi());      // ?