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

function randomVatRate(): string {
  const vatRates = ["1", "5", "10", "20"];
  return vatRates[Math.floor(Math.random() * vatRates.length)];
}

export function generateProductData() {
  const uniq = `${randomLetters(3)}${randomNumbers(3)}`;

  return {
    name: `AutomationProduct ${uniq}`,
    productCode: `PRD-${Date.now()}`,
    vatRate: randomVatRate(),
  };
}
