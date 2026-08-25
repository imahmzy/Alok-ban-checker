const form=document.getElementById("checkerForm");
const phone=document.getElementById("phone");
const result=document.getElementById("result");
const resultIcon=document.getElementById("resultIcon");
const resultTitle=document.getElementById("resultTitle");
const resultText=document.getElementById("resultText");

form.addEventListener("submit",e=>{
  e.preventDefault();
  const digits=phone.value.replace(/\D/g,"");
  if(digits.length<7){
    show("unknown","?","Unable to Determine","Please enter a valid international phone number.");
    return;
  }

  const reports=JSON.parse(localStorage.getItem("waReports")||"{}");
  const status=reports[digits];

  if(status==="banned") show("reported","!","Reported as Banned","This number has been reported as banned.");
  else if(status==="unknown") show("unknown","?","Unable to Determine","We couldn't reliably determine the current status.");
  else show("success","✓","Not Confirmed Banned","No ban has been confirmed for this number.");
});

function show(type,icon,title,text){
  result.className="result "+type;
  resultIcon.textContent=icon;
  resultTitle.textContent=title;
  resultText.textContent=text;
}
