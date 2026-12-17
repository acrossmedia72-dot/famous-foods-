/**
 * Famous Foods — central media map.
 * Put a file in /public/media/ and write its path here, e.g. "HERO-VIDEO": "/media/hero.mp4".
 * Videos may also take a poster: "HERO-VIDEO": { src: "/media/hero.mp4", poster: "/media/hero.jpg" }
 * Empty string = the futuristic empty slot is shown. Full list with sizes: MEDIA-SLOTS.md
 */
export type MediaValue = string | { src: string; poster?: string };

export const media: Record<string, MediaValue> = {
  "HERO-IMAGE": "", // Home — hero
  "HOME-KITCHEN": "", // Home — why Famous Foods
  "CAT-GGP": "", // Home — shop by category · shop menu
  "CAT-BIRISTA": "", // Home — shop by category · shop menu
  "CAT-VEG-MASALA": "", // Home — shop by category · shop menu
  "CAT-NONVEG-MASALA": "", // Home — shop by category · shop menu
  "CAT-PICKLES": "", // Home — shop by category · shop menu
  "CAT-GHEE": "", // Home — shop by category · shop menu
  "CAT-CHAI": "", // Home — shop by category · shop menu
  "CAT-COMBOS": "", // Home — shop by category · shop menu
  "KIT-BIRYANI": "", // Home — combo spotlight
  "STORY-01": "", // About — from our kitchen to yours (step 1)
  "STORY-02": "", // About — from our kitchen to yours (step 2)
  "STORY-03": "", // About — from our kitchen to yours (step 3)
  "WHOLESALE-HERO": "", // Wholesale — hero
  "CLIENT-01": "", // Wholesale — where our products go
  "CLIENT-02": "", // Wholesale — where our products go
  "CLIENT-03": "", // Wholesale — where our products go
  "CLIENT-04": "", // Wholesale — where our products go
  "CLIENT-05": "", // Wholesale — where our products go
  "CLIENT-06": "", // Wholesale — where our products go
  "CLIENT-07": "", // Wholesale — where our products go
  "CLIENT-08": "", // Wholesale — where our products go
  "CLIENT-09": "", // Wholesale — where our products go
  "ABOUT-SHOP": "", // About — hero
  "ABOUT-FOUNDER": "", // About — family
  "ABOUT-NEXTGEN": "", // About — family
  "PROCESS-01": "", // About — how we make it
  "PROCESS-02": "", // About — how we make it
  "PROCESS-03": "", // About — how we make it
  "PROCESS-04": "", // About — how we make it
  "CONTACT-SHOP-01": "", // Contact — visit our shop
  "CONTACT-SHOP-02": "", // Contact — visit our shop
  "CONTACT-SHOP-03": "", // Contact — visit our shop
  "CONTACT-SHOP-04": "", // Contact — visit our shop
  "RECIPE-HYDERABADI-CHICKEN-DUM-BIRYANI": "", // Recipes — Hyderabadi Chicken Dum Biryani
  "RECIPE-PANEER-BUTTER-MASALA": "", // Recipes — Paneer Butter Masala
  "RECIPE-MASALA-CHAI": "", // Recipes — Masala Chai
  "RECIPE-PUNJABI-CHOLE": "", // Recipes — Punjabi Chole
  "RECIPE-BUTTER-CHICKEN": "", // Recipes — Butter Chicken
  "RECIPE-VEG-DUM-BIRYANI": "", // Recipes — Veg Dum Biryani
  "PRODUCT-GINGER-GARLIC-PASTE-1": "", // Product — Ginger Garlic Paste
  "PRODUCT-GINGER-GARLIC-PASTE-2": "", // Product — Ginger Garlic Paste
  "PRODUCT-GINGER-GARLIC-PASTE-3": "", // Product — Ginger Garlic Paste
  "PRODUCT-GINGER-GARLIC-PASTE-4": "", // Product — Ginger Garlic Paste
  "PRODUCT-GOLDEN-BIRISTA-1": "", // Product — Fried Onion (Birista)
  "PRODUCT-GOLDEN-BIRISTA-2": "", // Product — Fried Onion (Birista)
  "PRODUCT-GOLDEN-BIRISTA-3": "", // Product — Fried Onion (Birista)
  "PRODUCT-GOLDEN-BIRISTA-4": "", // Product — Fried Onion (Birista)
  "PRODUCT-CHICKEN-ANGARA-MASALA-1": "", // Product — Chicken Angara Masala
  "PRODUCT-CHICKEN-ANGARA-MASALA-2": "", // Product — Chicken Angara Masala
  "PRODUCT-CHICKEN-ANGARA-MASALA-3": "", // Product — Chicken Angara Masala
  "PRODUCT-CHICKEN-ANGARA-MASALA-4": "", // Product — Chicken Angara Masala
  "PRODUCT-BUTTER-CHICKEN-MASALA-1": "", // Product — Butter Chicken Masala
  "PRODUCT-BUTTER-CHICKEN-MASALA-2": "", // Product — Butter Chicken Masala
  "PRODUCT-BUTTER-CHICKEN-MASALA-3": "", // Product — Butter Chicken Masala
  "PRODUCT-BUTTER-CHICKEN-MASALA-4": "", // Product — Butter Chicken Masala
  "PRODUCT-ACHARI-CHICKEN-MASALA-1": "", // Product — Achari Chicken Masala
  "PRODUCT-ACHARI-CHICKEN-MASALA-2": "", // Product — Achari Chicken Masala
  "PRODUCT-ACHARI-CHICKEN-MASALA-3": "", // Product — Achari Chicken Masala
  "PRODUCT-ACHARI-CHICKEN-MASALA-4": "", // Product — Achari Chicken Masala
  "PRODUCT-AFGHANI-CHICKEN-MASALA-1": "", // Product — Afghani Chicken Masala
  "PRODUCT-AFGHANI-CHICKEN-MASALA-2": "", // Product — Afghani Chicken Masala
  "PRODUCT-AFGHANI-CHICKEN-MASALA-3": "", // Product — Afghani Chicken Masala
  "PRODUCT-AFGHANI-CHICKEN-MASALA-4": "", // Product — Afghani Chicken Masala
  "PRODUCT-MUTTON-CHICKEN-BIRYANI-MASALA-1": "", // Product — Mutton / Chicken Biryani Masala
  "PRODUCT-MUTTON-CHICKEN-BIRYANI-MASALA-2": "", // Product — Mutton / Chicken Biryani Masala
  "PRODUCT-MUTTON-CHICKEN-BIRYANI-MASALA-3": "", // Product — Mutton / Chicken Biryani Masala
  "PRODUCT-MUTTON-CHICKEN-BIRYANI-MASALA-4": "", // Product — Mutton / Chicken Biryani Masala
  "PRODUCT-CHICKEN-CHANGEZI-MASALA-1": "", // Product — Chicken Changezi Masala
  "PRODUCT-CHICKEN-CHANGEZI-MASALA-2": "", // Product — Chicken Changezi Masala
  "PRODUCT-CHICKEN-CHANGEZI-MASALA-3": "", // Product — Chicken Changezi Masala
  "PRODUCT-CHICKEN-CHANGEZI-MASALA-4": "", // Product — Chicken Changezi Masala
  "PRODUCT-CHICKEN-FRY-MASALA-1": "", // Product — Chicken Fry Masala
  "PRODUCT-CHICKEN-FRY-MASALA-2": "", // Product — Chicken Fry Masala
  "PRODUCT-CHICKEN-FRY-MASALA-3": "", // Product — Chicken Fry Masala
  "PRODUCT-CHICKEN-FRY-MASALA-4": "", // Product — Chicken Fry Masala
  "PRODUCT-CHICKEN-KOLHAPURI-MASALA-1": "", // Product — Chicken Kolhapuri Masala
  "PRODUCT-CHICKEN-KOLHAPURI-MASALA-2": "", // Product — Chicken Kolhapuri Masala
  "PRODUCT-CHICKEN-KOLHAPURI-MASALA-3": "", // Product — Chicken Kolhapuri Masala
  "PRODUCT-CHICKEN-KOLHAPURI-MASALA-4": "", // Product — Chicken Kolhapuri Masala
  "PRODUCT-DAL-GOSHT-MASALA-1": "", // Product — Dal Gosht Masala
  "PRODUCT-DAL-GOSHT-MASALA-2": "", // Product — Dal Gosht Masala
  "PRODUCT-DAL-GOSHT-MASALA-3": "", // Product — Dal Gosht Masala
  "PRODUCT-DAL-GOSHT-MASALA-4": "", // Product — Dal Gosht Masala
  "PRODUCT-FISH-PRAWN-CURRY-MASALA-1": "", // Product — Fish / Prawn Curry Masala
  "PRODUCT-FISH-PRAWN-CURRY-MASALA-2": "", // Product — Fish / Prawn Curry Masala
  "PRODUCT-FISH-PRAWN-CURRY-MASALA-3": "", // Product — Fish / Prawn Curry Masala
  "PRODUCT-FISH-PRAWN-CURRY-MASALA-4": "", // Product — Fish / Prawn Curry Masala
  "PRODUCT-GOAN-FISH-PRAWN-FRY-MASALA-1": "", // Product — Goan Fish / Prawn Fry Masala
  "PRODUCT-GOAN-FISH-PRAWN-FRY-MASALA-2": "", // Product — Goan Fish / Prawn Fry Masala
  "PRODUCT-GOAN-FISH-PRAWN-FRY-MASALA-3": "", // Product — Goan Fish / Prawn Fry Masala
  "PRODUCT-GOAN-FISH-PRAWN-FRY-MASALA-4": "", // Product — Goan Fish / Prawn Fry Masala
  "PRODUCT-GREEN-KHEEMA-MASALA-1": "", // Product — Green Kheema Masala
  "PRODUCT-GREEN-KHEEMA-MASALA-2": "", // Product — Green Kheema Masala
  "PRODUCT-GREEN-KHEEMA-MASALA-3": "", // Product — Green Kheema Masala
  "PRODUCT-GREEN-KHEEMA-MASALA-4": "", // Product — Green Kheema Masala
  "PRODUCT-HYDERABADI-GREEN-CHICKEN-MASALA-1": "", // Product — Hyderabadi Green Chicken Masala
  "PRODUCT-HYDERABADI-GREEN-CHICKEN-MASALA-2": "", // Product — Hyderabadi Green Chicken Masala
  "PRODUCT-HYDERABADI-GREEN-CHICKEN-MASALA-3": "", // Product — Hyderabadi Green Chicken Masala
  "PRODUCT-HYDERABADI-GREEN-CHICKEN-MASALA-4": "", // Product — Hyderabadi Green Chicken Masala
  "PRODUCT-KABAB-MASALA-1": "", // Product — Kabab Masala
  "PRODUCT-KABAB-MASALA-2": "", // Product — Kabab Masala
  "PRODUCT-KABAB-MASALA-3": "", // Product — Kabab Masala
  "PRODUCT-KABAB-MASALA-4": "", // Product — Kabab Masala
  "PRODUCT-CHICKEN-LOLLIPOP-MASALA-1": "", // Product — Chicken Lollipop Masala
  "PRODUCT-CHICKEN-LOLLIPOP-MASALA-2": "", // Product — Chicken Lollipop Masala
  "PRODUCT-CHICKEN-LOLLIPOP-MASALA-3": "", // Product — Chicken Lollipop Masala
  "PRODUCT-CHICKEN-LOLLIPOP-MASALA-4": "", // Product — Chicken Lollipop Masala
  "PRODUCT-MUTTON-CHICKEN-GRAVY-MASALA-1": "", // Product — Mutton / Chicken Gravy Masala
  "PRODUCT-MUTTON-CHICKEN-GRAVY-MASALA-2": "", // Product — Mutton / Chicken Gravy Masala
  "PRODUCT-MUTTON-CHICKEN-GRAVY-MASALA-3": "", // Product — Mutton / Chicken Gravy Masala
  "PRODUCT-MUTTON-CHICKEN-GRAVY-MASALA-4": "", // Product — Mutton / Chicken Gravy Masala
  "PRODUCT-WHITE-MUTTON-CHICKEN-GRAVY-MASALA-1": "", // Product — White Mutton / Chicken Gravy Masala
  "PRODUCT-WHITE-MUTTON-CHICKEN-GRAVY-MASALA-2": "", // Product — White Mutton / Chicken Gravy Masala
  "PRODUCT-WHITE-MUTTON-CHICKEN-GRAVY-MASALA-3": "", // Product — White Mutton / Chicken Gravy Masala
  "PRODUCT-WHITE-MUTTON-CHICKEN-GRAVY-MASALA-4": "", // Product — White Mutton / Chicken Gravy Masala
  "PRODUCT-YAKHNI-PULAV-MASALA-1": "", // Product — Yakhni Pulav Masala
  "PRODUCT-YAKHNI-PULAV-MASALA-2": "", // Product — Yakhni Pulav Masala
  "PRODUCT-YAKHNI-PULAV-MASALA-3": "", // Product — Yakhni Pulav Masala
  "PRODUCT-YAKHNI-PULAV-MASALA-4": "", // Product — Yakhni Pulav Masala
  "PRODUCT-PANEER-BUTTER-MASALA-1": "", // Product — Paneer Butter Masala
  "PRODUCT-PANEER-BUTTER-MASALA-2": "", // Product — Paneer Butter Masala
  "PRODUCT-PANEER-BUTTER-MASALA-3": "", // Product — Paneer Butter Masala
  "PRODUCT-PANEER-BUTTER-MASALA-4": "", // Product — Paneer Butter Masala
  "PRODUCT-KADAI-PANEER-MASALA-1": "", // Product — Kadai Paneer Masala
  "PRODUCT-KADAI-PANEER-MASALA-2": "", // Product — Kadai Paneer Masala
  "PRODUCT-KADAI-PANEER-MASALA-3": "", // Product — Kadai Paneer Masala
  "PRODUCT-KADAI-PANEER-MASALA-4": "", // Product — Kadai Paneer Masala
  "PRODUCT-CHOLE-MASALA-1": "", // Product — Chole Masala
  "PRODUCT-CHOLE-MASALA-2": "", // Product — Chole Masala
  "PRODUCT-CHOLE-MASALA-3": "", // Product — Chole Masala
  "PRODUCT-CHOLE-MASALA-4": "", // Product — Chole Masala
  "PRODUCT-RAJMA-MASALA-1": "", // Product — Rajma Masala
  "PRODUCT-RAJMA-MASALA-2": "", // Product — Rajma Masala
  "PRODUCT-RAJMA-MASALA-3": "", // Product — Rajma Masala
  "PRODUCT-RAJMA-MASALA-4": "", // Product — Rajma Masala
  "PRODUCT-PAV-BHAJI-MASALA-1": "", // Product — Pav Bhaji Masala
  "PRODUCT-PAV-BHAJI-MASALA-2": "", // Product — Pav Bhaji Masala
  "PRODUCT-PAV-BHAJI-MASALA-3": "", // Product — Pav Bhaji Masala
  "PRODUCT-PAV-BHAJI-MASALA-4": "", // Product — Pav Bhaji Masala
  "PRODUCT-VEG-BIRYANI-MASALA-1": "", // Product — Veg Biryani Masala
  "PRODUCT-VEG-BIRYANI-MASALA-2": "", // Product — Veg Biryani Masala
  "PRODUCT-VEG-BIRYANI-MASALA-3": "", // Product — Veg Biryani Masala
  "PRODUCT-VEG-BIRYANI-MASALA-4": "", // Product — Veg Biryani Masala
  "PRODUCT-DAL-TADKA-MASALA-1": "", // Product — Dal Tadka Masala
  "PRODUCT-DAL-TADKA-MASALA-2": "", // Product — Dal Tadka Masala
  "PRODUCT-DAL-TADKA-MASALA-3": "", // Product — Dal Tadka Masala
  "PRODUCT-DAL-TADKA-MASALA-4": "", // Product — Dal Tadka Masala
  "PRODUCT-SAMBHAR-MASALA-1": "", // Product — Sambhar Masala
  "PRODUCT-SAMBHAR-MASALA-2": "", // Product — Sambhar Masala
  "PRODUCT-SAMBHAR-MASALA-3": "", // Product — Sambhar Masala
  "PRODUCT-SAMBHAR-MASALA-4": "", // Product — Sambhar Masala
  "PRODUCT-PURE-DESI-COW-GHEE-1": "", // Product — Pure Desi Cow Ghee
  "PRODUCT-PURE-DESI-COW-GHEE-2": "", // Product — Pure Desi Cow Ghee
  "PRODUCT-PURE-DESI-COW-GHEE-3": "", // Product — Pure Desi Cow Ghee
  "PRODUCT-PURE-DESI-COW-GHEE-4": "", // Product — Pure Desi Cow Ghee
  "PRODUCT-STRONG-CTC-CHAI-PATTI-1": "", // Product — Chai Patti
  "PRODUCT-STRONG-CTC-CHAI-PATTI-2": "", // Product — Chai Patti
  "PRODUCT-STRONG-CTC-CHAI-PATTI-3": "", // Product — Chai Patti
  "PRODUCT-STRONG-CTC-CHAI-PATTI-4": "", // Product — Chai Patti
  "PRODUCT-MANGO-PICKLE-1": "", // Product — Mango Pickle
  "PRODUCT-MANGO-PICKLE-2": "", // Product — Mango Pickle
  "PRODUCT-MANGO-PICKLE-3": "", // Product — Mango Pickle
  "PRODUCT-MANGO-PICKLE-4": "", // Product — Mango Pickle
  "PRODUCT-RAW-MANGO-PICKLE-1": "", // Product — Raw Mango Pickle
  "PRODUCT-RAW-MANGO-PICKLE-2": "", // Product — Raw Mango Pickle
  "PRODUCT-RAW-MANGO-PICKLE-3": "", // Product — Raw Mango Pickle
  "PRODUCT-RAW-MANGO-PICKLE-4": "", // Product — Raw Mango Pickle
  "PRODUCT-VEGETABLE-PICKLE-1": "", // Product — Vegetable Pickle
  "PRODUCT-VEGETABLE-PICKLE-2": "", // Product — Vegetable Pickle
  "PRODUCT-VEGETABLE-PICKLE-3": "", // Product — Vegetable Pickle
  "PRODUCT-VEGETABLE-PICKLE-4": "", // Product — Vegetable Pickle
  "PRODUCT-FRESH-LEMON-PICKLE-1": "", // Product — Fresh Lemon Pickle
  "PRODUCT-FRESH-LEMON-PICKLE-2": "", // Product — Fresh Lemon Pickle
  "PRODUCT-FRESH-LEMON-PICKLE-3": "", // Product — Fresh Lemon Pickle
  "PRODUCT-FRESH-LEMON-PICKLE-4": "", // Product — Fresh Lemon Pickle
  "PRODUCT-CHILLI-PICKLE-1": "", // Product — Chilli Pickle
  "PRODUCT-CHILLI-PICKLE-2": "", // Product — Chilli Pickle
  "PRODUCT-CHILLI-PICKLE-3": "", // Product — Chilli Pickle
  "PRODUCT-CHILLI-PICKLE-4": "", // Product — Chilli Pickle
  "PRODUCT-THE-BIRYANI-KIT-1": "", // Product — The Biryani Kit
  "PRODUCT-THE-BIRYANI-KIT-2": "", // Product — The Biryani Kit
  "PRODUCT-THE-BIRYANI-KIT-3": "", // Product — The Biryani Kit
  "PRODUCT-THE-BIRYANI-KIT-4": "", // Product — The Biryani Kit
  "PRODUCT-CURRY-NIGHT-BOX-1": "", // Product — Curry Night Box
  "PRODUCT-CURRY-NIGHT-BOX-2": "", // Product — Curry Night Box
  "PRODUCT-CURRY-NIGHT-BOX-3": "", // Product — Curry Night Box
  "PRODUCT-CURRY-NIGHT-BOX-4": "", // Product — Curry Night Box
  "PRODUCT-BUILD-YOUR-OWN-MASALA-BOX-1": "", // Product — Build Your Own Masala Box
  "PRODUCT-BUILD-YOUR-OWN-MASALA-BOX-2": "", // Product — Build Your Own Masala Box
  "PRODUCT-BUILD-YOUR-OWN-MASALA-BOX-3": "", // Product — Build Your Own Masala Box
  "PRODUCT-BUILD-YOUR-OWN-MASALA-BOX-4": "", // Product — Build Your Own Masala Box
  "PRODUCT-CHAI-AND-ACHAAR-GIFT-HAMPER-1": "", // Product — Chai & Achaar Gift Hamper
  "PRODUCT-CHAI-AND-ACHAAR-GIFT-HAMPER-2": "", // Product — Chai & Achaar Gift Hamper
  "PRODUCT-CHAI-AND-ACHAAR-GIFT-HAMPER-3": "", // Product — Chai & Achaar Gift Hamper
  "PRODUCT-CHAI-AND-ACHAAR-GIFT-HAMPER-4": "", // Product — Chai & Achaar Gift Hamper
  "PRODUCT-FESTIVE-HAMPER-1": "", // Product — Festive Hamper
  "PRODUCT-FESTIVE-HAMPER-2": "", // Product — Festive Hamper
  "PRODUCT-FESTIVE-HAMPER-3": "", // Product — Festive Hamper
  "PRODUCT-FESTIVE-HAMPER-4": "", // Product — Festive Hamper
};
