export type ProductItem = {
  id: string;
  index: string;
  title: string;
  description: string;
  specs: string[];
};

export const products: ProductItem[] = [
  {
    id: "kart-oxuyucu",
    index: "01 / 06",
    title: "Kart oxuyucu",
    description:
      "Sürətli ödəniş axını üçün stabil, gündəlik işə uyğun terminal inteqrasiyası.",
    specs: ["Sürətli əməliyyat", "Stabil bağlantı", "Biznes inteqrasiyası"],
  },
  {
    id: "monitor",
    index: "02 / 06",
    title: "Monitor",
    description:
      "Satış nöqtəsində aydın görünən, idarəetməni rahatlaşdıran ekran həlli.",
    specs: ["Aydın görüntü", "Davamlı istifadə", "İş axını uyğunluğu"],
  },
  {
    id: "terezi",
    index: "03 / 06",
    title: "Tərəzi",
    description:
      "Pərakəndə satış və anbar əməliyyatlarında ölçünü sistemə bağlayan avadanlıq.",
    specs: ["Dəqiq ölçü", "Sistemə ötürmə", "Kassa uyğunluğu"],
  },
  {
    id: "printer",
    index: "04 / 06",
    title: "Printer",
    description:
      "Qəbz, etiket və daxili sənəd axınını fasiləsiz saxlayan çap infrastrukturu.",
    specs: ["Sürətli çap", "Gündəlik etibarlılıq", "Çoxlu ssenari dəstəyi"],
  },
  {
    id: "skaner",
    index: "05 / 06",
    title: "Skaner",
    description:
      "Məhsul, barkod və əməliyyat axınını sürətləndirən oxuma həlli.",
    specs: ["Axıcı oxuma", "Kassa ilə uyğunluq", "Davamlı performans"],
  },
  {
    id: "satis-sistemleri",
    index: "06 / 06",
    title: "Satış sistemləri",
    description:
      "POS, proqram təminatı və avadanlığı vahid idarəetmə nöqtəsində birləşdirən həll.",
    specs: ["Vahid ekosistem", "Çox cihaz bağlantısı", "Nəzarət hissi"],
  },
];
