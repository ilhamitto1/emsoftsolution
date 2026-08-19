export type SolutionItem = {
  id: string;
  title: string;
  statement: string;
  points: string[];
};

export const solutions: SolutionItem[] = [
  {
    id: "satis",
    title: "Satış sistemləri",
    statement: "Kassa nöqtəsindən idarəetməyə qədər axını birləşdirən struktur.",
    points: ["POS axını", "Ödəniş nöqtəsi", "İş tempinə uyğun konfiqurasiya"],
  },
  {
    id: "proqram",
    title: "Proqram təminatı",
    statement:
      "Əməliyyat, məlumat və nəzarət qatını biznesinizin gündəlik ritminə uyğunlaşdırırıq.",
    points: ["1C uyğunluğu", "Məlumat görünürlüğü", "İş prosesinin rəqəmsallaşması"],
  },
  {
    id: "server",
    title: "Server və infrastruktur",
    statement:
      "Arxa planda sabit işləyən, əlaqələri və məlumat axınını daşıyan texnoloji baza.",
    points: ["Şəbəkə sabitliyi", "Mərkəzi idarəetmə", "Fasiləsiz iş axını"],
  },
  {
    id: "avadanliq",
    title: "Biznes avadanlıqları",
    statement:
      "Printer, skaner, monitor və digər avadanlıqları bir-biri ilə danışan sistemə çeviririk.",
    points: ["Vahid inteqrasiya", "Fiziki iş axını", "Gündəlik performans"],
  },
];

export const solutionFinderOptions = [
  {
    id: "satis",
    label: "Satış sistemi",
    flow: ["POS", "Ödəniş", "Qəbz", "Nəzarət"],
    summary: "Satışı daha sürətli və görünən etmək üçün vahid kassa axını.",
  },
  {
    id: "restoran",
    label: "Restoran sistemi",
    flow: ["POS", "Printer", "Monitor", "Sifariş", "Kassa"],
    summary: "Zal, mətbəx və kassa arasında ritmik sifariş axını.",
  },
  {
    id: "avadanliq",
    label: "Avadanlıq",
    flow: ["Monitor", "Skaner", "Printer", "Tərəzi"],
    summary: "Fiziki cihazları biznes prosesinə uyğun konfiqurasiya.",
  },
  {
    id: "birc",
    label: "1C",
    flow: ["Məlumat", "Satış", "Anbar", "Hesabat"],
    summary: "Məlumat və əməliyyat idarəetməsini vahid rəqəmsal qat altında toplamaq.",
  },
  {
    id: "server",
    label: "Server",
    flow: ["Şəbəkə", "Stabillik", "Bağlantı", "Mərkəz"],
    summary: "Arxa planda bütün sistemləri daşıyan infrastrukturun gücləndirilməsi.",
  },
  {
    id: "proqram",
    label: "Proqram təminatı",
    flow: ["İnterfeys", "Proses", "Nəzarət", "Uyğunluq"],
    summary: "Gündəlik iş axınına uyğun işləyən proqram mühiti.",
  },
  {
    id: "diger",
    label: "Digər",
    flow: ["Analiz", "Qurulum", "İnteqrasiya", "Dəstək"],
    summary: "Hazır vəziyyətinizi analiz edib uyğun texnoloji xətti formalaşdırmaq.",
  },
] as const;
