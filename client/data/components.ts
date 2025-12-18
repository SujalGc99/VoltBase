export interface ComponentItem {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  specs: string[];
  uses: string[];
  tips: string;
  examples?: string[];
  rating: number;
  details?: {
    what: string;
    commonUses: string[];
    keyCharacteristics: string[];
    practicalTips?: string[];
  };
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
  "led": require("../../assets/images/components/led.png"),
  "transistor-2n2222": require("../../assets/images/components/transistor-2n2222.png"),
  "mosfet-irf540": require("../../assets/images/components/mosfet-irf540.png"),
  "potentiometer": require("../../assets/images/components/potentiometer.png"),
  "bmp280": require("../../assets/images/components/bmp280 .png"),
  "ina219": require("../../assets/images/components/ina219.png"),
  "ws2812b": require("../../assets/images/components/ws2812b .png"),
  "mpu6050": require("../../assets/images/components/mpu6050.png"),
  "ds18b20": require("../../assets/images/components/ds18b20.png"),
  "rtc-ds3231": require("../../assets/images/components/rtc-ds3231.png"),
  "hc-05": require("../../assets/images/components/hc-05.png"),
  "relay-module": require("../../assets/images/components/relay-module.png"),
  "stepper-28byj": require("../../assets/images/components/stepper-28byj.png"),
};

