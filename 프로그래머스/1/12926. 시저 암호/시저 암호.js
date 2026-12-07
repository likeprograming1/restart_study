function englishIndex(sIndex, engLen, num)
{
    if (sIndex + num > engLen)
            return sIndex - engLen + num - 1;
    return sIndex + num;
}

function solution(s, n) {
    const smallEng = 'abcdefghijklmnopqrstuvwxyz';
    const largeEng = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const engLength = smallEng.length - 1;
    let index = 0;
    let answer = '';
    for(let i = 0; i < s.length; i++)
    {
        if (s[index] >= 'a' && s[index] <= 'z')
        {
            let searchIndex = smallEng.indexOf(s[index]);
            answer += smallEng[englishIndex(searchIndex, engLength, n)];
        }
        else if (s[index] >= 'A' && s[index] <= 'Z')
        {
            let searchIndex = largeEng.indexOf(s[index]);
            answer += largeEng[englishIndex(searchIndex, engLength, n)];
        }
        else
            answer += s[index];
        index++;
    }
    return answer;
}