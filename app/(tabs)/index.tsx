import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { View } from 'react-native';
import { Text } from 'react-native';
import mqtt from "mqtt";
import { Buffer } from "buffer";
import { Card } from '@/components/card';
import { FontAwesome6 } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';

global.Buffer = Buffer;
export default function HomeScreen() {
  const [count, setCount] = useState<any>(0);
  const client = mqtt.connect("wss://9c6f47bbae5a4568930df4fc6cc25b39.s1.eu.hivemq.cloud:8884/mqtt", {
    username: "sikma",
    password: "Sikma123",
    reconnectPeriod: 3000,
    clean: true,
    protocolVersion: 4, // MQTT v3.1.1
  });
  useEffect(() => {


    client.on("connect", () => {
      console.log("✅ Connected to HiveMQ via WebSocket!");
      client.subscribe("esp32/us_sensor", (err) => {
        if (!err) console.log("Subscribed to esp32/us_sensor");
      });
    });

    client.on("message", (topic, message) => {
      console.log(`📩 Topic: ${topic}, Message: ${message.toString()}`);
      const data = JSON.parse(message.toString()); // ubah string jadi object
      console.log("📩 Data parsed:", data);
      setCount(data);
    });

    client.on("error", (err) => {
      console.error("MQTT Error:", err);
    });

    return () => {
      if (client.connected) {
        client.end();
        console.log('MQTT connection closed');
      }
    };
  }, []);

  return (
    <View style={styles.container}>
      {/* <Text style={styles.header}>jarakn sensor : </Text>
      <Text style={styles.text}>{count} cm</Text> */}
     <View style={{width:"100%",gap:10}}>
       <Card title="temperature" icons={FontAwesome6} iconName='temperature-full' value={count.temperature} unit="°C" />
       <Card title="humidity" icons={Ionicons} iconName='water-outline' value={count.humidity} unit="%" />
     </View>
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20
  },
  header: {
    fontSize: 25,
    fontWeight: 'bold'
  },
  text: {
    fontSize: 20,
    marginTop: 10
  }
});
