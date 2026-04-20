function multiplyStrings(num1, num2) {
    let result = 0;
    let num1Len = num1.length;
    let num2Len = num2.length;
    let maxLen = Math.max(num1Len, num2Len);
    let num1Arr = new Array(maxLen + 1).fill(0);
    let num2Arr = new Array(maxLen + 1).fill(0);

    for (let i = num1Len - 1; i >= 0; i--) {
        num1Arr[i + 1] = parseInt(num1[i]);
    }

    for (let i = num2Len - 1; i >= 0; i--) {
        num2Arr[i + 1] = parseInt(num2[i]);
    }

    for (let i = 0; i <= maxLen; i++) {
        for (let j = 0; j <= maxLen; j++) {
            result += num1Arr[i] * num2Arr[j];
        }
    }

    let resultStr = '';
    while (result > 0) {
        resultStr = (result % 10).toString() + resultStr;
        result = Math.floor(result / 10);
    }

    return resultStr;
}

console.log(multiplyStrings('123', '456')); // 56088
console.log(multiplyStrings('12345', '67890')); // 838102050
