const btnRef = document.getElementById("btn-click");
const divRef = document.getElementById("counter");

btnRef.addEventListener("click", () => {
  divRef.innerHTML = Number(divRef.innerHTML) + 1;
});

const paraRef = document.getElementById("para");
paraRef.addEventListener("mouseleave", (e) => {
  console.log(e);
  alert("leave");
});

paraRef.addEventListener("onclick", (e) => {
  alert(e);
  alert("leave");
});
setTimeout(() => {
  console.log("after 5 seconds");
}, 5000);

let btn1=document.querySelector("#btn1");
btn1.onclick=()=>{
  console.log("btn1 was clicked");
  let a=25;
  a++;
  console.log(a);
};
let div=document.querySelector("div");
div.onmouseover=()=>{
  console.log("you are inside div");
};
async function getWeather() {
try{

 const divRef = document.querySelector("#weather");
  const cityInputRef = document.querySelector("#cityName");
  const cityName = cityInputRef.value;

  const res = await axios.get(
    `https://p2pclouds.ujjkhp.railway.app/v1/learn/weather?city=${cityName}`
  );
  divRef.innerHTML=res.data.current.feelslike_c;
  console.log(res);

}catch(err){
 alert("somethinig went wrong");
}
}
async function getquerryanswer() {
try{

 const divRef = document.querySelector("#weather");
  const querryinputRef = document.querySelector("#querry");
  const querry = querryinputRef.value;

  const res = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`,{
    "contents": [
      {
        "parts": [
          {
            text:"An Expert swimer!Excuses for other querris:";
          }
          {
            text: querry,
          },
        ],
      },
    ],
  },
{
  headers:{
  
  "Content-Type":"application/json",
  "X-goog-api-key":""
},
},
 );
 const answer=res.data.candidates[0].content.parts[0].text;
 divRef.innerHTML=answer;
  divRef.innerHTML=res.data.current.feelslike_c;
  console.log(res);

}catch(err){
 alert("somethinig went wrong");
}
}










