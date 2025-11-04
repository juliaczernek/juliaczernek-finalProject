document.addEventListener("DOMContentLoaded", function(){
    const IO = new AdafruitIO("user", "key");

    const temperature = "temperature";
    const temperatureValue = document.getElementById("temperature-value");
    const water = "water";
    const waterValue = document.getElementById("water-value");
    const light = "light";
    const lightValue = document.getElementById("light-value");


    // initially null untill the data is received
    let currentTemp = null;
    let currentWater = null;
    let currentLight = null;


    function temperatureData(){
        IO.getData(temperature, function({json}) {
            if (Array.isArray(json)&&json.length>0){
                let latest=json[0];
                let tValue=latest.value;
                // I had an error here because the value was processed as a string and I missed that - it was resolved using claude
                currentTemp = parseFloat(tValue);
                // also here I found better solution with claude to display only two digits after coma than I found using a website with java's syntax
                temperatureValue.textContent=`${parseFloat(tValue).toFixed(2)} °C`;
                updateStatus();
            }else{
                temperatureValue.textContent="--°C"
            }

        });
    }
    temperatureData();
    setInterval(temperatureData, 5000);


    function waterData(){
        IO.getData(water, function({json}) {
            if (Array.isArray(json)&&json.length>0){
                let latest=json[0];
                let wValue=latest.value;
                currentWater = parseFloat(wValue);
                waterValue.textContent=`${parseFloat(wValue).toFixed(2)} %`;
                updateStatus();
            }else{
                waterValue.textContent="--%"
            }

        });
    }
    waterData();
    setInterval(waterData, 5000);    


    function lightData(){
        IO.getData(light, function({json}){
            if (Array.isArray(json)&&json.length>0){
                let latest=json[0];
                let lValue=latest.value;
                currentLight = parseFloat(lValue);
                lightValue.textContent=`${lValue} lm`;
                updateStatus();
            }else{
                lightValue.textContent="--lm"
            }
        });
    }
    lightData();
    setInterval(lightData, 5000);


    function updateStatus(){
        const statusIcon = document.getElementById("status-icon");
        const statusText = document.getElementById("status-text");

        const minTemp = 18;
        const maxTemp = 25;
        const minWater = 20; 
        const minLight = 200;
        const maxLight = 1000;

        // in the code below I used claude only to find a command that would allow me to set an icon - .setAttribute. 
        // I was looking for an equivalent of .textContent for icons
        if (currentTemp !== null && currentWater !== null && currentLight !== null) {
            if (currentWater < minWater){
                statusIcon.setAttribute("data-lucide", "droplet");
                statusText.textContent = "Water the plant!";
                lucide.createIcons();
            }else if(currentTemp > maxTemp){
                statusIcon.setAttribute('data-lucide',"thermometer-sun");
                statusText.textContent = "Too hot!";
                lucide.createIcons();
            }else if (currentTemp < minTemp) {
                statusIcon.setAttribute('data-lucide',"thermometer-snowflake");
                statusText.textContent = "Too cold!";
                lucide.createIcons();
            }else if(currentLight < minLight){
                statusIcon.setAttribute("data-lucide", "sun-medium");
                statusText.textContent = "Too dark!";
                lucide.createIcons();
                statusIcon.setAttribute("data-lucide", "sun-dim");
                statusText.textContent = "Too bright!";
                lucide.createIcons();
            }else if(currentLight > maxLight){
                statusIcon.setAttribute("data-lucide", "sun-medium");
                statusText.textContent = "Too dark!";
                lucide.createIcons();
            }else {
                statusIcon.setAttribute("data-lucide", "circle-check");
                statusText.textContent = "All good!";
                lucide.createIcons();
            }
        }
    }
    updateStatus();
    setInterval(updateStatus, 5000);
});