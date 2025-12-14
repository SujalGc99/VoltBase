export interface ComponentItem {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  specs: string[];
  uses: string[];
  tips: string;
  rating: number;
}

export const componentImages: { [key: string]: any } = {
  "arduino-uno": require("../../assets/images/components/arduino-uno.png"),
  "esp32": require("../../assets/images/components/esp32.png"),
  "dht11": require("../../assets/images/components/dht11.png"),
  "hc-sr04": require("../../assets/images/components/hc-sr04.png"),
  "lm7805": require("../../assets/images/components/lm7805.png"),
  "18650-battery": require("../../assets/images/components/18650-battery.png"),
  "sg90-servo": require("../../assets/images/components/sg90-servo.png"),
  "l298n": require("../../assets/images/components/l298n.png"),
  "resistor": require("../../assets/images/components/resistor.png"),
  "capacitor": require("../../assets/images/components/capacitor.png"),
  "lcd-1602": require("../../assets/images/components/lcd-1602.png"),
  "nrf24l01": require("../../assets/images/components/nrf24l01.png"),
};

export const components: ComponentItem[] = [
  // Microcontrollers & Boards
  {
    id: "arduino-uno",
    name: "Arduino Uno",
    categoryId: "microcontrollers",
    description: "The Arduino Uno is one of the most popular microcontroller boards for beginners. It's based on the ATmega328P chip and has 14 digital input/output pins, 6 analog inputs, a USB connection, and a power jack. It's perfect for learning programming and electronics because of its simple setup and large community support.",
    specs: [
      "Microcontroller: ATmega328P",
      "Operating Voltage: 5V",
      "Digital I/O Pins: 14 (6 PWM)",
      "Analog Input Pins: 6",
      "Flash Memory: 32 KB",
      "Clock Speed: 16 MHz",
    ],
    uses: [
      "LED light projects",
      "Temperature monitoring systems",
      "Simple robotics",
      "Home automation prototypes",
    ],
    tips: "Start with the Arduino IDE and try the built-in 'Blink' example. It's the perfect first project to make sure everything works correctly.",
    rating: 4.8,
  },
  {
    id: "esp32",
    name: "ESP32",
    categoryId: "microcontrollers",
    description: "The ESP32 is a powerful, low-cost microcontroller with built-in Wi-Fi and Bluetooth. It's ideal for Internet of Things (IoT) projects where you need wireless connectivity. With dual cores and plenty of GPIO pins, it can handle complex tasks while staying energy efficient.",
    specs: [
      "Dual-core processor up to 240 MHz",
      "Built-in Wi-Fi 802.11 b/g/n",
      "Bluetooth 4.2 + BLE",
      "34 GPIO pins",
      "Operating Voltage: 3.3V",
      "Flash Memory: Up to 16 MB",
    ],
    uses: [
      "Smart home devices",
      "Weather stations with web dashboard",
      "Bluetooth speakers",
      "Remote-controlled robots",
    ],
    tips: "The ESP32 runs on 3.3V logic, not 5V like Arduino. Make sure your sensors are compatible or use a level shifter to avoid damage.",
    rating: 4.7,
  },
  // Sensors
  {
    id: "dht11",
    name: "DHT11 Temperature & Humidity Sensor",
    categoryId: "sensors",
    description: "The DHT11 is a basic, low-cost digital sensor that measures temperature and humidity. It outputs calibrated digital signals, making it easy to use with microcontrollers. While not the most accurate sensor available, it's perfect for learning and simple projects.",
    specs: [
      "Temperature Range: 0-50°C (±2°C accuracy)",
      "Humidity Range: 20-80% (±5% accuracy)",
      "Operating Voltage: 3.3V - 5V",
      "Sampling Rate: 1 Hz (one reading per second)",
      "Digital Output",
    ],
    uses: [
      "Room climate monitoring",
      "Plant watering systems",
      "Weather stations",
      "HVAC monitoring",
    ],
    tips: "The DHT11 is slow - it can only take one measurement per second. If you need faster readings, consider the DHT22 instead.",
    rating: 4.2,
  },
  {
    id: "hc-sr04",
    name: "HC-SR04 Ultrasonic Sensor",
    categoryId: "sensors",
    description: "The HC-SR04 is an ultrasonic distance sensor that uses sound waves to measure how far away an object is. It sends out a high-frequency sound pulse and measures how long it takes for the echo to return. It's commonly used in robotics for obstacle detection.",
    specs: [
      "Measuring Range: 2cm - 400cm",
      "Accuracy: ±3mm",
      "Operating Voltage: 5V",
      "Measuring Angle: 15°",
      "Trigger Input: 10μs TTL pulse",
    ],
    uses: [
      "Robot obstacle avoidance",
      "Parking sensors",
      "Liquid level measurement",
      "Intruder detection systems",
    ],
    tips: "Soft materials like fabric or foam may not reflect ultrasound well. For best results, use this sensor with hard, flat surfaces.",
    rating: 4.5,
  },
  // Power & Voltage
  {
    id: "lm7805",
    name: "LM7805 Voltage Regulator",
    categoryId: "power",
    description: "The LM7805 is a linear voltage regulator that converts higher input voltages to a stable 5V output. It's widely used to power microcontrollers and other 5V devices from higher voltage sources like 9V or 12V batteries.",
    specs: [
      "Output Voltage: 5V (fixed)",
      "Input Voltage: 7V - 25V",
      "Output Current: Up to 1.5A",
      "Dropout Voltage: 2V minimum",
      "Built-in thermal protection",
    ],
    uses: [
      "Power supply for Arduino projects",
      "Converting battery voltage to 5V",
      "USB charging circuits",
      "Stable voltage reference",
    ],
    tips: "The LM7805 gets hot under load because it converts excess voltage to heat. Use a heatsink if drawing more than 500mA, and ensure input voltage is at least 7V for stable operation.",
    rating: 4.3,
  },
  {
    id: "18650-battery",
    name: "18650 Lithium Battery",
    categoryId: "power",
    description: "The 18650 is a rechargeable lithium-ion battery cell commonly used in portable electronics, laptops, and electric vehicles. Its name comes from its dimensions: 18mm diameter and 65mm length. These batteries offer high energy density and long cycle life.",
    specs: [
      "Nominal Voltage: 3.7V",
      "Capacity: 2000-3500 mAh (varies by model)",
      "Dimensions: 18mm x 65mm",
      "Cycle Life: 300-500 charge cycles",
      "Max Discharge: 10-35A (varies by model)",
    ],
    uses: [
      "Portable power banks",
      "Electric vehicle battery packs",
      "Flashlights and torches",
      "Laptop battery replacements",
    ],
    tips: "Never short-circuit, puncture, or expose to extreme heat. Always use a proper charging circuit - overcharging lithium batteries can be dangerous.",
    rating: 4.6,
  },
  // Actuators & Output Devices
  {
    id: "sg90-servo",
    name: "SG90 Micro Servo",
    categoryId: "actuators",
    description: "The SG90 is a small, lightweight servo motor perfect for beginners. Unlike regular DC motors, servos can rotate to a specific angle and hold that position. They're controlled using PWM (Pulse Width Modulation) signals and are commonly used in RC vehicles and robotics.",
    specs: [
      "Rotation Range: 0° - 180°",
      "Operating Voltage: 4.8V - 6V",
      "Torque: 1.8 kg/cm at 4.8V",
      "Speed: 0.1 sec/60° at 4.8V",
      "Weight: 9g",
    ],
    uses: [
      "Robotic arms and grippers",
      "Pan-tilt camera mounts",
      "RC car steering",
      "Automated door locks",
    ],
    tips: "Servos can draw sudden bursts of current when moving. Use a separate power supply for servos rather than powering them directly from your microcontroller.",
    rating: 4.4,
  },
  {
    id: "l298n",
    name: "L298N Motor Driver",
    categoryId: "actuators",
    description: "The L298N is a dual H-bridge motor driver that lets you control the speed and direction of two DC motors. Microcontrollers can't directly power motors because they need more current than GPIO pins can provide - the L298N acts as a bridge to handle the high-power switching.",
    specs: [
      "Motor Supply: 5V - 35V",
      "Logic Voltage: 5V",
      "Max Current: 2A per channel",
      "Dual H-Bridge design",
      "PWM speed control support",
    ],
    uses: [
      "Robot car drive systems",
      "Conveyor belt controls",
      "Motorized blinds",
      "CNC machine axis control",
    ],
    tips: "The onboard 5V regulator can power your Arduino, but only if motor voltage is above 7V. Remove the jumper if using voltages below that to avoid damage.",
    rating: 4.5,
  },
  // Basic Electronic Components
  {
    id: "resistor",
    name: "Resistor",
    categoryId: "basic",
    description: "A resistor is one of the most fundamental electronic components. It resists the flow of electrical current, which is useful for limiting current to LEDs, dividing voltages, and pulling up/down signal lines. Resistance is measured in Ohms (Ω).",
    specs: [
      "Common values: 220Ω, 1kΩ, 10kΩ",
      "Power ratings: 1/8W, 1/4W, 1/2W",
      "Tolerance: ±1%, ±5%",
      "Color-coded bands indicate value",
      "Through-hole and SMD packages",
    ],
    uses: [
      "Current limiting for LEDs",
      "Voltage dividers",
      "Pull-up/pull-down resistors",
      "RC timing circuits",
    ],
    tips: "Learn to read the color bands! From left to right, the first two bands are digits, the third is the multiplier, and the fourth is tolerance. For example: Brown-Black-Red = 1-0 × 100 = 1000Ω (1kΩ).",
    rating: 4.0,
  },
  {
    id: "capacitor",
    name: "Capacitor",
    categoryId: "basic",
    description: "A capacitor stores electrical energy in an electric field. It can quickly release this energy, making it useful for smoothing power supplies, filtering signals, and timing circuits. Capacitance is measured in Farads (F), but most capacitors are rated in microfarads (μF) or picofarads (pF).",
    specs: [
      "Common values: 100nF, 10μF, 100μF",
      "Voltage ratings: 16V, 25V, 50V",
      "Types: Ceramic, Electrolytic, Film",
      "Electrolytic capacitors are polarized",
      "Ceramic capacitors are non-polarized",
    ],
    uses: [
      "Power supply filtering",
      "Decoupling/bypass near ICs",
      "Timing circuits with resistors",
      "Audio coupling and filtering",
    ],
    tips: "Electrolytic capacitors have a positive and negative leg - connect them backwards and they can fail, sometimes explosively! The longer leg is usually positive, and there's often a stripe marking the negative side.",
    rating: 4.1,
  },
  // Display & Communication Modules
  {
    id: "lcd-1602",
    name: "LCD 1602 Display",
    categoryId: "display",
    description: "The LCD 1602 is a character display module showing 16 characters across 2 lines. It's the classic choice for displaying text output in electronics projects. Most modules use the HD44780 controller and can be interfaced with 4-bit or 8-bit parallel connections, or via I2C with an adapter.",
    specs: [
      "Display: 16 characters × 2 lines",
      "Controller: HD44780 compatible",
      "Operating Voltage: 5V",
      "Backlight: LED (usually blue/green)",
      "Interface: Parallel (4/8-bit) or I2C",
    ],
    uses: [
      "Displaying sensor readings",
      "Menu interfaces",
      "Status messages",
      "DIY clocks and timers",
    ],
    tips: "Use an I2C backpack module to reduce wiring from 16 pins down to just 4. It makes your project much cleaner and frees up GPIO pins for other uses.",
    rating: 4.3,
  },
  {
    id: "nrf24l01",
    name: "NRF24L01 Wireless Module",
    categoryId: "display",
    description: "The NRF24L01 is a low-cost 2.4GHz wireless transceiver module. It can send and receive data wirelessly over short to medium distances, making it perfect for building your own wireless remotes, sensor networks, or communication between multiple microcontrollers.",
    specs: [
      "Frequency: 2.4GHz ISM band",
      "Data Rate: Up to 2 Mbps",
      "Range: 100m (open area) to 1km with PA+LNA version",
      "Operating Voltage: 3.3V",
      "Interface: SPI",
    ],
    uses: [
      "Wireless remote controls",
      "Multi-node sensor networks",
      "Drone communication",
      "Wireless keyboard/mouse projects",
    ],
    tips: "Power issues are the #1 cause of NRF24L01 problems. Add a 10μF capacitor across VCC and GND, and make sure to use 3.3V - using 5V will damage the module.",
    rating: 4.2,
  },
];
