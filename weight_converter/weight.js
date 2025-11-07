w=document.getElementById("inp");
txtt=document.getElementById("final");
w.addEventListener("input", ()=>{
    weight=w.value;
    if(weight==="")
        txtt.innerText="";
       
    if (isNaN(weight)){
        txtt.innerText="";
        alert("Must input numbers");
        w.value="";
        return;
    }

    else{
    
        inpound=weight*0.454;
        txtt.innerText=inpound.toFixed(2)+"kg";

    }

});
