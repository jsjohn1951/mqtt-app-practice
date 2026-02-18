import mqtt from "mqtt";
import { useEffect, useRef } from "react";

export const useMqtt = (roomId: number) => {
  const clientRef = useRef<mqtt.MqttClient | null>(null);
  const user = process.env.NEXT_PUBLIC_MQTT_USER;
  const pw = process.env.NEXT_PUBLIC_MQTT_PASS;

  useEffect(() => {
    // Note the protocol is 'ws' for WebSockets

	const clientId = `mqtt_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`;

    const client = mqtt.connect("ws://localhost:9001", {
      username: user,
      password: pw,
	  clientId: clientId,
	  clean: true
    });

    client.on("connect", () => {
      console.log("Connected to MQTT via WebSockets");
      client.subscribe(`chat/${roomId}`, (err: any) => {
        if (!err) {
          console.log("Subscription active!");
        }
      });
    });

    client.on("message", (topic: any, payload: any) => {
      try {
        const message = JSON.parse(payload.toString());

        console.log('roomId', roomId);
		console.log('topic:', topic);
		console.log('received message:', message);
      } catch (e) {
        console.error("Failed to parse incoming MQTT message", e);
      }
    });

    clientRef.current = client;

    return () => {
      if (clientRef.current) {
        clientRef.current.unsubscribe(`chat/${roomId}`);
        clientRef.current.end();
      }
    };
  }, [roomId]);

  const publishMessage = (message: any) => {
    if (clientRef.current) {
      const topic = `chat/${roomId}`;
      // MQTT payloads are typically strings or buffers
      clientRef.current.publish(topic, JSON.stringify(message));
    }
  };

  return { publishMessage };
};
