let fname=document.getElementsByTagName("input")[0]

let lname=document.getElementsByTagName("input")[1]

let contact=document.getElementsByTagName("input")[2]

let email=document.getElementsByTagName("input")[3]

let address=document.getElementsByTagName("input")[4]
let button=document.getElementsByTagName("button")[0]
let full=document.getElementsByTagName("h1")[0]
let con=document.getElementsByTagName("h1")[1]
let mail=document.getElementsByTagName("h1")[2]
let add=document.getElementsByTagName("h1")[3]
let card=document.getElementsByClassName("card")[0]
card.style.display="none"

button.addEventListener("click",()=>{
    if(fname.value==""|| lname.value==""||email.value==""||address.value==""||contact.value==""){
        alert("please enter a value")
    }
    else if(contact.value.length!=10){
        alert("valid phone number enter")
    
    }
    else{
    card.style.display="block"
    full.innerText=fname.value+lname.value
    con.innerText=contact.value
    mail.innerText=email.value
    add.innerText=address.value
    setTimeout(()=>{
        card.style.display="none"

    },500000)


    }

})
