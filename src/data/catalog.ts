// Guide catalog transcribed from frontdesko.app's live pages.
// Every URL is verified live by `npm run check-urls`.

export interface CatalogEntry {
  label: string;
  url: string;
  /** lower-case tokens matched against the user's property_type / country input */
  keywords: string[];
}

export const PROPERTY_TYPES: CatalogEntry[] = [
  { label: "Small hotel", url: "https://frontdesko.app/small-hotel-management-software", keywords: ["small", "small hotel", "independent"] },
  { label: "Boutique hotel", url: "https://frontdesko.app/boutique-hotel-management-software", keywords: ["boutique"] },
  { label: "Bed & breakfast", url: "https://frontdesko.app/bed-and-breakfast-management-software", keywords: ["b&b", "bnb", "bed and breakfast", "bed & breakfast"] },
  { label: "Guest house", url: "https://frontdesko.app/guest-house-management-software", keywords: ["guest house", "guesthouse"] },
  { label: "Motel", url: "https://frontdesko.app/motel-management-software", keywords: ["motel"] },
  { label: "Inn", url: "https://frontdesko.app/inn-management-software", keywords: ["inn"] },
  { label: "Villa", url: "https://frontdesko.app/villa-management-software", keywords: ["villa"] },
  { label: "Homestay", url: "https://frontdesko.app/homestay-management-software", keywords: ["homestay"] },
  { label: "Hostel", url: "https://frontdesko.app/hostel-management-software", keywords: ["hostel", "backpacker"] },
  { label: "Lodge", url: "https://frontdesko.app/lodge-management-software", keywords: ["lodge"] },
  { label: "Resort", url: "https://frontdesko.app/resort-management-software", keywords: ["resort"] },
  { label: "Apart-hotel", url: "https://frontdesko.app/apart-hotel-management-software", keywords: ["apart", "aparthotel", "apart-hotel"] },
  { label: "Serviced apartment", url: "https://frontdesko.app/serviced-apartment-management-software", keywords: ["serviced apartment", "apartment"] },
  { label: "Vacation rental", url: "https://frontdesko.app/vacation-rental-management-software", keywords: ["vacation rental", "holiday rental", "airbnb"] },
  { label: "Hotel group / multi-property", url: "https://frontdesko.app/hotel-group-management-software", keywords: ["group", "chain", "multi", "multi-property", "portfolio"] },
  { label: "Hotel (general guide)", url: "https://frontdesko.app/hotel-management-software", keywords: ["hotel"] },
];

export const COUNTRIES: CatalogEntry[] = [
  { label: "Australia", url: "https://frontdesko.app/hotel-management-software-australia", keywords: ["australia", "au"] },
  { label: "Brazil", url: "https://frontdesko.app/hotel-management-software-brazil", keywords: ["brazil", "br"] },
  { label: "Canada", url: "https://frontdesko.app/hotel-management-software-canada", keywords: ["canada", "ca"] },
  { label: "Dubai / UAE", url: "https://frontdesko.app/hotel-management-software-dubai", keywords: ["dubai", "uae", "emirates"] },
  { label: "France", url: "https://frontdesko.app/hotel-management-software-france", keywords: ["france", "fr"] },
  { label: "Germany", url: "https://frontdesko.app/hotel-management-software-germany", keywords: ["germany", "de"] },
  { label: "India", url: "https://frontdesko.app/hotel-management-software-india", keywords: ["india", "in"] },
  { label: "Indonesia", url: "https://frontdesko.app/hotel-management-software-indonesia", keywords: ["indonesia", "bali", "id"] },
  { label: "Italy", url: "https://frontdesko.app/hotel-management-software-italy", keywords: ["italy", "it"] },
  { label: "Kenya", url: "https://frontdesko.app/hotel-management-software-kenya", keywords: ["kenya", "ke"] },
  { label: "Malaysia", url: "https://frontdesko.app/hotel-management-software-malaysia", keywords: ["malaysia", "my"] },
  { label: "Maldives", url: "https://frontdesko.app/hotel-management-software-maldives", keywords: ["maldives", "mv"] },
  { label: "Mexico", url: "https://frontdesko.app/hotel-management-software-mexico", keywords: ["mexico", "mx"] },
  { label: "Nigeria", url: "https://frontdesko.app/hotel-management-software-nigeria", keywords: ["nigeria", "ng"] },
  { label: "Philippines", url: "https://frontdesko.app/hotel-management-software-philippines", keywords: ["philippines", "ph"] },
  { label: "Portugal", url: "https://frontdesko.app/hotel-management-software-portugal", keywords: ["portugal", "pt"] },
  { label: "Saudi Arabia", url: "https://frontdesko.app/hotel-management-software-saudi-arabia", keywords: ["saudi", "saudi arabia", "ksa", "sa"] },
  { label: "South Africa", url: "https://frontdesko.app/hotel-management-software-south-africa", keywords: ["south africa", "za"] },
  { label: "Spain", url: "https://frontdesko.app/hotel-management-software-spain", keywords: ["spain", "es"] },
  { label: "Thailand", url: "https://frontdesko.app/hotel-management-software-thailand", keywords: ["thailand", "th"] },
  { label: "Turkey", url: "https://frontdesko.app/hotel-management-software-turkey", keywords: ["turkey", "türkiye", "tr"] },
  { label: "United Kingdom", url: "https://frontdesko.app/hotel-management-software-uk", keywords: ["uk", "united kingdom", "britain", "england"] },
  { label: "United States", url: "https://frontdesko.app/hotel-management-software-usa", keywords: ["usa", "united states", "us", "america"] },
  { label: "Vietnam", url: "https://frontdesko.app/hotel-management-software-vietnam", keywords: ["vietnam", "vn"] },
];
