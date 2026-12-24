import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import { cards, footer } from "./data/cards";

/** 寬版第一列放幾張大卡（其餘為小卡） */
const LARGE_CARD_COUNT = 2;

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-16 text-gray-900">
      <header>
        <p className="py-4 text-center font-bold">
          <span className="lg:hidden">窄版</span>
          <span className="hidden lg:inline">寬版</span>
        </p>
      </header>

      <main className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-3 gap-3 lg:grid-cols-4 lg:gap-6">
          {cards.map((card, i) => (
            <ProductCard key={card.id} card={card} variant={i < LARGE_CARD_COUNT ? "large" : "small"} />
          ))}
        </div>
      </main>

      <Footer {...footer} />
    </div>
  );
}
