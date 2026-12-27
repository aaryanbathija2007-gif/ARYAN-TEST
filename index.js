// 6ffe174d43a1b641391a6f7b

async function convertCurr()
{
    let inputtype=document.getElementById("inputcurr").value
    let outputtype=document.getElementById("outputcurr").value
    let amount=document.getElementById("amount").value
    let response= await fetch("https://v6.exchangerate-api.com/v6/6ffe174d43a1b641391a6f7b/pair/"+inputtype+"/"+outputtype+"/"+amount)
    const value=await response.json()
    let result = document.getElementById("result")
    result.textContent=value.conversion_result
   
}