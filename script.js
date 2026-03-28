let input = document.getElementById("str")
let go = document.querySelector("#Go")
let leng = document.querySelector("#len")
let lr = document.querySelector("#lower")
let tw = document.querySelector("#ttl_wrds")
let conson = document.querySelector("#cons")
let upr = document.querySelector("#upr")
let mdlChar = document.querySelector("#mdl_char ")
let Vowel = document.querySelector("#vowel")
let Camel = document.querySelector("#camel")
let digits = document.querySelector("#dig")

go.addEventListener("click",()=>{
    leng.innerHTML = `Length is : ${input.value.length}`;
    lr.innerHTML = "Lower case: "+input.value.toLowerCase();
    upr.innerHTML = `Upper case : ${input.value.toUpperCase()}`;
})

go.addEventListener("click",()=>{
    let str = input.value.trim().toLowerCase()
    let vowel = 0;
    let cons = 0;
    for(let i=0;i<str.length;i++)
    {
        let ch = str[i]
        if(ch >= 'a' && ch <= 'z')
        {
            if("aeiou".includes(ch))
            {
                vowel++
            }
            else
            {
                cons++
            }
        }   
    }
    Vowel.innerHTML = "Vowels count: "+vowel;
    conson.innerHTML = "Consonants count: "+cons; 
})
go.addEventListener("click",()=>{
    let mid = input.value.length
    if(mid % 2 == 0)
    {
        mdlChar.innerHTML = "Middle character: "+input.value.slice((mid/2)-1,(mid/2)+1)
    }
    else
    {
        mdlChar.innerHTML = "Middle char: "+input.value.charAt(mid/2)
    }
})

// go.addEventListener("click",()=>{
//     let str = input.value.trim();               
//     const words = str.split(/\s+/).filter(Boolean); 
//     tw.innerHTML = "Total words: " + words.length;
// })

go.addEventListener("click",()=>{
    let str = input.value.trim()
    let count = 0;
    let words = str.split(" ")
    for(let i=0;i<words.length;i++)
    {
        count++
    }
    tw.innerHTML = "Total words: "+count
})

// go.addEventListener("click",()=>{
//     let str = input.value.trim()    
//     let words = str.split(" ")
//     for(let i=0;i<words.length;i++)
//     {
//         words[i] = words[i].charAt(0).toUpperCase()+words[i].slice(1).toLowerCase()
//     }
//     let final =  words.join("");
//     final = final.charAt(0).toLowerCase()+final.slice(1)
//     Camel.innerHTML ="Camel Case: "+ final
// })

go.addEventListener("click",()=>{
    let str = (input.value).trim()
    let x  = str.split(' ')
    let word = x[0].toLowerCase()
    for(let i = 1;i < x.length;i++)
    {
        let y = x[i]
        word += y[0].toUpperCase() + y.slice(1).toLowerCase()
    }
    Camel.innerHTML = `CamelCase : ${word}`
})

go.addEventListener("click",()=>{
    let str = input.value.trim()
    let digitsCount = 0;
    for(let i=0;i<str.length;i++)
    {
        if(str[i] >= 0 && str[i] <= 9)
        {
            digitsCount++
        }
    }
    digits.innerHTML = "Digits count: "+digitsCount
})