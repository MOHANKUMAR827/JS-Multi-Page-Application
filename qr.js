let input=document.getElementsByTagName("input")[0]
let button=document.getElementsByTagName("button")[0]
let image=document.getElementsByTagName("img")[0]
image.style.display="none"


button.addEventListener(("click"),()=>{
    if(input.value.length<1){
        alert("please enter a value")
    }
    else{
        if(isNaN(input.value)){
            alert("please enter number")
        }
        else{
            image.style.display="block"
            image.src=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${input.value}`
            input.value=""
            setTimeout(()=>{
                image.style.display="none"
            },5000)
        }
    }

})

