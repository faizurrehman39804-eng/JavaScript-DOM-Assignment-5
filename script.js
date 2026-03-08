const btnClick = document.getElementById("btnClick");

btnClick.addEventListener("click", function () {
  alert("Button Clickebel👍");
});

const btnDblClick = document.getElementById("btnDblClick");

btnDblClick.addEventListener("dblclick", function () {
  alert("Double Click 👍");
});


const btnChangeText = document.getElementById("btnChangeText");
const textPara = document.getElementById("textPara");

btnChangeText.addEventListener("click", function () {
  textPara.textContent = "Text Updated Successfully";
});


const btnBgChange = document.getElementById("btnBgChange");

btnBgChange.addEventListener("click", function () {
  document.body.style.backgroundColor = "lightgreen";
});



const liveInput = document.getElementById("liveInput");
const displayPara = document.getElementById("displayPara");

liveInput.addEventListener("input", function () {
  displayPara.textContent = liveInput.value;
});



const hoverBox = document.getElementById("hoverBox");

hoverBox.addEventListener("mouseenter", function () {
  hoverBox.style.backgroundColor = "orange";
});

hoverBox.addEventListener("mouseleave", function () {
  hoverBox.style.backgroundColor = "lightblue";
});