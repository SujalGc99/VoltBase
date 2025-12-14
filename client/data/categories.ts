export interface Category {
  id: string;
  name: string;
  icon: string;
}

export const categories: Category[] = [
  {
    id: "microcontrollers",
    name: "Microcontrollers & Boards",
    icon: "cpu",
  },
  {
    id: "sensors",
    name: "Sensors",
    icon: "activity",
  },
  {
    id: "power",
    name: "Power & Voltage",
    icon: "battery-charging",
  },
  {
    id: "actuators",
    name: "Actuators & Output Devices",
    icon: "zap",
  },
  {
    id: "basic",
    name: "Basic Electronic Components",
    icon: "box",
  },
  {
    id: "display",
    name: "Display & Communication",
    icon: "monitor",
  },
];
