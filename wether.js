API_KEY='073c05e078371bc620eb0bfc91701eec'

var input=document.getElementById('input')
var city=document.getElementById('city')
var temp=document.getElementById('temperature')
var error=document.getElementById('error')
var condition=document.getElementById('condition')
var wind=document.getElementById('wind')
const weatherfn=async(city)=>{
API=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
let weatherobj= await fetch(API)
 let weatherdata=weatherobj.json()
 
 return weatherdata
 
}
 async function callweather(){
    try{
        city.innerHTML = "";
        temp.innerHTML = "";
        condition.innerHTML = "";
        wind.innerHTML = "";
        error.innerHTML = "⏳ Loading...";
        

        weatherfn(input.value)
.then((response)=>{console.log(response)
    if(response.cod==200){
city.innerHTML='City🌆:'+response.name
temp.innerHTML='Temperature🌡️:'+response.main.temp+'°C'
condition.innerHTML='Condition☁️:'+response.weather[0].main
wind.innerHTML='Wind Speed💨:'+response.wind.speed+'Km|hr'
input.value=''
error.innerHTML = "";
    }else{
        error.innerHTML="⚠️city not found"
        city.innerHTML=''
        temp.innerHTML=''
        condition.innerHTML=''
        wind.innerHTML=''
        input.value=''
    }
    

})
    }catch(err){
        console.log(err)
       
    }


}
input.addEventListener("input", () => {
    city.innerHTML = "City🌆:";
    temp.innerHTML = "Temperature🌡️:";
    condition.innerHTML = "Condition☁️:";
    wind.innerHTML = "Wind Speed💨:";
    error.innerHTML = "";
});