export const components: ComponentItem[] = [
  // Microcontrollers & Boards
  {
    id: "arduino-uno",
    name: "Arduino Uno",
    categoryId: "microcontrollers",
    description: "A beginner-friendly microcontroller board based on the ATmega328P—good for learning and prototypes.",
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
    tips: "Start with the Arduino IDE and try the built-in 'Blink' example to verify your setup.",
    details: {
      what: "A small single-board microcontroller used to run simple programs and interface with sensors and actuators.",
      commonUses: ["Learning embedded programming", "Simple robotics", "Sensor projects", "Prototyping"],
      keyCharacteristics: ["ATmega328P MCU", "5V operating voltage", "14 digital I/O (6 PWM)", "6 analog inputs"],
      practicalTips: ["Use the USB cable for power and programming", "Check pin labels before connecting higher voltages"]
    },
    rating: 4.8,
  },
  {
    id: "esp32",
    name: "ESP32",
    categoryId: "microcontrollers",
    description: "A powerful low-cost microcontroller with built-in Wi‑Fi and Bluetooth for IoT projects.",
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
    details: {
      what: "A dual-core microcontroller with integrated wireless (Wi‑Fi + Bluetooth) and many GPIOs for networked projects.",
      commonUses: ["Smart home devices", "Wi‑Fi connected sensors", "Web dashboards", "Bluetooth peripherals"],
      keyCharacteristics: ["Dual-core up to 240 MHz", "3.3V logic", "Built-in Wi‑Fi and BT", "Many GPIOs and peripherals"],
      practicalTips: ["Avoid 5V signals—use level shifting", "Use deep-sleep to save battery power"]
    },
    rating: 4.7,
  },
  // Sensors
  {
    id: "dht11",
    name: "DHT11 Temperature & Humidity Sensor",
    categoryId: "sensors",
    description: "A low-cost digital sensor for basic temperature and humidity readings—easy to use but limited accuracy.",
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
    details: {
      what: "A simple sensor that provides temperature and relative humidity over a single digital pin.",
      commonUses: ["Indoor climate monitoring", "Plant care systems", "Basic weather displays"],
      keyCharacteristics: ["Temperature range 0–50°C", "Humidity 20–80%", "Low cost, low sampling rate (~1 Hz)"],
      practicalTips: ["Place away from direct heat sources", "For better accuracy use higher-grade sensors like DHT22 or BME280"]
    },
    rating: 4.2,
  },
  {
    id: "hc-sr04",
    name: "HC-SR04 Ultrasonic Sensor",
    categoryId: "sensors",
    description: "An affordable ultrasonic distance sensor that measures range by timing echo reflections.",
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
    details: {
      what: "Measures distance by sending ultrasonic pulses and timing the echo return.",
      commonUses: ["Obstacle detection in robots", "Level sensing", "Short-range distance measurement"],
      keyCharacteristics: ["Range ~2 cm–400 cm", "Requires trigger and echo pins", "Works best with flat, reflective surfaces"],
      practicalTips: ["Keep sensor perpendicular to target", "Filter spurious readings and ignore very close echoes"]
    },
    rating: 4.5,
  },
  // Power & Voltage
  {
    id: "lm7805",
    name: "LM7805 Voltage Regulator",
    categoryId: "power",
    description: "A linear regulator that provides a fixed 5V output from a higher input voltage—simple but dissipates heat.",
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
    details: {
      what: "A fixed-output linear regulator that maintains 5V by dropping excess input voltage as heat.",
      commonUses: ["Powering 5V microcontrollers", "Simple bench power supplies", "Low-cost projects"],
      keyCharacteristics: ["Fixed 5V output", "Requires input > output + dropout (~2V)", "Can supply up to ~1–1.5 A with cooling"],
      practicalTips: ["Provide adequate heatsinking", "Consider switching regulators for efficiency and battery-powered projects"]
    },
    rating: 4.3,
  },
  {
    id: "18650-battery",
    name: "18650 Lithium Battery",
    categoryId: "power",
    description: "A high-energy-density rechargeable lithium‑ion cylindrical cell commonly used for portable power.",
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
    details: {
      what: "A single-cell lithium-ion battery with nominal voltage ~3.6–3.7 V and high capacity.",
      commonUses: ["Power banks", "Flashlights", "Battery packs for DIY projects"],
      keyCharacteristics: ["Nominal voltage ~3.7V", "Capacity varies (2000–3500 mAh)", "Requires proper charging and protection circuitry"],
      practicalTips: ["Use protected cells or a battery management system (BMS)", "Never charge unattended; follow manufacturer specs"]
    },
    rating: 4.6,
  },
  // Actuators & Output Devices
  {
    id: "sg90-servo",
    name: "SG90 Micro Servo",
    categoryId: "actuators",
    description: "A tiny positional servo motor controlled by PWM—good for small robotics and hobby builds.",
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
    details: {
      what: "A motor with built-in gearbox and control electronics that moves to a commanded angle via PWM.",
      commonUses: ["Pan/tilt assemblies", "Small robot joints", "Model control surfaces"],
      keyCharacteristics: ["Angular range ~0–180°", "Operating voltage ~4.8–6V", "Requires PWM control signal"],
      practicalTips: ["Use external power for multiple servos", "Avoid stalling to prevent overheating"]
    },
    rating: 4.4,
  },
  {
    id: "l298n",
    name: "L298N Motor Driver",
    categoryId: "actuators",
    description: "A dual H-bridge driver for controlling two DC motors' speed and direction from logic signals.",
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
    details: {
      what: "A discrete H-bridge driver IC/module for switching motor power using logic inputs and PWM.",
      commonUses: ["Robot drive motors", "Motorized platforms", "Bidirectional DC motor control"],
      keyCharacteristics: ["Dual-channel H-bridge", "Logic voltage typically 5V", "Current limited compared to modern MOSFET drivers"],
      practicalTips: ["Provide separate motor power and logic power", "Consider modern MOSFET drivers for higher efficiency"]
    },
    rating: 4.5,
  },
  // Basic Electronic Components
  {
    id: "resistor",
    name: "Resistor",
    categoryId: "basic",
    description: "A passive component that limits electrical current—measured in ohms (Ω).",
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
    details: {
      what: "Limits current and creates predictable voltage drops in circuits.",
      commonUses: ["Current limiting (e.g., for LEDs)", "Voltage dividers", "Pull-up/down for digital inputs"],
      keyCharacteristics: ["Value in ohms", "Power rating (W)", "Tolerance (%)"],
      practicalTips: ["Choose power rating above expected dissipation", "Use resistor networks for compact designs"]
    },
    rating: 4.0,
  },
  {
    id: "capacitor",
    name: "Capacitor",
    categoryId: "basic",
    description: "A component that stores and releases electric charge—used for filtering, timing, and energy buffering.",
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
    details: {
      what: "Stores electrical energy in an electric field for short-term use.",
      commonUses: ["Power supply smoothing", "Decoupling/ bypassing", "Timing circuits"],
      keyCharacteristics: ["Capacitance (F)", "Voltage rating", "Polarized (electrolytic) vs non-polarized (ceramic)"],
      practicalTips: ["Observe polarity on electrolytics", "Use decoupling capacitors close to IC power pins"]
    },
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
  // Additional components (no dedicated images required — placeholder used)
  {
    id: "led",
    name: "LED (Light Emitting Diode)",
    categoryId: "basic",
    description: "LEDs emit light when current passes through them. They come in many colors and intensities and are one of the simplest output indicators in electronics.",
    specs: [
      "Forward voltage: ~1.8V (red) to 3.3V (blue/white)",
      "Typical operating current: 2–20 mA",
      "Packages: 3mm, 5mm through-hole; SMD variants (0805, 1206, etc.)",
    ],
    uses: ["Status indicators", "Custom lighting/visual feedback", "Light-based sensors (paired with photodiodes)"],
    tips: "Always use a current-limiting resistor or constant-current driver. Match forward voltage and current to your power source.",
    examples: [
      "Power indicator LED on Arduino projects",
      "RGB status ring using WS2812B for notifications",
      "LED backlight for small displays"
    ],
    rating: 4.1,
  },
  {
    id: "transistor-2n2222",
    name: "2N2222 NPN Transistor",
    categoryId: "basic",
    description: "A common NPN bipolar junction transistor used for switching and low-power amplification in hobby projects.",
    specs: [
      "Type: NPN BJT",
      "Maximum collector current: ~600–800 mA",
      "Vce max: ~40 V",
      "DC current gain (hFE): typically 30–300 depending on bias",
    ],
    uses: [
      "Low-side switching for LEDs and small relays",
      "Signal-level amplification in analog circuits",
      "Simple transistor switch for microcontroller outputs",
    ],
    tips: "Always include a base resistor sized to limit base current (Ib = Ic / hFE) and use a flyback diode when switching inductive loads.",
    examples: [
      "Driving an LED strip from an Arduino when current exceeds MCU pin limits",
      "Small relay driver circuit (with transistor + diode)"
    ],
    rating: 4.0,
  },
  {
    id: "mosfet-irf540",
    name: "IRF540 MOSFET",
    categoryId: "power",
    description: "An N-channel MOSFET suitable for switching higher currents in power projects. Choose logic-level MOSFETs for direct microcontroller drive.",
    specs: [
      "Type: N-channel enhancement MOSFET",
      "Vdss: typically 100V",
      "Rds(on): varies (check datasheet) — not a logic-level MOSFET",
      "Gate threshold: ~2–4V (drive gate higher for low Rds)",
    ],
    uses: ["High-current DC switching", "Motor controllers", "Power converters"],
    tips: "For microcontroller control use a logic-level MOSFET or add a gate driver; check Rds(on) and provide heatsinking for continuous high currents.",
    examples: ["Switching a 12V motor with a MOSFET + PWM from an MCU"],
    rating: 4.0,
  },
  {
    id: "potentiometer",
    name: "Potentiometer (Variable Resistor)",
    categoryId: "basic",
    description: "A three-terminal resistor with an adjustable middle tap used to vary voltage or signal levels manually.",
    specs: ["Common values: 1kΩ, 10kΩ, 100kΩ", "Taper: linear or audio (log)", "Mounting: panel, PCB, through-hole, SMD"],
    uses: ["Volume and contrast controls", "User-adjustable thresholds", "Calibration trimmers"],
    tips: "When used with microcontrollers, read analog value from the wiper and disable high currents through the part. Use trimmers for calibration.",
    examples: ["Audio volume knob", "Contrast adjustment for LCD backlight"],
    rating: 4.2,
  },
  {
    id: "bmp280",
    name: "BMP280 Pressure & Temperature Sensor",
    categoryId: "sensors",
    description: "A small, accurate sensor for barometric pressure and temperature commonly used in weather stations and altitude sensing.",
    specs: ["Interface: I2C or SPI", "Pressure range: 300–1100 hPa", "Temperature accuracy: ~±1°C"],
    uses: ["Weather stations", "Altitude estimation on drones/RC aircraft", "Barometric trend monitoring"],
    tips: "Filter and average readings for stability, and compensate pressure readings by local temperature when calculating altitude.",
    examples: ["Small weather station recording temp/pressure to SD card", "Drone altitude hold assistance"],
    rating: 4.3,
  },
  {
    id: "ina219",
    name: "INA219 Current/Voltage Sensor",
    categoryId: "power",
    description: "A precision current shunt and power monitor with I2C interface used to measure voltage, current, and power consumption in circuits.",
    specs: ["Interface: I2C", "Measures voltage, current, power", "Programmable gain and calibration via shunt resistor"],
    uses: ["Battery monitoring", "Power profiling in development", "Solar/battery charge monitoring"],
    tips: "Pick a shunt resistor sized for expected current range and calibrate readings in software for accuracy.",
    examples: ["Monitor battery drain of an IoT device", "Measure power consumption of a motor under load"],
    rating: 4.4,
  },
  // More components added per request
  {
    id: "ws2812b",
    name: "WS2812B (NeoPixel) RGB LED",
    categoryId: "actuators",
    description: "Individually addressable RGB LEDs that can be chained; controlled with a single data line. Great for lighting effects and displays.",
    specs: ["Voltage: 5V nominal", "24-bit color (8-bit per channel)", "Single-wire data (timing-sensitive)"],
    uses: ["Addressable LED strips", "Wearable/interactive lighting", "Visual feedback and decorations"],
    tips: "Add a 1000µF capacitor across 5V/GND and a 330–470Ω series resistor on the data line; use proper power distribution for long strips.",
    examples: ["LED matrix display for animations", "Mood lighting controlled by an ESP32"],
    rating: 4.5,
  },
  {
    id: "mpu6050",
    name: "MPU6050 Accelerometer & Gyroscope",
    categoryId: "sensors",
    description: "A combined 3-axis accelerometer and 3-axis gyroscope used for motion sensing, tilt detection, and basic inertial measurements.",
    specs: ["Interface: I2C", "3-axis accelerometer + 3-axis gyroscope", "On-chip DMP (Digital Motion Processor) on some modules"],
    uses: ["Stabilization in drones/robots", "Gesture recognition", "Step counting and tilt detection"],
    tips: "Fuse accelerometer and gyro data (complementary/Kalman filter) for stable orientation; be mindful of sensor noise and drift.",
    examples: ["Self-leveling robot", "Mobile phone orientation detection demo"],
    rating: 4.2,
  },
  {
    id: "ds18b20",
    name: "DS18B20 Waterproof Temperature Sensor",
    categoryId: "sensors",
    description: "A digital 1-Wire temperature sensor available in waterproof packages for outdoor or liquid measurements.",
    specs: ["Interface: 1-Wire", "Range: -55°C to +125°C", "Accuracy: ±0.5°C (typical in -10°C to +85°C)"],
    uses: ["Waterproof probes for aquariums", "Soil temperature for gardening", "Remote temperature monitoring"],
    tips: "Use a 4.7kΩ pull-up on the 1-Wire data line; multiple sensors can share the bus with unique addresses.",
    examples: ["Garden soil temperature logger", "Aquarium heater safety monitor"],
    rating: 4.3,
  },
  {
    id: "rtc-ds3231",
    name: "DS3231 Real-Time Clock (RTC)",
    categoryId: "sensors",
    description: "A high-accuracy real-time clock module with temperature-compensated crystal oscillator (TCXO) for precise timekeeping.",
    specs: ["Interface: I2C", "Battery-backed timekeeping", "Temperature-compensated oscillator for high accuracy"],
    uses: ["Timestamping data logs", "Wake/sleep scheduling for low-power devices", "Alarm-based actions"],
    tips: "Install a CR2032 coin cell for backup and set the correct time at first-run (or sync via NTP when online).",
    examples: ["Data logger that tags sensor readings with accurate time", "Scheduled irrigation controller wake-up"],
    rating: 4.4,
  },
  {
    id: "hc-05",
    name: "HC-05 Bluetooth Module",
    categoryId: "display",
    description: "A widely used Bluetooth 2.0 serial transceiver module, often used for wireless serial communication between microcontrollers and phones/computers.",
    specs: ["Bluetooth 2.0 + EDR", "UART serial interface (3.3V)", "Configurable via AT commands"],
    uses: ["Simple wireless serial links", "Remote control from cellphone apps", "Serial bridge for debugging"],
    tips: "Set baud rate and role (master/slave) with AT commands before deploying; mind voltage levels and pair securely.",
    examples: ["Remote-controlled robot via smartphone", "Wireless serial terminal for debug output"],
    rating: 4.0,
  },
  {
    id: "relay-module",
    name: "Relay Module (1-channel/4-channel)",
    categoryId: "power",
    description: "Electromechanical switches controlled by low-voltage signals to switch high-voltage AC or DC loads safely.",
    specs: ["Coil voltage: commonly 5V or 12V", "Contact rating: typically up to 10A@250VAC depending on relay", "Opto-isolated modules available"],
    uses: ["Home automation (lights, pumps)", "Switching appliances", "Control of AC/DC loads"],
    tips: "When switching mains, follow safety practices: keep mains wiring insulated, maintain creepage distances, and consider SSRs for AC silent switching.",
    examples: ["Smart light control module", "Water pump controller for plant irrigation"],
    rating: 4.1,
  },
  {
    id: "stepper-28byj",
    name: "28BYJ-48 Stepper Motor (with ULN2003 Driver)",
    categoryId: "actuators",
    description: "A low-cost unipolar stepper motor commonly sold with a ULN2003 driver board for position control in small robotics projects.",
    specs: ["Unipolar stepper with gearbox", "Voltage: 5V typical", "Step angle: 5.625°/64 (after gearbox)"],
    uses: ["Pan-tilt camera mounts", "Small printer/plotter axes", "Precise position control for mechanisms"],
    tips: "Use the ULN2003 driver board or a dedicated stepper driver; avoid stalling the motor for long periods and size power accordingly.",
    examples: ["Automated window blinds prototype", "Low-cost CNC pen plotter"],
    rating: 4.0,
  },
];
