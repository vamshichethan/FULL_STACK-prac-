document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("generateBtn");
  const symbolInput = document.getElementById("symbol");
  const priceInput = document.getElementById("price");
  const changeInput = document.getElementById("change");
  const reportText = document.getElementById("reportText");
  
  
  btn.addEventListener("click", () => {
  const symbol = symbolInput.value.trim().toUpperCase();
  const price = priceInput.value;
  const change = changeInput.value;
  
  
  if (!symbol || !price || !change) {
  reportText.textContent = "⚠️ Please fill all fields before generating the report.";
  return;
  }
  
  
  let trend = "stable";
  if (change > 0) trend = "📈 Rising";
  else if (change < 0) trend = "📉 Falling";
  
  
  const report = `
  Stock: ${symbol}
  Current Price: ₹${price}
  Today's Change: ${change}%
  Market Trend: ${trend}
  
  
  Summary:
  The stock ${symbol} is currently ${trend.toLowerCase()}. Investors should monitor market conditions before making any trading decisions.
  `;
  
  
  reportText.textContent = report;
  });
  });