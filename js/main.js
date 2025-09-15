var searchBtn=document.querySelector('#searchBtn');
var searchInput=document.querySelector('#searchInput');
var weather =[]
var x =[];
var day2;
var monthName2;
var y=[];
async function getMeal(city){
    try{
        var response = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=c9d4a11f6b42407688c175328251409&q=${city}&days=3`);

    var data = await response.json()
    weather=data;

    loop=weather.forecast.forecastday.length
    console.log("data", weather); 
    for(var i=0;i<3;i++){
      var date =new Date(`${weather.forecast.forecastday[i].date}`);
      var sgl=date.toLocaleDateString("EG", { weekday: "long" });
      x.push(sgl);
    }
    var date2 =new Date(`${weather.forecast.forecastday[0].date}`);
    let monthName = date2.toLocaleDateString("EG", { month: "long" });
    monthName2=monthName;
    var day = date2.getDate();
    day2=day;
    
      displayWeather();

    }catch(e){
        console.log(e);
        getMeal('cairo')
    }finally{
        console.log("Done");
    }
}
getMeal('cairo')
searchBtn.addEventListener('click',function(e){
    getMeal(searchInput.value);
})
function searchb(){
  getMeal(searchInput.value);
}



function displayWeather(){
    document.querySelector('.row').innerHTML=`
        <div class="col-lg-4">
      <div class="content ">
        <div class="conTop d-flex justify-content-between px-2 py-1 b2" style="background-color: rgb(50,53,68);">
    <span>${x[0]}</span>
    <span>${day2}${monthName2}</span>
  </div>
  <div class="conDown pt-4 ps-3 pb-4 b3" style="background-color: rgb(38,41,54);">
    <h4 class="fs-18 fw-normal">${weather.location.name}</h4>
    <p class="fw-bold fs-90 text-white">${weather.current.temp_c}<sup>o</sup>C</p>
    <img src=${weather.current.condition.icon} class="w-25" alt="">
    <p class="fw-normal fs-16" style="color: rgb(2, 145, 202);">${weather.current.condition.text}</p>
    <div class="det">
      <span class="fs-14"><img src="imgs/icon-umberella@2x.png" class="me-2" style="width: 6%;" alt="">20%</span>
    <span class="ms-4"><img src="imgs/icon-wind@2x.png" class="me-2" style="width: 6%;" alt="">18km/h</span>
    <span class="ms-4"><img src="imgs/icon-compass@2x.png" class="me-2" style="width: 6%;" alt="">East</span>
    </div>
  </div>
      </div>
    </div>

     <div class="col-lg-4" >
      <div class="content " style="height: 432px; background-color: rgb(50,53,68);">
        <div class="conTop text-center px-2 py-1" style="background-color: rgb(38,41,54);">
    <span >${x[1]}</span>
  </div>
  <div class="conDown pt-4 ps-3 pb-4 text-center">
    <img src=${weather.forecast.forecastday[1].day.condition.icon} style="width: 18%;" alt="">
    <p class="fw-bold fs-4 text-white">${weather.forecast.forecastday[1].day.maxtemp_c}<sup>o</sup>C</p>
    <small class="fw-normal fs-16" style="color: rgb(191, 193, 200);">${weather.forecast.forecastday[1].day.mintemp_c}<sup>o</sup></small>
    <p class="fw-normal fs-16" style="color: rgb(2, 145, 202);">${weather.forecast.forecastday[1].day.condition.text}</p>
  </div>
      </div>
    </div>
    <div class="col-lg-4">
      <div class="content rounded-end-3" style="height: 432px; background-color: rgb(38,41,54); ">
        <div class="conTop text-center px-2 py-1 b1"style="background-color: rgb(50,53,68);">
    <span >${x[2]}</span>
  </div>
  <div class="conDown pt-4 ps-3 pb-4 text-center">
    <img src=${weather.forecast.forecastday[2].day.condition.icon} style="width: 18%;" alt="">
    <p class="fw-bold fs-4 text-white">${weather.forecast.forecastday[2].day.maxtemp_c}<sup>o</sup>C</p>
    <small class="fw-normal fs-16" style="color: rgb(191, 193, 200);">${weather.forecast.forecastday[2].day.mintemp_c}<sup>o</sup></small>
    <p class="fw-normal fs-16" style="color: rgb(2, 145, 202);">${weather.forecast.forecastday[1].day.condition.text}</p>
  </div>
      </div>
    </div> 
        `
    }