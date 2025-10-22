#include <SPI.h>
#include <LoRa.h>
#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
// --- Pin mapping LoRa SX1278 ke ESP32 ---
#define LORA_SS 5   // NSS
#define LORA_RST 14 // RESET
#define LORA_DIO0 2 // DIO0

String inString = "";

// Wi-Fi credentials
// const char *ssid = "Arffi 2";
// const char *password = "@77800510";

const char *ssid = "Redmi 13C";
const char *password = "tanyaseblahlo";
const char *topic_publish_ir = "esp32/us_sensor";
// MQTT broker details private
const char *mqtt_broker = "9c6f47bbae5a4568930df4fc6cc25b39.s1.eu.hivemq.cloud";
const int mqtt_port = 8883;
const char *mqtt_username = "sikma";
const char *mqtt_password = "Sikma123";
WiFiClientSecure wifiClient;
PubSubClient mqttClient(wifiClient);

// Variables for timing
long previous_time = 0;
void setupMQTT()
{
  mqttClient.setServer(mqtt_broker, mqtt_port);
}
void reconnect()
{
  Serial.println("Connecting to MQTT Broker...");
  while (!mqttClient.connected())
  {
    Serial.println("Reconnecting to MQTT Broker...");
    String clientId = "ESP32Client-";
    clientId += String(random(0xffff), HEX);

    if (mqttClient.connect(clientId.c_str(), mqtt_username, mqtt_password))
    {
      Serial.println("Connected to MQTT Broker.");
    }
    else
    {
      Serial.print("Failed, rc=");
      Serial.print(mqttClient.state());
      Serial.println(" try again in 5 seconds");
      delay(5000);
    }
  }
}
void setup()
{
  Serial.begin(9600);

  // WiFi dulu
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED)
  {
    delay(500);
    Serial.print(".");
  }
  Serial.println("WiFi connected!");
  wifiClient.setInsecure(); // Use this only for testing, it allows connecting without a root certificate

  setupMQTT();

  // Baru LoRa
  LoRa.setPins(LORA_SS, LORA_RST, LORA_DIO0);
  if (!LoRa.begin(433E6))
  {
    Serial.println("LoRa init failed!");
    while (1)
      ;
  }
  Serial.println("LoRa init success!");

  // Jika kamu ingin menggunakan sync word kustom
  // LoRa.setSyncWord(0xA5);

  Serial.println("LoRa Receiver Initialized Successfully!");
}

void loop()
{
  int packetSize = LoRa.parsePacket();
  if (!mqttClient.connected())
  {
    reconnect();
  }
  if (packetSize)
  {
    Serial.print("Received packet: ");
    inString = "";

    while (LoRa.available())
    {
      char c = (char)LoRa.read();
      inString += c;
    }

    Serial.println(inString);
    Serial.print("RSSI: ");
    Serial.println(LoRa.packetRssi());
  }

  mqttClient.loop();

  long now = millis();
  if (now - previous_time > 1000)
  { // Publish every 10 seconds
    previous_time = now;
    mqttClient.publish(topic_publish_ir, inString.c_str());
  }

  delay(100); // beri jeda agar transmisi stabil
}
