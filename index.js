// console.log(window)
// let setTiId=setTimeout(function(){
//     console.log("Hello")
// },1000)
// clearTimeout(setTiId)
// setTimeout(function(){
//     clearTimeout(setTiId)
//     console.log("cleared TimeOut")
// },2000)
// let interId= setInterval(function(){
//     console.log("hello world")
// },3000)

// setTimeout(function(){
//     clearInterval(interId)
//     console.log("Interval Cleared")
// },5000)

//alert("Hello")

// console.log(document)
// console.log(document.getElementsByTagName("h1")[0])
// console.dir(document.getElementsByTagName("h1")[0])
// console.dir(document)
// console.log(document.documentElement)
// console.log(document.body)
// console.log(document.head)
// console.log([...document.getElementsByTagName("h1")])
// console.log(Array.from(document.getElementsByTagName("h1")))
// console.log(document.getElementsByTagName("p"))
// console.log(document.getElementsByClassName("nour"))
 const headin2=document.getElementById("primary-heading")
// headin2.style.fontSize="100px"
// console.log(document.querySelector(".pragraph.pragraph-1"))
// console.log(document.querySelectorAll(".pragraph.pragraph-1"))
// console.log(Array.from(document.querySelectorAll(".pragraph.pragraph-1")))
// console.log(document.querySelectorAll("*"))
// const heading1 = document.querySelector("*")
// heading1.style.color="blue"
// heading1.style.backgroundColor="white"
// console.dir(heading1)
// //heading1.textContent="mohamed ali"
// heading1.classList.add("nour")
// heading1.classList.add("ali")

// console.log(heading1.classList)
// heading1.classList.remove("ali")
// console.log(heading1.classList)

// if(heading1.classList.contains("ali")){
//     heading1.classList.remove("ali")
// }
// else{
//     heading1.classList.add("ali")
// }
// console.log(heading1.classList)
// heading1.classList.toggle("nour")
// console.log(heading1.classList)
// console.log(heading1.querySelector("h1").childNodes)
// console.log(heading1.querySelector("h1").children)
// heading1.innerHTML="<h5>Ahmed Nour</h5>"
// headin2.previousElementSibling.style.color="blue"
const buttonElemect = document.querySelector("button")
console.dir(buttonElemect)
buttonElemect.onclick=function(){
    alert("Hello")
}
 const originalColor=headin2.style.color
headin2.onmouseenter=function(){
 headin2.style.color="red"
}

headin2.onmouseleave=function(){
 headin2.style.color=originalColor
}
