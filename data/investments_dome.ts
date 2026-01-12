import { InvestmentsProps } from "@/interfaces/investments";

export const investments: InvestmentsProps[] = [
  {
    title: "منتجع أكواخ السحاب السياحي",
    investmentLocation: "أبها - السودة",
    investmentImage: "/assets/resort.jpg",
    investmentType: "سياحي",
    Coast: 15000000,
    Contact:
      "الاسم: أحمد العسيري | الهاتف: 0551234567 | البريد الإلكتروني: ahmed@asir-invest.sa",
    Date: "01 يناير 2026 - 01 يناير 2028",
    Description: "منتجع سياحي فاخر يضم 20 كوخاً خشبياً بإطلالة مباشرة على منحدرات السودة الجبلية",
    key: "1",
  },
  {
    title: "فندق ومركز مؤتمرات تلال عسير",
    investmentLocation: "خميس مشيط",
    investmentImage: "/assets/hotel.jpg",
    investmentType: "سياحي/تجاري",
    Coast: 85000000,
    Contact:
      "الاسم: سعيد القحطاني | الهاتف: 0557654321 | البريد الإلكتروني: saeed@khamis-dev.sa",
    Date: "15 فبراير 2026 - 15 فبراير 2029",
    Description: "فندق فئة 5 نجوم يخدم قطاع سياحة الأعمال والمؤتمرات في قلب خميس مشيط",
    key: "2",
  },
  {
    title: "مشروع ترميم القرية التراثية",
    investmentLocation: "رجال ألمع",
    investmentImage: "/assets/heritage.jpg",
    investmentType: "سياحي/تراثي",
    Coast: 12000000,
    Contact:
      "الاسم: خالد الألمعي | الهاتف: 0559988776 | البريد الإلكتروني: khaled@almaa-heritage.sa",
    Date: "10 مارس 2026 - 10 مارس 2027",
    Description: "تحويل مباني أثرية في قرية رجال ألمع إلى نزل تراثية ومطاعم شعبية للسياح",
    key: "3",
  },
];

export const investmentsMap = new Map<string, InvestmentsProps>(
  investments.map((investment) => [investment.key, investment])
);