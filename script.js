var a=12;
var b="name";
var c;
console.log(c);
console.log(a==1);
console.log(a==12);
console.log(a/b);
console.log(typeof a);
console.log(typeof b);



var total=Number(prompt("Какая сумма вашей покупки?"));

if (total>999){
    console.log("Размер скидки: 15%")
} else if(total>499){
    console.log("Размер скидки: 10%")
} else if(total>99){
    console.log("Размер скидки: 5%")
} else{
    console.log("Размер скидки: 0%")
}
