export interface Brand {
  id: string;
  name: string;
  logo: string; // path to /public/ image
  rating: number;
  bonus: string;
  url: string;
  isMobile: boolean;
  votes: number;
}

export const brands: Brand[] = [
  {
        id: "PMU",
        name: "PMU",
        logo: "/brands/pmu.png",
        rating: 9.6,
        bonus: "JUSQU'À 100 € DE BONUS",
        url: "https://www.pmu.fr/?gclid=",
        isMobile: false,
        votes: 12450,
       
      },
  {
    id: "bwin",
    name: "Bwin",
    logo: "/brands/bwin_dark.png",
    rating: 9.6,
    bonus: "Votre mise remboursée jusqu'à 100€",
    url: "https://mediaserver.entainpartners.com/renderBanner.do?zoneId=2159573&clickid=",
    isMobile: false,
    votes: 12450,
    
  }
];
