/**
 * Data Types
 * 
 * 여섯개의 Primitive Type과
 * 한개의 오브젝트 타입이었다.
 * 
 * 1) Number (숫자)
 * 2) String (문자열)
 * 3) Boolean (불리언)
 * 4) undefined (언디파인드)
 * 5) null (널)
 * 6) Symbol (심볼)
 * 
 * 7) Object (객체)
 *    Function
 *    Array
 *    Object
 */

/**
 * Number 타입
 */
const age = 32;
const temparture = -10;
const pi = 3.14;

console.log(typeof age); // number
console.log(typeof temparture); // number
console.log(typeof pi); // number
console.log(`---------------------------`);

const infinity = Infinity;
const negativeInfinity = -Infinity;

console.log(typeof infinity); // number
console.log(typeof negativeInfinity); // number
console.log(`---------------------------`);

/**
 * String 타입
 */
const codeFetory = '"코"드팩토리';
console.log(codeFetory); // "코"드팩토리
console.log(typeof codeFetory); // string

const ive = "'아이브'안유진";
console.log(typeof ive); // string
