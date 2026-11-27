/* Archit: the product data and small helpers everyone shares.
   Every file adds its pieces to one shared object called Spin. */
window.Spin = window.Spin || {};

// The 32 checks, grouped. A device lists only the checks it FAILED (see "fails" below).
Spin.CHECKS = {
  "Display":          ["Dead pixels", "Backlight bleed", "Brightness", "Colour accuracy", "Touch response", "Screen cracks", "Flicker"],
  "Battery":          ["Capacity health", "Charge cycles", "Charging speed", "Overheating", "Charge port"],
  "Camera":           ["Main camera", "Front camera", "Autofocus", "Video recording", "Flash and privacy shutter"],
  "Keyboard & input": ["Key response", "Trackpad or touch", "Power button", "Volume and function keys", "Fingerprint or face unlock", "Microphone"],
  "Wi-Fi & ports":    ["Wi-Fi", "Bluetooth", "USB or charging port", "Headphone jack or audio", "Speakers"],
  "Board & body":     ["Motherboard", "Storage health", "Fans and thermals", "Frame and hinges"]
};
Spin.TOTAL_CHECKS = Object.values(Spin.CHECKS).flat().length; // 32

Spin.GRADES = { A: "Like New", B: "Minor Scratches", C: "Fair" };
Spin.EXTENDED_RATE = 0.08; // the 1-year plan costs 8% of the device price

/* One device looks like this:
   id, name, brand, type ("laptop" or "phone"), cpu, ram (GB), storage (GB),
   tier ("Entry", "Mid" or "High"), price (rupees), grade ("A", "B" or "C"),
   battery (health %), deadPixels (count), fails (list of failed check names) */
Spin.PRODUCTS = [
  { id: 1,  name: "ThinkPad T480",    brand: "Lenovo",  type: "laptop", cpu: "Core i5, 8th gen",     ram: 8,  storage: 256, tier: "Mid",   price: 24999, grade: "A", battery: 91, deadPixels: 0, fails: [] },
  { id: 2,  name: "Latitude 5490",    brand: "Dell",    type: "laptop", cpu: "Core i5, 8th gen",     ram: 8,  storage: 256, tier: "Mid",   price: 21499, grade: "B", battery: 82, deadPixels: 0, fails: ["Flash and privacy shutter"] },
  { id: 3,  name: "MacBook Air 2017", brand: "Apple",   type: "laptop", cpu: "Core i5, 5th gen",     ram: 8,  storage: 128, tier: "Mid",   price: 28999, grade: "B", battery: 76, deadPixels: 1, fails: ["Dead pixels", "Charge cycles"] },
  { id: 4,  name: "Inspiron 3501",    brand: "Dell",    type: "laptop", cpu: "Core i3, 10th gen",    ram: 4,  storage: 256, tier: "Entry", price: 16999, grade: "C", battery: 68, deadPixels: 3, fails: ["Dead pixels", "Capacity health", "Key response", "Fans and thermals"] },
  { id: 5,  name: "HP Pavilion 15",   brand: "HP",      type: "laptop", cpu: "Ryzen 7, 5000 series", ram: 16, storage: 512, tier: "High",  price: 38999, grade: "A", battery: 94, deadPixels: 0, fails: [] },
  { id: 6,  name: "Redmi Note 10",    brand: "Xiaomi",  type: "phone",  cpu: "Snapdragon 678",       ram: 4,  storage: 64,  tier: "Entry", price: 6999,  grade: "C", battery: 71, deadPixels: 2, fails: ["Dead pixels", "Autofocus", "Volume and function keys"] },
  { id: 7,  name: "iPhone 11",        brand: "Apple",   type: "phone",  cpu: "A13 Bionic",           ram: 4,  storage: 128, tier: "High",  price: 24999, grade: "B", battery: 84, deadPixels: 0, fails: ["Charge cycles"] },
  { id: 8,  name: "Galaxy M31",       brand: "Samsung", type: "phone",  cpu: "Exynos 9611",          ram: 6,  storage: 128, tier: "Mid",   price: 9999,  grade: "B", battery: 79, deadPixels: 0, fails: ["Flash and privacy shutter"] },
  { id: 9,  name: "Pixel 6a",         brand: "Google",  type: "phone",  cpu: "Google Tensor",        ram: 6,  storage: 128, tier: "Mid",   price: 19999, grade: "A", battery: 92, deadPixels: 0, fails: [] },
  { id: 10, name: "Galaxy S21",       brand: "Samsung", type: "phone",  cpu: "Exynos 2100",          ram: 8,  storage: 256, tier: "High",  price: 29999, grade: "B", battery: 81, deadPixels: 1, fails: ["Dead pixels", "Speakers"] },
  { id: 11, name: "MacBook Pro 2020", brand: "Apple",   type: "laptop", cpu: "Core i7, 10th gen", ram: 16, storage: 512, tier: "High", price: 49999, grade: "A", battery: 95, deadPixels: 0, fails: []
  }
];

/* ---------- Small helpers ---------- */
Spin.rupees = (n) => "₹" + n.toLocaleString("en-IN");
Spin.findProduct = (id) => Spin.PRODUCTS.find((p) => p.id === id);
