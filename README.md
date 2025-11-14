# 📦 Number Utils TS  
**A tiny but powerful TypeScript utility library for number-related operations.**  
Mini project สำหรับฝึก TypeScript + ออกโครงสร้างโปรเจกต์แบบ npm package จริง

---

## ✨ Features
- `isEven(number)` — ตรวจเลขคู่  
- `isOdd(number)` — ตรวจเลขคี่  
- `randomInt(min, max)` — สุ่มตัวเลขตามช่วง  
- `average(array)` — หาค่าเฉลี่ย  
- `max(array)` — ค่ามากสุด  
- `min(array)` — ค่าน้อยสุด  
- `toThaiNumber()` — แปลงเลขไทย  
- `toArabicNumber()` — แปลงเลขอารบิก  

---

## 📊 Badges  
![GitHub issues](https://img.shields.io/github/issues/euroth001/Number-Utilities-Library-TypeScript)
![GitHub stars](https://img.shields.io/github/stars/euroth001/Number-Utilities-Library-TypeScript)
![GitHub license](https://img.shields.io/github/license/euroth001/Number-Utilities-Library-TypeScript)

---

## 📁 Project Structure
```
number-utils/
│
├─ src/
│   ├─ numbers.ts
│   ├─ thaiNumber.ts
│   └─ index.ts
├─ dist/ (หลัง build)
├─ package.json
├─ tsconfig.json
└─ README.md
```

---

## 📦 Installation  
(สำหรับตอน publish npm)

```sh
npm install number-utils-ts
```

---

## 📘 Usage Example
```ts
import { isEven, toThaiNumber, randomInt } from "number-utils-ts";

console.log(isEven(10));          // true
console.log(toThaiNumber(2025));  // ๒๐๒๕
console.log(randomInt(1, 100));   // random number 1–100
```

---

## 🔧 Build  
```sh
npm run build
```

---

## 📜 License  
MIT License

---

## ⭐ Support  
ถ้าชอบโปรเจกต์นี้ ฝากกด ⭐ ใน GitHub ให้ด้วยนะครับ 🙌
