//Функция для проверки длины строки

const checkStringLength = (string, checkLength) => string.length <= checkLength;

// Проверка
const testString = 'Проверка длины строки';
checkStringLength(testString, 10);

// Функция проверки на палиндром

const checkPalindrome = (string) => {
  const checkString = string.replaceAll(' ', '').toLowerCase();
  let compareString = '';
  for (let i = checkString.length - 1; i >= 0; i--) {
    compareString += checkString[i];
  }
  return checkString === compareString;
};

// Проверка
const palindrome = 'Шалаш';
checkPalindrome(palindrome);

// Фунция для извлечения цифр из строки

const stringToNumber = (string) => {
  const number = string.toString();
  let checkNumber = '';
  for (let i = 0; i < number.length; i++) {
    const currentNumber = parseInt(number[i], 10);
    if (!Number.isNaN(currentNumber)) {
      checkNumber += currentNumber;
    }
  }
  return parseInt(checkNumber,10);
};

// Проверка
const testStringToNumber = '1 кефир, 0.5 батона';
stringToNumber(testStringToNumber);

// Функиця проверки рабочего графика
/* eslint-disable */
const START_WORKDAY = '8:00';
const END_WORKkDAY = '17:30';
const START_MEETING = '14:00';
const MEETING_DURATION = 90;

const calculateHoursToMinutes = (string) => {
  let timeArray = [];
  timeArray = string.split(':').map(Number);
  return timeArray[0] * 60 + timeArray[1];
};

const checkTimes = (startWorkday, endWorkday, startMeeting, meetingDuration) => {
  const dayStart = calculateHoursToMinutes(startWorkday);
  const dayEnd = calculateHoursToMinutes(endWorkday);
  const meetingStart = calculateHoursToMinutes(startMeeting);

  return meetingStart + meetingDuration <= dayEnd && meetingStart >= dayStart;
};


// Проверка
// console.log(checkTimes(START_WORKDAY, END_WORKkDAY, START_MEETING, MEETING_DURATION));
// имяФункции('08:00', '17:30', '14:00', 90); // true
// имяФункции('8:0', '10:0', '8:0', 120);     // true
// имяФункции('08:00', '14:30', '14:00', 90); // false
// имяФункции('14:00', '17:30', '08:0', 90);  // false
// имяФункции('8:00', '17:30', '08:00', 900); // false
// console.log(checkTimes('08:00', '17:30', '14:00', 90));
// console.log(checkTimes('8:0', '10:0', '8:0', 120));
// console.log(checkTimes('08:00', '14:30', '14:00', 90));
// console.log(checkTimes('14:00', '17:30', '08:0', 90));
// console.log(checkTimes('8:00', '17:30', '08:00', 900));

/* eslint-enable */
