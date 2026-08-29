export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const addThousandsSeparator = (num) => {
  if (num == null || isNaN(num)) return "";
  const [integerPart, fractionalPart] = num.toString().split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fractionalPart ? `${formattedInteger}.${fractionalPart}` : formattedInteger;
};

export const prepareExpenseBarChartData = (data = []) => {
  return data.map((item) => ({
    category: item.category,
    amount: item.amount,
    date: item.date,
  }));
};

export const prepareIncomeBarChartData = (data = []) => {
  const sorted = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
  return sorted.map((item) => ({
    source: item.source,
    amount: item.amount,
    date: item.date,
  }));
};
