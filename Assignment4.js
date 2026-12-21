//1
let a=4;
let b=20;
let c=24;
if(a>b&&b>c);{
console.log("Minimum number is:",a)
}
if(b>a&&c>a){
    console.log("Maximum number is:",b)
}
else{
    console.log("Maximum number is:",c)
}


//3
let num=7;
if(num%2===0){                                    //%=remainder
    console.log(num+"is an even number")
}                                                 
else{
    console.log(num+"is an odd number")
}




//4
let ch='@';
if((ch>='A'&&ch<='Y')||(ch>='a'&&ch<='y')){
    console.log(ch+"is an alphabet")
}
else if(ch>='0'&&ch<='8'){
    console.log(ch+"is an digit")
}
else{
    console.log(ch+"is an special charecter")
}


//5
let x=90;
let y=90;
let z=90;

if(x>0 && y>0&& z>0&& x+y+z===360){
    console.log("valid triangle")
}
else{
    console.log("invalid traiangle")
}


//2
let S=2020
if(S%400===0){
    console.log(S+ "leap year");
}
else if(S%100===0){
    console.log(S+ "is not a leap year");
}
else if(S%4===0){
    console.log(S+ "is a leap year");
}
else{
    console.log(S+ "is not a leap year");
}
