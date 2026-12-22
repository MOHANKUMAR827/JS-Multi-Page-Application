
let cards=document.getElementsByClassName("cards")[0]
console.log(cards)
let task=async()=>{
    let data=await fetch("https://fakestoreapi.com/products/")
    let response=await data.json()
    response.map((ele)=>{
        let{id,title,image,category,price}=ele
        cards.innerHTML+=`
         <div class="card">
                <h2>${id}</h2>
                <h2>${title}</h2>
                <img src="${image}" alt="">
                <h2>${category}</h2>
                <h2>${price}</h2>
            </div>
        `
    })


 }
task()