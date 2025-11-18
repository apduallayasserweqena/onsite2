//function addnumber(){
   // let frist=parseFloat(document.getElementById(num1).value);
   // let tow=parseFloat(document.getElementById(num2).value);
   // let sum = frist + tow ;
//document.getElementById('result').innerText = "الناتج" +  sum ;
//}
function addnumber(){
    var num1 = parseFloat(document.getElementById('num1').value);
    var num2 = parseFloat(document.getElementById('num2').value);
    var result = num1 + num2 ;
document.getElementById('result').innerText = "result" + result ;
}

