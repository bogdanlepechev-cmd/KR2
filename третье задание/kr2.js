var numbers = [5, 12, 8, 130, 44, 2, 9];
var sum = 0;
var max = numbers[0];
var min = numbers[0];

console.log("Числа больше 10:");

for (var i = 0; i < numbers.length; i++) {
    var num = numbers[i];

    if (num > 10) {
        console.log(num);
    }
    sum += num;

    if (num > max) {
        max = num;
    }
    if (num < min) {
        min = num;
    }
}
console.log("Сумма всех чисел массива: " + sum);
console.log("Минимальное число: " + min);
console.log("Максимальное число: " + max);
