function randomLetters(length: number): string {
  const letters = "abcdefghijklmnopqrstuvwxyz";
  return Array.from({ length }, () =>
    letters.charAt(Math.floor(Math.random() * letters.length))
  ).join("");
}

function randomNumbers(length: number): string {
  const numbers = "0123456789";
  return Array.from({ length }, () =>
    numbers.charAt(Math.floor(Math.random() * numbers.length))
  ).join("");
}

function generateTckn(): string {
  let tckn = "";
  for (let i = 0; i < 11; i++) tckn += Math.floor(Math.random() * 10);
  return tckn;
}

function generatePhoneNumber(): string {
  let number = "5";
  for (let i = 0; i < 9; i++) number += Math.floor(Math.random() * 10);
  return number;
}

export function generateDairyManData() {
  return {
    name: `AutomationTest`,
    surname: `${randomLetters(3)} ${randomNumbers(1)}`,
    phoneNumber: generatePhoneNumber(),
    province: 'İstanbul',
    district: 'Kadıköy',
    address: 'Test Address 1234',
    buildingNumber: '12',
    routeName: 'Test Rota',
    email: `noreply.lastgensoftware@gmail.com`,
    tckn: generateTckn(),
   
    
    
  };
}
