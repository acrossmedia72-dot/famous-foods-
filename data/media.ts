/**
 * Famous Foods — central media map.
 * Put a file in /public/media/ and write its path here, e.g. "HERO-VIDEO": "/media/hero.mp4".
 * Videos may also take a poster: "HERO-VIDEO": { src: "/media/hero.mp4", poster: "/media/hero.jpg" }
 * Empty string = the futuristic empty slot is shown. Full list with sizes: MEDIA-SLOTS.md
 */
export type MediaValue = string | { src: string; poster?: string };

export const media: Record<string, MediaValue> = {
  "HERO-VIDEO": "", // Home — hero
  "CAT-GGP": "", // Home — shop by category · header mega-menu
  "CAT-BIRISTA": "", // Home — shop by category · header mega-menu
  "CAT-VEG-MASALA": "", // Home — shop by category · header mega-menu
  "CAT-NONVEG-MASALA": "", // Home — shop by category · header mega-menu
  "CAT-PICKLES": "", // Home — shop by category · header mega-menu
  "CAT-GHEE": "", // Home — shop by category · header mega-menu
  "CAT-CHAI": "", // Home — shop by category · header mega-menu
  "CAT-COMBOS": "", // Home — shop by category · header mega-menu
  "KIT-BIRYANI": "", // Home — Biryani Kit feature
  "STORY-01": "", // Home — from our kitchen (step 1)
  "STORY-02": "", // Home — from our kitchen (step 2)
  "STORY-03": "", // Home — from our kitchen (step 3)
  "INSTA-01": "", // Home — Instagram strip
  "INSTA-02": "", // Home — Instagram strip
  "INSTA-03": "", // Home — Instagram strip
  "INSTA-04": "", // Home — Instagram strip
  "INSTA-05": "", // Home — Instagram strip
  "INSTA-06": "", // Home — Instagram strip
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
  "PRODUCT-GINGER-GARLIC-PASTE-1": "", // Product — Classic Ginger Garlic Paste
  "PRODUCT-GINGER-GARLIC-PASTE-2": "", // Product — Classic Ginger Garlic Paste
  "PRODUCT-GINGER-GARLIC-PASTE-3": "", // Product — Classic Ginger Garlic Paste
  "PRODUCT-GINGER-GARLIC-PASTE-4": "", // Product — Classic Ginger Garlic Paste
  "PRODUCT-GOLDEN-BIRISTA-1": "", // Product — Golden Birista (Fresh Fried Onions)
  "PRODUCT-GOLDEN-BIRISTA-2": "", // Product — Golden Birista (Fresh Fried Onions)
  "PRODUCT-GOLDEN-BIRISTA-3": "", // Product — Golden Birista (Fresh Fried Onions)
  "PRODUCT-GOLDEN-BIRISTA-4": "", // Product — Golden Birista (Fresh Fried Onions)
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
  "PRODUCT-CHICKEN-DUM-BIRYANI-MASALA-1": "", // Product — Chicken Dum Biryani Masala
  "PRODUCT-CHICKEN-DUM-BIRYANI-MASALA-2": "", // Product — Chicken Dum Biryani Masala
  "PRODUCT-CHICKEN-DUM-BIRYANI-MASALA-3": "", // Product — Chicken Dum Biryani Masala
  "PRODUCT-CHICKEN-DUM-BIRYANI-MASALA-4": "", // Product — Chicken Dum Biryani Masala
  "PRODUCT-MUTTON-BIRYANI-MASALA-1": "", // Product — Mutton Biryani Masala
  "PRODUCT-MUTTON-BIRYANI-MASALA-2": "", // Product — Mutton Biryani Masala
  "PRODUCT-MUTTON-BIRYANI-MASALA-3": "", // Product — Mutton Biryani Masala
  "PRODUCT-MUTTON-BIRYANI-MASALA-4": "", // Product — Mutton Biryani Masala
  "PRODUCT-BUTTER-CHICKEN-MASALA-1": "", // Product — Butter Chicken Masala
  "PRODUCT-BUTTER-CHICKEN-MASALA-2": "", // Product — Butter Chicken Masala
  "PRODUCT-BUTTER-CHICKEN-MASALA-3": "", // Product — Butter Chicken Masala
  "PRODUCT-BUTTER-CHICKEN-MASALA-4": "", // Product — Butter Chicken Masala
  "PRODUCT-CHICKEN-CURRY-MASALA-1": "", // Product — Chicken Curry Masala
  "PRODUCT-CHICKEN-CURRY-MASALA-2": "", // Product — Chicken Curry Masala
  "PRODUCT-CHICKEN-CURRY-MASALA-3": "", // Product — Chicken Curry Masala
  "PRODUCT-CHICKEN-CURRY-MASALA-4": "", // Product — Chicken Curry Masala
  "PRODUCT-MUTTON-KORMA-MASALA-1": "", // Product — Mutton Korma Masala
  "PRODUCT-MUTTON-KORMA-MASALA-2": "", // Product — Mutton Korma Masala
  "PRODUCT-MUTTON-KORMA-MASALA-3": "", // Product — Mutton Korma Masala
  "PRODUCT-MUTTON-KORMA-MASALA-4": "", // Product — Mutton Korma Masala
  "PRODUCT-CHICKEN-65-MASALA-1": "", // Product — Chicken 65 Masala
  "PRODUCT-CHICKEN-65-MASALA-2": "", // Product — Chicken 65 Masala
  "PRODUCT-CHICKEN-65-MASALA-3": "", // Product — Chicken 65 Masala
  "PRODUCT-CHICKEN-65-MASALA-4": "", // Product — Chicken 65 Masala
  "PRODUCT-FISH-CURRY-MASALA-1": "", // Product — Fish Curry Masala
  "PRODUCT-FISH-CURRY-MASALA-2": "", // Product — Fish Curry Masala
  "PRODUCT-FISH-CURRY-MASALA-3": "", // Product — Fish Curry Masala
  "PRODUCT-FISH-CURRY-MASALA-4": "", // Product — Fish Curry Masala
  "PRODUCT-TIKKA-KEBAB-MASALA-1": "", // Product — Tikka / Kebab Masala
  "PRODUCT-TIKKA-KEBAB-MASALA-2": "", // Product — Tikka / Kebab Masala
  "PRODUCT-TIKKA-KEBAB-MASALA-3": "", // Product — Tikka / Kebab Masala
  "PRODUCT-TIKKA-KEBAB-MASALA-4": "", // Product — Tikka / Kebab Masala
  "PRODUCT-MANGO-PICKLE-1": "", // Product — Mango Pickle
  "PRODUCT-MANGO-PICKLE-2": "", // Product — Mango Pickle
  "PRODUCT-MANGO-PICKLE-3": "", // Product — Mango Pickle
  "PRODUCT-MANGO-PICKLE-4": "", // Product — Mango Pickle
  "PRODUCT-LEMON-PICKLE-1": "", // Product — Lemon Pickle
  "PRODUCT-LEMON-PICKLE-2": "", // Product — Lemon Pickle
  "PRODUCT-LEMON-PICKLE-3": "", // Product — Lemon Pickle
  "PRODUCT-LEMON-PICKLE-4": "", // Product — Lemon Pickle
  "PRODUCT-MIXED-VEG-PICKLE-1": "", // Product — Mixed Veg Pickle
  "PRODUCT-MIXED-VEG-PICKLE-2": "", // Product — Mixed Veg Pickle
  "PRODUCT-MIXED-VEG-PICKLE-3": "", // Product — Mixed Veg Pickle
  "PRODUCT-MIXED-VEG-PICKLE-4": "", // Product — Mixed Veg Pickle
  "PRODUCT-GREEN-CHILLI-PICKLE-1": "", // Product — Green Chilli Pickle
  "PRODUCT-GREEN-CHILLI-PICKLE-2": "", // Product — Green Chilli Pickle
  "PRODUCT-GREEN-CHILLI-PICKLE-3": "", // Product — Green Chilli Pickle
  "PRODUCT-GREEN-CHILLI-PICKLE-4": "", // Product — Green Chilli Pickle
  "PRODUCT-GARLIC-PICKLE-1": "", // Product — Garlic Pickle
  "PRODUCT-GARLIC-PICKLE-2": "", // Product — Garlic Pickle
  "PRODUCT-GARLIC-PICKLE-3": "", // Product — Garlic Pickle
  "PRODUCT-GARLIC-PICKLE-4": "", // Product — Garlic Pickle
  "PRODUCT-PURE-DESI-COW-GHEE-1": "", // Product — Pure Desi Cow Ghee
  "PRODUCT-PURE-DESI-COW-GHEE-2": "", // Product — Pure Desi Cow Ghee
  "PRODUCT-PURE-DESI-COW-GHEE-3": "", // Product — Pure Desi Cow Ghee
  "PRODUCT-PURE-DESI-COW-GHEE-4": "", // Product — Pure Desi Cow Ghee
  "PRODUCT-STRONG-CTC-CHAI-PATTI-1": "", // Product — Strong CTC Chai Patti
  "PRODUCT-STRONG-CTC-CHAI-PATTI-2": "", // Product — Strong CTC Chai Patti
  "PRODUCT-STRONG-CTC-CHAI-PATTI-3": "", // Product — Strong CTC Chai Patti
  "PRODUCT-STRONG-CTC-CHAI-PATTI-4": "", // Product — Strong CTC Chai Patti
  "PRODUCT-MASALA-CHAI-BLEND-1": "", // Product — Masala Chai Blend
  "PRODUCT-MASALA-CHAI-BLEND-2": "", // Product — Masala Chai Blend
  "PRODUCT-MASALA-CHAI-BLEND-3": "", // Product — Masala Chai Blend
  "PRODUCT-MASALA-CHAI-BLEND-4": "", // Product — Masala Chai Blend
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
