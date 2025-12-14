function updateClock() {
  const today = new Date();
  let h = today.getHours();
  let m = today.getMinutes();
  let s = today.getSeconds();
  m = newDate(m);
  s = newDate(s);
  document.getElementById('txt').innerHTML =  h + ":" + m + ":" + s;
  setTimeout(updateClock, 1000);
}

function newDate(i) {
  if (i < 10) {i = "0" + i}; 
  return i;
}

const today = new Date();
const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const dayName = days[today.getDay()];
document.getElementById('txt2').innerHTML = dayName;





