function solution(a, b) {
    let res = 0;
    let min = Math.min(a, b);
    let max = Math.max(a, b);
    for (let i = min; i < max + 1; i++)
        res += i;
    return res;
}