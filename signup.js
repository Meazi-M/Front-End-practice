function buttonfun(){
    fn=document.getElementById("FN").value.trim();
    ln=document.getElementById("LN").value.trim();
    email=document.getElementById("email").value.trim();
    password=document.getElementById("PW").value.trim();
    ConfirmP=document.getElementById("CPW").value.trim();
    checkbox=document.getElementById("CB");
   
    if (fn==="" || ln===""|| email===""|| password===""||ConfirmP===""){
        //alert("please fill the whole form first");
        txtt=document.getElementById("alertmessage");
        txtt.innerText="please fill the whole form first";
    }
    else if(password!=ConfirmP){
        txtt=document.getElementById("alertmessage");
        txtt.innerText="password doesnt match0";
    }
    else if (checkbox.checked){
        //alert("signup sucessful");
         txtt=document.getElementById("alertmessage");
          txtt.innerText="signup sucessful";
         
          
    }
    else {
         txtt=document.getElementById("alertmessage");
         txtt.innerText="make sure you agree with the terms and policies";f
       // alert("make sure you agree with the terms and policies");
       
       
    }
}
   

