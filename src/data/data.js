import { ref } from "vue";

// Слайды Hero-баннера
const heroSlides = [
  {
    id: 1,
    badge: "Новая коллекция · Весна–Лето",
    title: "Стильный гардероб на каждый день",
    subtitle:
      "Базовые худи, лёгкие тренчи и деним со скидками до −40% и быстрой доставкой.",
    ctaText: "Смотреть коллекцию",
    targetCategory: "all",
    bgClass: "bg-gradient-to-r from-[#005BFF] via-[#1B6EFF] to-[#3B82F6]",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    badge: "Женская капсула",
    title: "Лёгкость и комфорт в каждом движении",
    subtitle: "Платья, кардиганы и костюмы из натурального хлопка и льна.",
    ctaText: "Женская одежда",
    targetCategory: "women",
    bgClass: "bg-gradient-to-r from-[#D90B48] via-[#F91155] to-[#FF4D7D]",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    badge: "Для мужчин и детей",
    title: "Городской кэжуал и яркая детская линейка",
    subtitle: "Практичные куртки, свитшоты и костюмы для прогулок всей семьёй.",
    ctaText: "Мужская одежда",
    targetCategory: "men",
    bgClass: "bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#005BFF]",
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1000&q=80",
  },
];

// Каталог товаров (цены заданы в базовой валюте USD)
const products = ref([
  {
    id: 1,
    category: "men",
    brand: "OZON Basic",
    title: "Худи оверсайз из плотного футера с начёсом, графит",
    priceUSD: 45.0,
    oldPriceUSD: 68.0,
    rating: 4.9,
    reviews: 1240,
    tag: "Хит продаж",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    category: "women",
    brand: "LINA Studio",
    title: "Тренч двубортный классический бежевый с поясом",
    priceUSD: 89.0,
    oldPriceUSD: 129.0,
    rating: 4.8,
    reviews: 642,
    tag: "Новинка",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    category: "kids",
    brand: "KIDS Joy",
    title: "Комбинезон демисезонный утеплённый со светоотражателями",
    priceUSD: 54.0,
    oldPriceUSD: 75.0,
    rating: 4.9,
    reviews: 890,
    tag: "Выбор мам",
    image:
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 4,
    category: "men",
    brand: "NORD Line",
    title: "Куртка-рубашка утеплённая в крупную клетку",
    priceUSD: 62.0,
    oldPriceUSD: 85.0,
    rating: 4.7,
    reviews: 418,
    tag: null,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 5,
    category: "women",
    brand: "VELVET Touch",
    title: "Свитер объёмной вязки из мягкой мериносовой шерсти",
    priceUSD: 52.0,
    oldPriceUSD: 79.0,
    rating: 4.9,
    reviews: 1530,
    tag: "Хит продаж",
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 6,
    category: "kids",
    brand: "MINI Club",
    title: "Костюм спортивный детский: свитшот и джоггеры из хлопка",
    priceUSD: 34.0,
    oldPriceUSD: 46.0,
    rating: 4.8,
    reviews: 512,
    tag: "−26%",
    image:
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 7,
    category: "men",
    brand: "DENIM Co.",
    title: "Джинсы прямого кроя Regular Fit из плотного денима",
    priceUSD: 49.0,
    oldPriceUSD: 65.0,
    rating: 4.8,
    reviews: 970,
    tag: null,
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 8,
    category: "women",
    brand: "AURA Wear",
    title: "Платье миди струящееся с длинным рукавом",
    priceUSD: 58.0,
    oldPriceUSD: 84.0,
    rating: 4.9,
    reviews: 734,
    tag: "Новинка",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 9,
    category: "kids",
    brand: "KIDS Joy",
    title: "Куртка-ветровка непромокаемая с капюшоном, яркая",
    priceUSD: 39.0,
    oldPriceUSD: 55.0,
    rating: 4.7,
    reviews: 329,
    tag: null,
    image:
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 10,
    category: "men",
    brand: "URBAN Fit",
    title: "Футболка базовая из органического хлопка, плотность 240 г/м²",
    priceUSD: 19.0,
    oldPriceUSD: 28.0,
    rating: 4.9,
    reviews: 2890,
    tag: "Топ рейтинг",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 11,
    category: "women",
    brand: "LINA Studio",
    title: "Жакет приталенный костюмный с акцентными пуговицами",
    priceUSD: 74.0,
    oldPriceUSD: 105.0,
    rating: 4.8,
    reviews: 412,
    tag: null,
    image:
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 12,
    category: "kids",
    brand: "MINI Club",
    title: "Джинсовый сарафан для девочки с регулируемыми лямками",
    priceUSD: 29.0,
    oldPriceUSD: 40.0,
    rating: 4.9,
    reviews: 264,
    tag: "Новинка",
    image:
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80",
  },
]);
const categories = [
  { id: "all", label: "Вся одежда", icon: "✨" },
  { id: "men", label: "Мужская одежда", icon: "👔" },
  { id: "women", label: "Женская одежда", icon: "👗" },
  { id: "kids", label: "Детская одежда", icon: "🧸" },
];

export { heroSlides, products, categories };
