function solution(n) {
    var res = 0;
    if (n === 0)
        return res;
    for (let i = 0; i <= n; i++)
    {
        if (n % i === 0)
            res += i;
    }
    return res;
}