let count = 0;

function increase() {
  count++;
  document.getElementById("count").textContent = count;
}

function resetCount() {
  count = 0;
  document.getElementById("count").textContent = count;
}

function updateTime() {
  const now = new Date();
  document.getElementById("time").textContent = now.toLocaleTimeString();
}

setInterval(updateTime, 1000);
updateTime();

document.getElementById("year").textContent = new Date().getFullYear();