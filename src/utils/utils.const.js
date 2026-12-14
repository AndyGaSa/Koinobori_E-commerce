export default function extractLengthClothes(stockList, category) {
  const result = stockList?.clothes?.[category]?.length || 0;
  return (
    result - 1
  );
}

// module.exports = extractLengthClothes;
