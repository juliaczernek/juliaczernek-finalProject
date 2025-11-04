
// the only way I used claude for this code was to resolve an error that I could not catch myself.
// The error was about not defined variables. I misspelled the variable's name and the digital feed's name 
// and claude helped me to notice that.

#include "config.h"

#include <DHT.h>
#include <DHT_U.h>

// light sensor
#define LIGHT_PIN A2
int lightValue=0;

// humidity/temperature sensor
#define DHTPIN 21
// humidity/temperature sensor object declaration
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);




// setting up the digital feeds
AdafruitIO_Feed *temperature = io.feed("temperature");
AdafruitIO_Feed *water = io.feed("water");
AdafruitIO_Feed *light = io.feed("light");



void setup() {

  Serial.begin(115200);
  // Start dht component
  dht.begin();

  pinMode(LIGHT_PIN, INPUT);
  while(! Serial);
  
  // connect to io.adafruit.com
  Serial.print("Connecting to Adafruit IO");
  io.connect();

  temperature->onMessage(handleMessage);
  water->onMessage(handleMessage);
  light->onMessage(handleMessage);

  while(io.status() < AIO_CONNECTED) {
    Serial.print(".");
    delay(500);
  }
  
  Serial.println();
  Serial.println(io.statusText());

  temperature->get();
  water->get();
  light->get();

}

void loop() {

  io.run();

  // humididty sensor:
  float tempValue = dht.readTemperature();
  float humidValue = dht.readHumidity();

  // Serial print the data
  Serial.print(" Temperature is : ");
  Serial.print(tempValue);
  temperature->save(tempValue);

  Serial.print("°C and humidity is : ");
  Serial.print(humidValue);
  Serial.println("%");
  water->save(humidValue);


  // light sensor:  
  lightValue=analogRead(LIGHT_PIN);
  Serial.print("Light is:");
  Serial.println(lightValue);
  light->save(lightValue);

  //delay
  delay(15000);

}


void handleMessage(AdafruitIO_Data *data) {

  Serial.print("received <- ");
  Serial.println(data ->toString());

}


