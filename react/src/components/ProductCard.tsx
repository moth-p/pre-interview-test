import type { FlightCard } from "../data/cards";

export type CardVariant = "large" | "small";

type Props = {
  card: FlightCard;
  /** 只影響寬版（lg）：large = 跨 2 欄、來回與金額同列；small = 「來回」獨立一行 */
  variant: CardVariant;
};

// Tailwind 只掃描完整字串，variant 相關 class 必須寫成完整 class，不可動態拼接
const articleByVariant: Record<CardVariant, string> = {
  large: "lg:col-span-2 lg:aspect-square",
  small: "lg:aspect-[3/4]",
};
const roundTripByVariant: Record<CardVariant, string> = {
  large: "",
  small: "lg:block",
};

function CaretRightIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

export default function ProductCard({ card, variant }: Props) {
  const { from, to, dateRange, currency, price, href = "#" } = card;
  const priceText = `${currency} ${price.toLocaleString("en-US")}`;

  return (
    <article className={`flex flex-col rounded-md border border-gray-200 bg-white lg:overflow-hidden ${articleByVariant[variant]}`}>
      {/* 上半部：窄版 = 左資訊 + 右上圓圖；寬版 = 上圖下資訊 */}
      <div className="mb-[1.5lh] flex flex-row-reverse items-start gap-2 p-2 pb-0 lg:mb-0 lg:min-h-0 lg:flex-1 lg:flex-col lg:gap-0 lg:p-0">
        <div className="size-8 shrink-0 rounded-full bg-gray-300 sm:size-12 lg:h-auto lg:min-h-0 lg:w-full lg:flex-1 lg:rounded-none" aria-hidden="true" />
        <div className="min-w-0 flex-1 wrap-break-word lg:flex-none lg:px-3 lg:pt-3">
          <p className="text-[11px] sm:text-sm lg:text-base">{from}</p>
          <p className="text-[11px] sm:text-sm lg:text-base">{to}</p>
          <p className="text-[10px] text-gray-500 sm:text-xs">{dateRange}</p>
        </div>
      </div>

      {/* 下半部：價格 + 按鈕 */}
      <div className="mt-auto p-2 pt-0 lg:flex lg:items-end lg:justify-between lg:gap-2 lg:p-3">
        <p className="leading-tight">
          <span className={`text-[10px] text-gray-500 sm:text-xs ${roundTripByVariant[variant]}`}>來回</span>{" "}
          <span className="text-sm font-bold text-orange-700 sm:text-base lg:text-lg">{priceText}</span>{" "}
          <span className="text-[10px] text-gray-500 sm:text-xs">起</span>
        </p>
        {/* 寬版：圓形 caret 按鈕 */}
        <a href={href} aria-label="前往購票" className="hidden size-8 shrink-0 items-center justify-center rounded-full border border-orange-700 text-orange-700 hover:bg-orange-50 lg:flex">
          <CaretRightIcon />
        </a>
        {/* 窄版：全寬按鈕 */}
        <a href={href} className="mt-2 block w-full rounded-sm bg-orange-700 py-1 text-center text-[11px] text-white hover:bg-orange-800 sm:text-sm lg:hidden">
          前往購票
        </a>
      </div>
    </article>
  );
}
