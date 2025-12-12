//chap 1
// 1
alert("Welcome to JavaScript!");

// 2
var name = prompt("Enter your name:");
alert("Your name is: " + name);

// 3
var color = prompt("Enter your favorite color:");
alert("Your favorite color is: " + color);

//chap 2
// 1
var firstName = "Ali";
var lastName = "Khan";
alert(firstName + " " + lastName);

// 2
var city = "Karachi";
alert("You live in " + city);

// 3
var hobby = "Cricket";
alert("Your hobby is: " + hobby);

//chap 3
// 1
var num1 = 5;
var num2 = 7;
alert(num1 + num2);

// 2
var marks = 55;
if (marks >= 50) {
  alert("Pass");
} else {
  alert("Fail");
}

// 3
var age = 20;
if (age > 18) {
  alert("You are above 18");
}

//chap 4
// 1 Legal
var myName = "Ali";
var age1 = 20;
var user_city = "Lahore";
alert("Legal variable names created");

// 2 Illegal (commented this because now it'll not show any error in the code)
// var 1name = "Ali";
// var user-name = "Khan";
// var var = 5;
alert("Illegal variable names cannot be used");

// 3
var names = ["myName", "age1", "user_city"];
alert(names);

//chap 5
// 1
var a = 10;
var b = 5;
alert(a + b);
alert(a - b);

// 2
alert(a * b);
alert(a / b);
alert(a % b);

// 3
var x = 9;
x++;
alert(x);

//chap 6
// 1
var n = 10;
n++;
n--;
alert(n);

// 2
var y = 5;
y += 3; // 8
y -= 2; // 6
alert(y);

// 3
var z = 4;
z *= 2; // 8
z /= 2; // 4
alert(z);

//chap 7
// 1
var result = (2 + 3) * 4;
alert(result);

// 2
var aa = 5;
var bb = 3;
var cc = 2;
alert(aa + bb * cc - 1);

// 3
var r = (2 + (3 * 4)) - (6 / 2);
alert(r);

//chap 8
var fn = "Ali";
var ln = "Raza";
alert(fn + " " + ln);

var userCity = "Karachi";
alert("Welcome from " + userCity);

var msg = "Hello " + fn + ln + " from " + userCity;
alert(msg);

//chap 9
var c = prompt("Favorite color?");
alert("Your favorite color is " + c);

var a = prompt("Enter age:");
alert("Your age is " + a);

var fruit = prompt("Favorite fruit?");
alert(fruit);

//chap 10
var n = 12;
if (n > 10)
     alert("Number is greater than 10");

var m = 60;
if (m >= 50) 
    alert("Pass");

var age = 15;
if (age < 18) 
    alert("Minor");

//chap 11
var x = 10;
var y = 5;
alert(x > y);

if (x == y)
     alert("Equal");
else
     alert("Not equal");
alert(x <= y);

//chap 12
var marks = 85;
if (marks >= 90) 
    alert("A");
else if (marks >= 70) 
    alert("B");
else
     alert("C");

var age = 14;
if (age < 12) 
    alert("Child");
else if (age < 18)
     alert("Teen");
else 
    alert("Adult");

var temp = 30;
if (temp > 35) 
    alert("Hot");
else if (temp > 20) 
    alert("Warm");
else
     alert("Cold");

//chap 13
var n = 4;
if (n > 0 && n % 2 == 0) 
    alert("Positive and Even");

var marks = 80;
if (marks >= 50 && marks <= 100) 
    alert("Valid Marks");

var num = 15;
if (num % 3 == 0 && num % 5 == 0) 
    alert("Divisible");

//chap 14
var age = 20;
var hasID = true;

if (age >= 18) {
  if (hasID) 
    alert("Allowed");
  else 
    alert("Not Allowed");
}

var n = 8;
if (n > 0) {
  if (n % 2 == 0) 
    alert("Positive Even");
}

var marks = 60;
var extraCredit = true;
if (marks >= 50) {
  if (extraCredit)
     alert("Pass with Extra Credit");
}

//chap 15
var fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
alert(fruits);

var nums = [10, 20, 30, 40];
alert(nums[0]);
alert(nums[nums.length - 1]);

var colors = ["Red", "Blue", "Green"];
alert(colors);

//chap 16
var f = ["Apple", "Banana"];
f.push("Mango");
alert(f);

f.pop();
alert(f);

f.unshift("Orange");
f.shift();
alert(f);

//chap 17var arr = ["A", "B", "C"];
arr.splice(1, 0, "X");
alert(arr);

arr.splice(2, 1);
alert(arr);

var part = arr.slice(0, 2);
alert(part);

//chap 18
for (var i = 1; i <= 5; i++)
     alert(i);

var a = ["A", "B", "C"];
for (var i = 0; i < a.length; i++) 
    alert(a[i]);

for (var i = 1; i <= 10; i++)
  if (i % 2 !== 0) 
    alert(i);

//chap 19
var arr = [2, 4, -1, 5];
for (var i = 0; i < arr.length; i++) {
  if (arr[i] < 0)
     break;
  alert(arr[i]);
}

var nums = [1, 3, 6, 7];
var flag = false;
for (var i = 0; i < nums.length; i++) {
  if (nums[i] % 2 == 0) 
    flag = true;
}
alert(flag);

var list = [10, 20, 60, 5];
for (var i = 0; i < list.length; i++) {
  if (list[i] > 50) 
    break;
  alert(list[i]);
}


//chap 20
for (var i = 1; i <= 3; i++) {
  for (var j = 1; j <= 10; j++) {
    alert(i + " x " + j + " = " + (i * j));
  }
}

var arr2d = [[1,2],[3,4]];
for (var i = 0; i < arr2d.length; i++) {
  for (var j = 0; j < arr2d[i].length; j++) {
    alert(arr2d[i][j]);
  }
}

var a1 = [1,2];
var a2 = [3,4];
for (var i = 0; i < a1.length; i++)
  for (var j = 0; j < a2.length; j++)
    alert(a1[i] + a2[j]);

//chap 21
var t = "hello";
alert(t.toUpperCase());

alert("WORLD".toLowerCase());

var str = "javascript";
alert(str.charAt(0).toUpperCase() + str.slice(1));

//chap 22
var s = "Hello";
alert(s.length);
alert(s.slice(0, 3));
alert(s.slice(s.length - 3));

//chap 23
var txt = "Hello world";
alert(txt.indexOf("world"));

alert(txt.lastIndexOf("l"));

alert(txt.includes("Hello"));

//chap 24
var word = "Apple";
alert(word.charAt(2));

alert(word.charAt(word.length - 1));

alert(word.charAt(Math.floor(word.length / 2)));

//chap 25
var t = "I like apples";
alert(t.replace("apples", "mangoes"));
alert("banana".replaceAll("a", "o"));
alert("hello world world".replace("world", "JS"));



