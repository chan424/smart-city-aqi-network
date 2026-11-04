import time
import random
# import paho.mqtt.client as mqtt  # Uncomment for real MQTT

def read_sensors():
    """Simulate sensor readings. Replace with real ESP32/sensor code."""
    return {
        "pm25": round(random.uniform(20, 150), 1),
        "pm10": round(random.uniform(40, 200), 1),
        "temp": round(random.uniform(20, 40), 1),
        "humidity": round(random.uniform(30, 90), 1),
        "node_id": "node-001"
    }

def publish_data(data):
    print(f"Publishing from {data['node_id']}: PM2.5={data['pm25']}, AQI~{int(data['pm25']*1.5)}")
    # MQTT publish logic here

def run_network_simulation(iterations=10):
    print("Smart City AQI Network - Sensor Simulation")
    for i in range(iterations):
        data = read_sensors()
        publish_data(data)
        time.sleep(2)

if __name__ == "__main__":
    run_network_simulation()
