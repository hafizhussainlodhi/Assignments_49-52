// // =============================================
// // Chapter 31-34: DATE METHODS
// // =============================================

// Q1 🔶- current date/time ka object banao
document.writeln("-----------------Q1-----------------<br>");

// 1) Current date & time ka object
var now = new Date();
document.writeln("Today is Date: " + now.toLocaleString() + "<br>");

// Q2 🔶- Show current month in words
document.writeln("-----------------Q2-----------------<br>");

// Step 1: Current date ka object banao
var now = new Date();

// Step 2: Months ka ek array banao (0 = January ... 11 = December)
var months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

// Step 3: getMonth() se current month ka index number lo (0-11)

var currentMonth = months[now.getMonth()];

// Step 5: Alert box me month ka naam show karo
alert("Month name in words: " + currentMonth);

// Q3 -🔶Show current day in words 3 letters
document.writeln("-----------------Q3-----------------<br>");

// Step 1: Current date ka object banao
var now = new Date();

// Step 2: days ka ek array banao (0 = sun ... 6 = sat)
var days = ["Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
];

// Step 3: getday() se current day ka index number lo (0-6)
var dayIndex = days[now.getDay()];


// start ke 3 letter nikale ga
var shortDay = dayIndex.slice(0, 3);

// Step 5: Alert box me day ka naam show karo
alert("Today is: " + shortDay);


// Q4 -🔶 Show "It’s Fun day" if today is Saturday or Sunday
document.writeln("-----------------Q4-----------------<br>");

var now = new Date();

var days = ["Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
];

var dayIndex = now.getDay();

if (dayIndex == 0 || dayIndex == 6) {
    alert("It,s fun day")
}
else {
    alert("Today is: " + days[dayIndex])
}

// Q5:🔶 First or Last days of the month
document.writeln("-----------------Q5-----------------<br>");

// Current date lena
var now = new Date();

// Date number nikalna (1–31)
var date = now.getDate();

// Condition check karna
if (date < 16) {
    alert("First fifteen days of the month");
} else {
    alert("Last days of the month");
}

//Q6:🔶 Minutes since Jan 1, 1970
document.writeln("-----------------Q6-----------------<br>");
// Step 1: Current date ka object banao
var now = new Date();

// Step 2: Milliseconds since Jan 1, 1970 nikalna
var milliseconds = now.getTime();

// Step 3: Milliseconds ko minutes me convert karna
var minutes = Math.floor(milliseconds / (1000 * 60));

// Step 4: Result show karna
alert("Minutes since midnight, Jan 1, 1970: " + minutes);
document.writeln("Minutes since midnight, Jan 1, 1970: " + minutes + "<br>");


// Q7:🔶 AM ya PM check karna
document.writeln("-----------------Q7-----------------<br>");

// step 1: Current date ka object banao
var now = new Date();

// step 2: Current hour ka object nikalna
var hour = now.getHours();

// Coundition check karna
if (hour < 12) {
    alert("Its, AM")
}

else {
    alert("Its, PM")
}

// Q8:🔶 Last day of the last month of 2020
document.writeln("-----------------Q8-----------------<br>");
// Step 1: Last date of December 2020 ka object banao
var laterDate = new Date(2020, 11, 31);

// Step 2: Alert box me show karo
alert("Later Date: " + laterDate);

// Q9:🔶 Days since 1st Ramadan (June 18, 2015)
document.writeln("-----------------Q9-----------------<br>");
// Step 1: Fixed date (1st Ramadan 2015)
var ramadanDate = new Date("June 18, 2015");

// Step 2: Current date
var now = new Date();

// Step 3: Milliseconds ka difference
var diffMilliseconds = now.getTime() - ramadanDate.getTime();

// Step 4: Milliseconds ko days me convert karna
var diffDays = Math.floor(diffMilliseconds / (1000 * 60 * 60 * 24));

// Step 5: Result show karna
alert(diffDays + " days have passed since 1st Ramadan, 2015");

// Q10:🔶 Seconds elapsed between Jan 1, 2015 and now
document.writeln("-----------------Q10-----------------<br>");

// Step 1: Beginning of 2015
var begin2015 = new Date("January 1, 2015");

// Step 2: Current date (reference date)
var now = new Date();

// Step 3: Milliseconds ka difference
var diffMilliseconds = now.getTime() - begin2015.getTime();

// Step 4: Milliseconds ko seconds me convert karna
var diffSeconds = Math.floor(diffMilliseconds / 1000);

// Step 5: Result show karna
document.write("Seconds elapsed since beginning of 2015: " + diffSeconds);


