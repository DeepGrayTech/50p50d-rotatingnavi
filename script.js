// dom方法获得元素
const rotateCCW = document.getElementById("menu");
const rotateCW = document.getElementById("cl");
const targetCircle = document.querySelector(".circle");
const targetContent = document.querySelector(".content");
const targetNav = document.querySelector(".nav");
const targetHome = document.getElementById("home");
const targetAbout = document.getElementById("about");
const targetContact = document.getElementById("contact");

// 添加事件监听
// rotate circle CCW and button on circle
rotateCCW.addEventListener("click", function () {
  console.log("circle ccw");
  targetCircle.classList.remove("circle-CW-animation");
  targetCircle.classList.add("circle-CCW-animation");
});

//rotate content CCW
rotateCCW.addEventListener("click", function () {
  console.log("content ccw");
  targetContent.classList.remove("content-CW-animation");
  targetContent.classList.add("content-CCW-animation");
});

//rotate circle CW and button on circle
rotateCW.addEventListener("click", function () {
  console.log("circle-cw");
  targetCircle.classList.remove("cirlce-CCW-animation");
  targetCircle.classList.add("circle-CW-animation");
});

//rotate content CW and button on circle
rotateCW.addEventListener("click", function () {
  console.log("content-cw");
  targetContent.classList.remove("content-CCW-animation");
  targetContent.classList.add("content-CW-animation");
});

//nav move in animation
rotateCCW.addEventListener("click", function () {
  console.log("nav move in");
  targetHome.classList.remove("nav-move-out");
  targetHome.classList.add("nav-move-in-30");
});

rotateCCW.addEventListener("click", function () {
  console.log("nav move in");
  targetAbout.classList.remove("nav-move-out");
  targetAbout.classList.add("nav-move-in-40");
});

rotateCCW.addEventListener("click", function () {
  console.log("nav move in");
  targetContact.classList.remove("nav-move-out");
  targetContact.classList.add("nav-move-in-50");
});

//nav move out animation
//home
rotateCW.addEventListener("click", function () {
  targetHome.classList.add("nav-move-out");
});

//about
rotateCW.addEventListener("click", function () {
  targetAbout.classList.add("nav-move-out");
});

//contact
rotateCW.addEventListener("click", function () {
  targetContact.classList.add("nav-move-out");
});
