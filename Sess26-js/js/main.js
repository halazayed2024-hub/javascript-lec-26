/* *
  / \
  /\
 array
 It's a set of known values ordered based on their index 
 can store different data types elements like numbers strings and objectsj
 ex:
 const food = ["koshary","ma7shy",
 "makrona bashmel","frawala","paneh"];
 document.getElementById("demo").innerHtml = food.toString();
   result: koshary,ma7shy,makrona bashmel,frawala,paneh 

   ///////////
Diffrence betw local scope & Global scope
Global:
outside any block or function + you can access it from anywhere
ex:
 let x = 10; // global variable
 function showX() 
 { console.log(x); }
  showX(); 
 result: 10
///
Local scope 
when a varible is known only inside the function inside a specific pracets
+ can't use it outside that function
ex: 
 function exam() {
  let a = 5;   // local variable
  console.log(a); }
exam(); 
result: 5

  //////////
Escape character 
a symbol used to insert characters into string that would be impossible to type directly
 the escape character is  backslash \
 strings must be written with quotes
 ex:
 let text = "He said \"Hi\" to me.";
console.log(text);

 ///////
shallow and deep copy
shallow

  var x = [1,2,3];
  var z = x;
  x[1] = 20;  //if u changed the x the z is still changed
  console.log("my x is",x);
  console.log("my z is",z);

deep
if u changed anything nothing will change
  var x = [1,2,3];
  var z = [...x]; //spread oprator + //independnt 
  x[1] = 20;  
  console.log("my x is",x);
  console.log("my z is",z);

*/