// Q11:🔶 Add 1 hour to current date
document.writeln("-----------------Q11-----------------<br>");
// Step 1: Current date & time ka object
var now = new Date();

// Step 2: Current hour nikalna
var currentHour = now.getHours();
console.log("Current Hour: " + currentHour);

// Step 3: Ek ghanta aage karna
now.setHours(currentHour + 1);

// Step 4: Result show karna
document.write("Date object after adding 1 hour: " + now);

// Q12:🔶 Date reset to 100 years back
document.writeln("-----------------Q12-----------------<br>");

// Step 1: Current date & time ka object
var now = new Date();

// Step 2: Current year nikalenge.
var currentYear = now.getFullYear()

// Step 3: 100 years back jana
now.setFullYear(currentYear - 100);

// Step 4: Result show karna
alert("Date 100 years back: " + now);


// Q13:🔶 User se uski age puchho aur uska birth year calculate karke show karo.
document.writeln("-----------------Q13-----------------<br>");

//Step 1: user se puchna uski age
var age = prompt("Enter your age");

// Step 2: Current year nikalenge.
var currentYear = new Date().getFullYear();

//step 3: Birth Year calculate karna
var birthYear = currentYear - age;

//step 4: Result show karna
document.writeln("Your age is: " + age + "<br>");
document.writeln("Your birth year is : " + birthYear + "<br>");


// Q14 -🔶 K-Electric Bill (step-by-step, with validation & 2-decimal formatting)

// Step 1: Customer Name (prompt with fallback)
var customerName = prompt("Enter Customer Name:");
if (!customerName) customerName = "Customer";

// Step 2: Current Month (from Date)
var months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];
var currentMonth = months[new Date().getMonth()];

// Step 3: Number of units (prompt + validation)
var unitsInput = prompt("Enter number of units consumed:");
var numberOfUnits = parseFloat(unitsInput);
if (isNaN(numberOfUnits) || numberOfUnits < 0) {
    numberOfUnits = 0;
}

// Step 4: Charges per unit (prompt + validation, default to 16)
var chargesInput = prompt("Enter charges per unit (PKR):", "16");
var chargesPerUnit = parseFloat(chargesInput);
if (isNaN(chargesPerUnit) || chargesPerUnit < 0) {
    chargesPerUnit = 16;
}

// Step 5: Calculate Net Amount (numeric)
var netAmount = numberOfUnits * chargesPerUnit;

// Step 6: Late Payment Surcharge and Gross Amount
var latePaymentSurcharge = 350; // example fixed surcharge
var grossAmount = netAmount + latePaymentSurcharge;

// Step 7: Format numbers to 2 decimal places for display
var netDisplay = netAmount.toFixed(2);
var chargesDisplay = chargesPerUnit.toFixed(2);
var surchargeDisplay = latePaymentSurcharge.toFixed(2);
var grossDisplay = grossAmount.toFixed(2);

// Step 8: Show nicely in browser (simple table-like formatting)
document.write("<h2>K-Electric Bill</h2>");
document.write("<p><strong>Customer Name:</strong> " + customerName + "</p>");
document.write("<p><strong>Month:</strong> " + currentMonth + "</p>");
document.write("<hr>"); 

document.write("<p><strong>Number of units:</strong> " + numberOfUnits + "</p>");
document.write("<p><strong>Charges per unit (PKR):</strong> " + chargesDisplay + "</p>");
document.write("<hr>");

document.write("<p><strong>Net Amount Payable (within Due Date):</strong> PKR " + netDisplay + "</p>");
document.write("<p><strong>Late Payment Surcharge:</strong> PKR " + surchargeDisplay + "</p>");
document.write("<p><strong>Gross Amount Payable (after Due Date):</strong> PKR " + grossDisplay + "</p>");
document.write("<hr>");
document.write("<small>Note: All amounts are rounded to 2 decimal places.</small>");






// // Step 1: Customer name (hardcode ya prompt se)
// var userName = prompt('Enter Customer Name:');

// // Step 2: Current date ka object
// var now = new Date();

// // Step 3: Month ka array
// var months = [
//     "January", "February", "March", "April", "May", "June",
//     "July", "August", "September", "October", "November", "December"
// ];

// // Step 4: Current month nikalna
// var currentMonth = months[now.getMonth()];

// //Step 5 — Units aur charges lena (input validation)
// var userInput = promt("Enter number of units consumed:")
// var numberOfUnit = parseFloat(userInput)







// document.write("<h2>K-Electric Bill</h2>");
// document.write("Customer Name: " + userName + "<br>");
// document.write("Current Month: " + currentMonth + "<br>");
