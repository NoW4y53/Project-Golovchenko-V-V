
document.addEventListener("DOMContentLoaded", function () {

const stepButtons = document.querySelectorAll(".booking-steps button");
const sections = document.querySelectorAll(".booking-content");
const programInputs = document.querySelectorAll('input[name="program"]');
const trainerInputs = document.querySelectorAll('input[name="trainer"]');

const programNames = {
demo: "Разбор демки",
individual: "Индивидуальная тренировка",
group: "Групповая тренировка",
joint: "Совместная игра"
};

let currentStep = 1;
let highestStep = 1;
let selectedDate = null;
let selectedTime = null;

const today = new Date();
today.setHours(0, 0, 0, 0);

const minDate = new Date(today);
minDate.setDate(minDate.getDate() + 3);

let calendarYear = minDate.getFullYear();
let calendarMonth = minDate.getMonth();

function showStep(step) {
if (step < 1 || step > highestStep) {
return;
}

currentStep = step;

sections.forEach(function (section) {
section.classList.add("d-none");
});

document.getElementById("step-" + step).classList.remove("d-none");

stepButtons.forEach(function (button) {
button.classList.toggle("active", Number(button.dataset.step) === step);
});

if (step === 2) {
updateSelectedPrograms();
}

if (step === 3) {
renderCalendar();
}
}

function updateSelectedPrograms() {
const selected = Array.from(programInputs)
.filter(function (input) {
return input.checked;
})
.map(function (input) {
return programNames[input.value];
});

document.getElementById("selected-programs-text").textContent = selected.join(", ");
}

stepButtons.forEach(function (button) {
button.addEventListener("click", function () {
showStep(Number(button.dataset.step));
});
});

document.getElementById("next-step").addEventListener("click", function () {
const selected = Array.from(programInputs).some(function (input) {
return input.checked;
});

if (!selected) {
alert("Выберите хотя бы одну программу");
return;
}

highestStep = Math.max(highestStep, 2);
showStep(2);
});

document.getElementById("next-trainer").addEventListener("click", function () {
const selectedTrainer = Array.from(trainerInputs).find(function (input) {
return input.checked;
});

if (!selectedTrainer) {
alert("Выберите тренера");
return;
}

highestStep = Math.max(highestStep, 3);
showStep(3);
});

function formatDate(date) {
const year = date.getFullYear();
const month = String(date.getMonth() + 1).padStart(2, "0");
const day = String(date.getDate()).padStart(2, "0");
return year + "-" + month + "-" + day;
}

function renderCalendar() {
const monthTitle = document.getElementById("calendar-month");
const calendarDays = document.getElementById("calendar-days");

const monthName = new Date(calendarYear, calendarMonth, 1)
.toLocaleDateString("ru-RU", {
month: "long",
year: "numeric"
});

monthTitle.textContent = monthName.charAt(0).toUpperCase() + monthName.slice(1);

calendarDays.innerHTML = "";

const firstDay = new Date(calendarYear, calendarMonth, 1);
const daysCount = new Date(calendarYear, calendarMonth + 1, 0).getDate();
const offset = (firstDay.getDay() + 6) % 7;

for (let i = 0; i < offset; i++) {
const empty = document.createElement("span");
empty.className = "calendar-day empty";
calendarDays.appendChild(empty);
}

for (let day = 1; day <= daysCount; day++) {
const date = new Date(calendarYear, calendarMonth, day);
const dateString = formatDate(date);

const button = document.createElement("button");
button.type = "button";
button.className = "calendar-day";
button.textContent = day;
button.setAttribute("aria-label", date.toLocaleDateString("ru-RU"));

if (date < minDate) {
button.disabled = true;
}

if (selectedDate === dateString) {
button.classList.add("selected");
}

button.addEventListener("click", function () {
selectedDate = dateString;
selectedTime = null;

document.querySelectorAll(".time-button").forEach(function (timeButton) {
timeButton.classList.remove("selected");
});

renderCalendar();
});

calendarDays.appendChild(button);
}

const previousMonth = document.getElementById("prev-month");
const currentMonthStart = new Date(calendarYear, calendarMonth, 1);
const minimumMonthStart = new Date(minDate.getFullYear(), minDate.getMonth(), 1);

previousMonth.disabled = currentMonthStart <= minimumMonthStart;
}

document.getElementById("prev-month").addEventListener("click", function () {
calendarMonth--;

if (calendarMonth < 0) {
calendarMonth = 11;
calendarYear--;
}

renderCalendar();
});

document.getElementById("next-month").addEventListener("click", function () {
calendarMonth++;

if (calendarMonth > 11) {
calendarMonth = 0;
calendarYear++;
}

renderCalendar();
});

document.querySelectorAll(".time-button").forEach(function (button) {
button.addEventListener("click", function () {
if (!selectedDate) {
alert("Сначала выберите дату");
return;
}

selectedTime = button.dataset.time;

document.querySelectorAll(".time-button").forEach(function (item) {
item.classList.remove("selected");
});

button.classList.add("selected");
});
});

document.getElementById("next-date").addEventListener("click", function () {
if (!selectedDate || !selectedTime) {
alert("Выберите дату и время тренировки");
return;
}

highestStep = Math.max(highestStep, 4);
showStep(4);
});

const paymentSelect = document.getElementById("payment-method");

paymentSelect.addEventListener("change", function () {
document.querySelectorAll(".payment-details").forEach(function (element) {
element.classList.add("d-none");
});

if (paymentSelect.value) {
document.getElementById("payment-" + paymentSelect.value).classList.remove("d-none");
}
});

document.getElementById("finish-booking").addEventListener("click", function () {
if (!paymentSelect.value) {
alert("Выберите способ оплаты");
return;
}

if (paymentSelect.value === "card") {
const cardNumber = document.getElementById("card-number").value.trim();
const cardExpiry = document.getElementById("card-expiry").value.trim();
const cardCvv = document.getElementById("card-cvv").value.trim();

if (!cardNumber || !cardExpiry || !cardCvv) {
alert("Заполните демонстрационную форму карты");
return;
}
}

document.getElementById("booking-form").classList.add("d-none");
document.getElementById("booking-success").classList.remove("d-none");

window.scrollTo({
top: 0,
behavior: "smooth"
});
});

renderCalendar();
showStep(1);

});
