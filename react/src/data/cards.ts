export type FlightCard = {
  id: number;
  from: string;
  to: string;
  dateRange: string;
  currency: string;
  /** 最低來回票價（數字，顯示時再加千分位） */
  price: number;
  /** 商品連結；未提供時用 "#" */
  href?: string;
};

export const cards: FlightCard[] = [
  { id: 1, from: "HO CHI MINH CITY (SGN) –", to: "SAN FRANCISCO (SFO)", dateRange: "2021/05/26 - 2021/06/01", currency: "TWD", price: 19848 },
  { id: 2, from: "台北(桃園機場) - TPE -", to: "第三新東京市 - NTK", dateRange: "2021/05/26 - 2021/06/01", currency: "TWD", price: 19848 },
  { id: 3, from: "HO CHI MINH CITY (SGN) –", to: "SAN FRANCISCO (SFO)", dateRange: "2021/05/26 - 2021/06/01", currency: "TWD", price: 19848 },
  { id: 4, from: "台北(桃園機場) - TPE -", to: "第三新東京市 - NTK", dateRange: "2021/05/26 - 2021/06/01", currency: "TWD", price: 19848 },
  { id: 5, from: "台北(桃園機場) - TPE -", to: "⾼譚市 - NYC", dateRange: "2021/05/26 - 2021/06/01", currency: "TWD", price: 19848 },
  { id: 6, from: "台北(桃園機場) - TPE -", to: "多倫多 - YYZ", dateRange: "2021/05/26 - 2021/06/01", currency: "TWD", price: 19848 },
];

export const footer = {
  text: "★現在沒關係我就是式已今晚沒了，做出感受不知⾯寫去的，還我還後⼜哥果真⽐要的⼿的⽔。",
  linkLabel: "More better fares >",
  href: "#",
};
