// let button = document.getElementById("myid");
// console.dir(button);

// let heding=document.getElementsByClassName("myclass");
// console.dir(heding);
// console.log(heding);
// let para=document.getElementsByTagName("p");
// console.dir(para);

// let firstele=document.querySelector(".myclass");//1st element
// console.dir(firstele);

// let allele=document.querySelectorAll("myclass");//all elements
// console.dir(allele);
 

// let firstele=document.querySelector("#myid");//1st element
// console.dir(firstele);
 
// let div=document.querySelector("div");
// console.dir(div);
// let heding=document.querySelector("h1"); 

// //QS-1
// let h2=document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText=h2.innerText+"ABC";

//QS-1

let divs=document.querySelectorAll(".box");
let idx=1;
for(div of divs){
    div.innerText=`new unique value ${idx}`;
    idx++;
}
 
// divs[0].innerText="new unique value 1";
// divs[1].innerText="new unique value 2";
// divs[2].innerText="new unique value 3";