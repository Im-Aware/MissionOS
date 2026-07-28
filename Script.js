
function updateTime() {
        var currentTime = new Date().toLocaleTimeString();
        var timeText = document.querySelector("#timeElement");
        timeText.innerHTML = currentTime;
    }
    setInterval(updateTime, 1000);

//welcome block 

dragElement(document.getElementById("mydiv"));

function dragElement(elmnt) {
  var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  if (document.getElementById(elmnt.id + "header")) {
    document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
  } else {
    elmnt.onmousedown = dragMouseDown;
  }

  function dragMouseDown(e) {
    e = e || window.event;
    e.preventDefault();
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    document.onmousemove = elementDrag;
  }
  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
    elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
  }

  function closeDragElement() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}
function initializeWindow(elementName) {
var screen = document.querySelector("#" + elementName)
addWindowTapHandling(screen)
makeClosable(elementName)
dragElement(screen)
if(elementName != "welcome") {
initializeIcon(elementName)  
}
}


//app 1 window functionality


var selectedIcon = undefined

dragElement(document.getElementById("reports"));

function dragElement(elmnt) {
  var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  if (document.getElementById(elmnt.id + "header")) {
    document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
  } else {
    elmnt.onmousedown = dragMouseDown;
  }

  function dragMouseDown(e) {
    e = e || window.event;
    e.preventDefault();
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    document.onmousemove = elementDrag;
  }
  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
    elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
  }

  function closeDragElement() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}
function initializeWindow(elementName) {
var screen = document.querySelector("#" + elementName)
addWindowTapHandling(screen)
makeClosable(elementName)
dragElement(screen)
if(elementName != "welcome") {
initializeIcon(elementName)  
}
}



var reportsscreen = document.querySelector("#reports")

function closeWindow(element) {
  element.style.display = "none"
}
reportsScreenClose = document.querySelector("#reportsclose")

reportsScreenClose.addEventListener("click", function() {
  closeWindow(reportsscreen);
});

function openWindow(element) {
  element.style.display = "block"}

reportsScreenOpen = document.querySelector("#reportsopen")

reportsScreenOpen.addEventListener("click", function() {
  openWindow(reportsscreen)});



//Move to front

var biggestIndex = 1;

function addWindowTapHandling(element) 
{
  element.addEventListener("mousedown", () =>
    handleWindowTap(element))
}

function handleWindowTap(element) {
  biggestIndex++;  // Increment biggestIndex by 1
  element.style.zIndex = biggestIndex;

  function openWindow(element) {
  element.style.display = "flex";
  biggestIndex++;  // Increment biggestIndex by 1
  element.style.zIndex = biggestIndex;
}

function initializeWindow(reports) {
  var screen = document.querySelector("#" + reports)
  addWindowTapHandling(screen)
  makeClosable(reports)
  dragElement(screen)
}}
function initializeWindow(mydiv) {
  var screen = document.querySelector("#" + mydiv)
  addWindowTapHandling(screen)
  makeClosable(mydiv)
  dragElement(screen)
}

//Actual Reports Content