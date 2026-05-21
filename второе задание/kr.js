let testInput = prompt("Введите баллы за тест (0–50):");
let hwInput = prompt("Введите баллы за домашнее задание (0–30):");
let attendInput = prompt("Введите баллы за посещаемость (0–20):");

let testScore = Number(testInput);
let hwScore = Number(hwInput);
let attendScore = Number(attendInput);
if (
    isNaN(testScore) || isNaN(hwScore) || isNaN(attendScore) ||
    testScore < 0 || hwScore < 0 || attendScore < 0 ||
    testScore > 50 || hwScore > 30 || attendScore > 20
) {
    alert("Ошибка: введены некорректные данные. Проверьте, что все значения — это числа в допустимых диапазонах.");
} else {
    let totalScore = testScore + hwScore + attendScore;
    let grade = "";
    if (totalScore >= 90) {
        grade = "Отлично";
    } else if (totalScore >= 75) {
        grade = "Хорошо";
    } else if (totalScore >= 60) {
        grade = "Удовлетворительно";
    } else {
        grade = "Неудовлетворительно";
    }

    alert(`Общий балл: ${totalScore} из 100\nОценка: ${grade}`);
    
    console.log("Общий балл: " + totalScore);
    console.log("Итоговая Оценка: " + grade);
}


