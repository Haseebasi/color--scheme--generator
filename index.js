const seedColor =document.getElementById("seed")
const colorScheme = document.getElementById("color-scheme")
document.getElementById("submit-btn").addEventListener("click",(e)=>{
e.preventDefault()
fetch(`https://www.thecolorapi.com/scheme?hex=${seedColor.value.slice(1).toLowerCase()}&format=json&mode=${colorScheme.value.toLowerCase()}&count=5`)
.then(res=>res.json())
.then(data=>{
    console.log(data)
    for(let i=0;i<5;i++){
        document.getElementById(`color${i+1}`).style.backgroundColor=data.colors[i].hex.value
        document.getElementById(`color${i+1}-name`).textContent=data.colors[i].hex.value
    }
})
})