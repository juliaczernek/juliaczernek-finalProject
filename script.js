document.addEventListener("DOMContentLoaded", function(){
    const IO = new AdafruitIO("julia_czernek", "aio_PgSw93mg6vjJ3pZ6XzqNNBmb7LvH");

    const temperature = "temperature";
    const temperatureValue = document.getElementById("temperature-value");
    const water = "water";
    const waterValue = document.getElementById("water-value");


    function temperatureData(){
        IO.getData(temperature, function({json}) {
            if (Array.isArray(json)&&json.length>0){
                let latest=json[0];
                let tValue=latest.value;
                temperatureValue.textContent=`${tValue} °C`;
            }else{
                temperatureValue.textContent="--°C"
            }

        });
    }
    temperatureData();
    setInterval(temperatureData, 30000);


    function waterData(){
        IO.getData(water, function({json}) {
            if (Array.isArray(json)&&json.length>0){
                let latest=json[0];
                let wValue=latest.value;
                waterValue.textContent=`${wValue} %`;
            }else{
                waterValue.textContent="--%"
            }

        });
    }
    waterData();
    setInterval(waterData, 30000);    
});