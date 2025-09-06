console.log("hello world");
var a = 12;

console.log(a);
function start() {
  a = 14;
  a = 18;
  console.log("2nd time", a);
}

function stop() {
  var a = 14;
  a = 18;
  console.log("2nd time", a);
}

start();

console.log(a);
