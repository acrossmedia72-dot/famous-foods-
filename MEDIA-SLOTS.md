# Media slots

Every photo and video on the site is a **media slot**. Empty slots show a styled placeholder; to fill one, put the file in `public/media/` and set its path in `data/media.ts`.

- Images: JPG/WebP/AVIF, at least 1600px on the long side (product packs 1200×1500).
- Videos: MP4 (H.264), muted, under 4 MB, 6–15 s loops. Add a `poster` JPG for each video.
- Keep the stated ratio — layouts never jump when media is added.

| Slot id | Page / section | Type | Ratio | What to shoot |
|---|---|---|---|---|
| `HERO-VIDEO` | Home — hero | video | 4:5 | Spices in slow motion: chilli, turmeric and cardamom bursting outward on black, warm side-light |
| `CAT-GGP` | Home — shop by category · header mega-menu | image | 3:4 | Ginger Garlic Paste: moody top-down shot on stone/brass |
| `CAT-BIRISTA` | Home — shop by category · header mega-menu | image | 3:4 | Fresh Fried Onions (Birista): moody top-down shot on stone/brass |
| `CAT-VEG-MASALA` | Home — shop by category · header mega-menu | image | 3:4 | Veg Ready-to-Cook Masalas: moody top-down shot on stone/brass |
| `CAT-NONVEG-MASALA` | Home — shop by category · header mega-menu | image | 3:4 | Non-Veg Ready-to-Cook Masalas: moody top-down shot on stone/brass |
| `CAT-PICKLES` | Home — shop by category · header mega-menu | image | 3:4 | Pickles: moody top-down shot on stone/brass |
| `CAT-GHEE` | Home — shop by category · header mega-menu | image | 3:4 | Desi Cow Ghee: moody top-down shot on stone/brass |
| `CAT-CHAI` | Home — shop by category · header mega-menu | image | 3:4 | Chai Patti: moody top-down shot on stone/brass |
| `CAT-COMBOS` | Home — shop by category · header mega-menu | image | 3:4 | Combos & Gift Hampers: moody top-down shot on stone/brass |
| `KIT-BIRYANI` | Home — Biryani Kit feature | image | 21:9 | Dum biryani pot opened with steam, birista, ghee and masala pack around it |
| `STORY-01` | Home — from our kitchen (step 1) | video | 1:1 | Fresh garlic and ginger being ground into paste |
| `STORY-02` | Home — from our kitchen (step 2) | video | 1:1 | Sliced onions frying into golden birista |
| `STORY-03` | Home — from our kitchen (step 3) | video | 1:1 | Whole spices roasting, then ground into masala |
| `INSTA-01` | Home — Instagram strip | image | 1:1 | Square Instagram post / reel cover |
| `INSTA-02` | Home — Instagram strip | image | 1:1 | Square Instagram post / reel cover |
| `INSTA-03` | Home — Instagram strip | image | 1:1 | Square Instagram post / reel cover |
| `INSTA-04` | Home — Instagram strip | image | 1:1 | Square Instagram post / reel cover |
| `INSTA-05` | Home — Instagram strip | image | 1:1 | Square Instagram post / reel cover |
| `INSTA-06` | Home — Instagram strip | image | 1:1 | Square Instagram post / reel cover |
| `WHOLESALE-HERO` | Wholesale — hero | video | 16:9 | Commercial kitchen: bulk birista and paste being packed in large tubs |
| `CLIENT-01` | Wholesale — where our products go | image | 3:4 | Sample Biryani House, Mira Road Mumbai — photo of the place (only with permission) |
| `CLIENT-02` | Wholesale — where our products go | image | 1:1 | Sample Banquet & Lawns, Ghodbunder Road Thane — photo of the place (only with permission) |
| `CLIENT-03` | Wholesale — where our products go | image | 4:5 | Sample Wedding Caterers, Bhendi Bazaar Mumbai — photo of the place (only with permission) |
| `CLIENT-04` | Wholesale — where our products go | image | 3:4 | Sample Cloud Kitchen, Kondhwa Pune — photo of the place (only with permission) |
| `CLIENT-05` | Wholesale — where our products go | image | 1:1 | Sample Supermarket, Bhayandar Mumbai — photo of the place (only with permission) |
| `CLIENT-06` | Wholesale — where our products go | image | 4:5 | Sample Darbar Restaurant, Tolichowki Hyderabad — photo of the place (only with permission) |
| `CLIENT-07` | Wholesale — where our products go | image | 3:4 | Sample Grand Hotel, Frazer Town Bengaluru — photo of the place (only with permission) |
| `CLIENT-08` | Wholesale — where our products go | image | 1:1 | Sample Kebab Corner, Jama Masjid Delhi — photo of the place (only with permission) |
| `CLIENT-09` | Wholesale — where our products go | image | 4:5 | Sample Event Kitchens, Juhapura Ahmedabad — photo of the place (only with permission) |
| `ABOUT-SHOP` | About — hero | image | 16:9 | The Famous Foods shop counter in Naya Nagar, Mira Road |
| `ABOUT-FOUNDER` | About — family | image | 4:5 | Portrait of the founder at the shop |
| `ABOUT-NEXTGEN` | About — family | image | 4:5 | Portrait of the next generation |
| `PROCESS-01` | About — how we make it | image | 1:1 | Sourcing whole spices |
| `PROCESS-02` | About — how we make it | image | 1:1 | Cleaning garlic and ginger |
| `PROCESS-03` | About — how we make it | image | 1:1 | Grinding / frying in small batches |
| `PROCESS-04` | About — how we make it | image | 1:1 | Hygienic packing and sealing |
| `CONTACT-SHOP-01` | Contact — visit our shop | image | 1:1 | Inside the shop |
| `CONTACT-SHOP-02` | Contact — visit our shop | image | 1:1 | Inside the shop |
| `CONTACT-SHOP-03` | Contact — visit our shop | image | 1:1 | Inside the shop |
| `CONTACT-SHOP-04` | Contact — visit our shop | image | 1:1 | Inside the shop |
| `RECIPE-HYDERABADI-CHICKEN-DUM-BIRYANI` | Recipes — Hyderabadi Chicken Dum Biryani | image | 4:3 | Hyderabadi Chicken Dum Biryani, plated top-down with steam |
| `RECIPE-PANEER-BUTTER-MASALA` | Recipes — Paneer Butter Masala | image | 4:3 | Paneer Butter Masala, plated top-down with steam |
| `RECIPE-MASALA-CHAI` | Recipes — Masala Chai | image | 4:3 | Masala Chai, plated top-down with steam |
| `RECIPE-PUNJABI-CHOLE` | Recipes — Punjabi Chole | image | 4:3 | Punjabi Chole, plated top-down with steam |
| `RECIPE-BUTTER-CHICKEN` | Recipes — Butter Chicken | image | 4:3 | Butter Chicken, plated top-down with steam |
| `RECIPE-VEG-DUM-BIRYANI` | Recipes — Veg Dum Biryani | image | 4:3 | Veg Dum Biryani, plated top-down with steam |
| `PRODUCT-GINGER-GARLIC-PASTE-1` | Product — Classic Ginger Garlic Paste | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-GINGER-GARLIC-PASTE-2` | Product — Classic Ginger Garlic Paste | image | 4:5 | Product in use / plated |
| `PRODUCT-GINGER-GARLIC-PASTE-3` | Product — Classic Ginger Garlic Paste | image | 4:5 | Close-up texture |
| `PRODUCT-GINGER-GARLIC-PASTE-4` | Product — Classic Ginger Garlic Paste | video | 4:5 | Optional 10s video |
| `PRODUCT-GOLDEN-BIRISTA-1` | Product — Golden Birista (Fresh Fried Onions) | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-GOLDEN-BIRISTA-2` | Product — Golden Birista (Fresh Fried Onions) | image | 4:5 | Product in use / plated |
| `PRODUCT-GOLDEN-BIRISTA-3` | Product — Golden Birista (Fresh Fried Onions) | image | 4:5 | Close-up texture |
| `PRODUCT-GOLDEN-BIRISTA-4` | Product — Golden Birista (Fresh Fried Onions) | video | 4:5 | Optional 10s video |
| `PRODUCT-PANEER-BUTTER-MASALA-1` | Product — Paneer Butter Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-PANEER-BUTTER-MASALA-2` | Product — Paneer Butter Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-PANEER-BUTTER-MASALA-3` | Product — Paneer Butter Masala | image | 4:5 | Close-up texture |
| `PRODUCT-PANEER-BUTTER-MASALA-4` | Product — Paneer Butter Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-KADAI-PANEER-MASALA-1` | Product — Kadai Paneer Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-KADAI-PANEER-MASALA-2` | Product — Kadai Paneer Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-KADAI-PANEER-MASALA-3` | Product — Kadai Paneer Masala | image | 4:5 | Close-up texture |
| `PRODUCT-KADAI-PANEER-MASALA-4` | Product — Kadai Paneer Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-CHOLE-MASALA-1` | Product — Chole Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-CHOLE-MASALA-2` | Product — Chole Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-CHOLE-MASALA-3` | Product — Chole Masala | image | 4:5 | Close-up texture |
| `PRODUCT-CHOLE-MASALA-4` | Product — Chole Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-RAJMA-MASALA-1` | Product — Rajma Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-RAJMA-MASALA-2` | Product — Rajma Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-RAJMA-MASALA-3` | Product — Rajma Masala | image | 4:5 | Close-up texture |
| `PRODUCT-RAJMA-MASALA-4` | Product — Rajma Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-PAV-BHAJI-MASALA-1` | Product — Pav Bhaji Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-PAV-BHAJI-MASALA-2` | Product — Pav Bhaji Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-PAV-BHAJI-MASALA-3` | Product — Pav Bhaji Masala | image | 4:5 | Close-up texture |
| `PRODUCT-PAV-BHAJI-MASALA-4` | Product — Pav Bhaji Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-VEG-BIRYANI-MASALA-1` | Product — Veg Biryani Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-VEG-BIRYANI-MASALA-2` | Product — Veg Biryani Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-VEG-BIRYANI-MASALA-3` | Product — Veg Biryani Masala | image | 4:5 | Close-up texture |
| `PRODUCT-VEG-BIRYANI-MASALA-4` | Product — Veg Biryani Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-DAL-TADKA-MASALA-1` | Product — Dal Tadka Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-DAL-TADKA-MASALA-2` | Product — Dal Tadka Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-DAL-TADKA-MASALA-3` | Product — Dal Tadka Masala | image | 4:5 | Close-up texture |
| `PRODUCT-DAL-TADKA-MASALA-4` | Product — Dal Tadka Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-SAMBHAR-MASALA-1` | Product — Sambhar Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-SAMBHAR-MASALA-2` | Product — Sambhar Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-SAMBHAR-MASALA-3` | Product — Sambhar Masala | image | 4:5 | Close-up texture |
| `PRODUCT-SAMBHAR-MASALA-4` | Product — Sambhar Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-CHICKEN-DUM-BIRYANI-MASALA-1` | Product — Chicken Dum Biryani Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-CHICKEN-DUM-BIRYANI-MASALA-2` | Product — Chicken Dum Biryani Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-CHICKEN-DUM-BIRYANI-MASALA-3` | Product — Chicken Dum Biryani Masala | image | 4:5 | Close-up texture |
| `PRODUCT-CHICKEN-DUM-BIRYANI-MASALA-4` | Product — Chicken Dum Biryani Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-MUTTON-BIRYANI-MASALA-1` | Product — Mutton Biryani Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-MUTTON-BIRYANI-MASALA-2` | Product — Mutton Biryani Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-MUTTON-BIRYANI-MASALA-3` | Product — Mutton Biryani Masala | image | 4:5 | Close-up texture |
| `PRODUCT-MUTTON-BIRYANI-MASALA-4` | Product — Mutton Biryani Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-BUTTER-CHICKEN-MASALA-1` | Product — Butter Chicken Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-BUTTER-CHICKEN-MASALA-2` | Product — Butter Chicken Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-BUTTER-CHICKEN-MASALA-3` | Product — Butter Chicken Masala | image | 4:5 | Close-up texture |
| `PRODUCT-BUTTER-CHICKEN-MASALA-4` | Product — Butter Chicken Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-CHICKEN-CURRY-MASALA-1` | Product — Chicken Curry Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-CHICKEN-CURRY-MASALA-2` | Product — Chicken Curry Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-CHICKEN-CURRY-MASALA-3` | Product — Chicken Curry Masala | image | 4:5 | Close-up texture |
| `PRODUCT-CHICKEN-CURRY-MASALA-4` | Product — Chicken Curry Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-MUTTON-KORMA-MASALA-1` | Product — Mutton Korma Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-MUTTON-KORMA-MASALA-2` | Product — Mutton Korma Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-MUTTON-KORMA-MASALA-3` | Product — Mutton Korma Masala | image | 4:5 | Close-up texture |
| `PRODUCT-MUTTON-KORMA-MASALA-4` | Product — Mutton Korma Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-CHICKEN-65-MASALA-1` | Product — Chicken 65 Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-CHICKEN-65-MASALA-2` | Product — Chicken 65 Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-CHICKEN-65-MASALA-3` | Product — Chicken 65 Masala | image | 4:5 | Close-up texture |
| `PRODUCT-CHICKEN-65-MASALA-4` | Product — Chicken 65 Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-FISH-CURRY-MASALA-1` | Product — Fish Curry Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-FISH-CURRY-MASALA-2` | Product — Fish Curry Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-FISH-CURRY-MASALA-3` | Product — Fish Curry Masala | image | 4:5 | Close-up texture |
| `PRODUCT-FISH-CURRY-MASALA-4` | Product — Fish Curry Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-TIKKA-KEBAB-MASALA-1` | Product — Tikka / Kebab Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-TIKKA-KEBAB-MASALA-2` | Product — Tikka / Kebab Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-TIKKA-KEBAB-MASALA-3` | Product — Tikka / Kebab Masala | image | 4:5 | Close-up texture |
| `PRODUCT-TIKKA-KEBAB-MASALA-4` | Product — Tikka / Kebab Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-MANGO-PICKLE-1` | Product — Mango Pickle | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-MANGO-PICKLE-2` | Product — Mango Pickle | image | 4:5 | Product in use / plated |
| `PRODUCT-MANGO-PICKLE-3` | Product — Mango Pickle | image | 4:5 | Close-up texture |
| `PRODUCT-MANGO-PICKLE-4` | Product — Mango Pickle | video | 4:5 | Optional 10s video |
| `PRODUCT-LEMON-PICKLE-1` | Product — Lemon Pickle | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-LEMON-PICKLE-2` | Product — Lemon Pickle | image | 4:5 | Product in use / plated |
| `PRODUCT-LEMON-PICKLE-3` | Product — Lemon Pickle | image | 4:5 | Close-up texture |
| `PRODUCT-LEMON-PICKLE-4` | Product — Lemon Pickle | video | 4:5 | Optional 10s video |
| `PRODUCT-MIXED-VEG-PICKLE-1` | Product — Mixed Veg Pickle | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-MIXED-VEG-PICKLE-2` | Product — Mixed Veg Pickle | image | 4:5 | Product in use / plated |
| `PRODUCT-MIXED-VEG-PICKLE-3` | Product — Mixed Veg Pickle | image | 4:5 | Close-up texture |
| `PRODUCT-MIXED-VEG-PICKLE-4` | Product — Mixed Veg Pickle | video | 4:5 | Optional 10s video |
| `PRODUCT-GREEN-CHILLI-PICKLE-1` | Product — Green Chilli Pickle | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-GREEN-CHILLI-PICKLE-2` | Product — Green Chilli Pickle | image | 4:5 | Product in use / plated |
| `PRODUCT-GREEN-CHILLI-PICKLE-3` | Product — Green Chilli Pickle | image | 4:5 | Close-up texture |
| `PRODUCT-GREEN-CHILLI-PICKLE-4` | Product — Green Chilli Pickle | video | 4:5 | Optional 10s video |
| `PRODUCT-GARLIC-PICKLE-1` | Product — Garlic Pickle | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-GARLIC-PICKLE-2` | Product — Garlic Pickle | image | 4:5 | Product in use / plated |
| `PRODUCT-GARLIC-PICKLE-3` | Product — Garlic Pickle | image | 4:5 | Close-up texture |
| `PRODUCT-GARLIC-PICKLE-4` | Product — Garlic Pickle | video | 4:5 | Optional 10s video |
| `PRODUCT-PURE-DESI-COW-GHEE-1` | Product — Pure Desi Cow Ghee | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-PURE-DESI-COW-GHEE-2` | Product — Pure Desi Cow Ghee | image | 4:5 | Product in use / plated |
| `PRODUCT-PURE-DESI-COW-GHEE-3` | Product — Pure Desi Cow Ghee | image | 4:5 | Close-up texture |
| `PRODUCT-PURE-DESI-COW-GHEE-4` | Product — Pure Desi Cow Ghee | video | 4:5 | Optional 10s video |
| `PRODUCT-STRONG-CTC-CHAI-PATTI-1` | Product — Strong CTC Chai Patti | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-STRONG-CTC-CHAI-PATTI-2` | Product — Strong CTC Chai Patti | image | 4:5 | Product in use / plated |
| `PRODUCT-STRONG-CTC-CHAI-PATTI-3` | Product — Strong CTC Chai Patti | image | 4:5 | Close-up texture |
| `PRODUCT-STRONG-CTC-CHAI-PATTI-4` | Product — Strong CTC Chai Patti | video | 4:5 | Optional 10s video |
| `PRODUCT-MASALA-CHAI-BLEND-1` | Product — Masala Chai Blend | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-MASALA-CHAI-BLEND-2` | Product — Masala Chai Blend | image | 4:5 | Product in use / plated |
| `PRODUCT-MASALA-CHAI-BLEND-3` | Product — Masala Chai Blend | image | 4:5 | Close-up texture |
| `PRODUCT-MASALA-CHAI-BLEND-4` | Product — Masala Chai Blend | video | 4:5 | Optional 10s video |
| `PRODUCT-THE-BIRYANI-KIT-1` | Product — The Biryani Kit | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-THE-BIRYANI-KIT-2` | Product — The Biryani Kit | image | 4:5 | Product in use / plated |
| `PRODUCT-THE-BIRYANI-KIT-3` | Product — The Biryani Kit | image | 4:5 | Close-up texture |
| `PRODUCT-THE-BIRYANI-KIT-4` | Product — The Biryani Kit | video | 4:5 | Optional 10s video |
| `PRODUCT-CURRY-NIGHT-BOX-1` | Product — Curry Night Box | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-CURRY-NIGHT-BOX-2` | Product — Curry Night Box | image | 4:5 | Product in use / plated |
| `PRODUCT-CURRY-NIGHT-BOX-3` | Product — Curry Night Box | image | 4:5 | Close-up texture |
| `PRODUCT-CURRY-NIGHT-BOX-4` | Product — Curry Night Box | video | 4:5 | Optional 10s video |
| `PRODUCT-BUILD-YOUR-OWN-MASALA-BOX-1` | Product — Build Your Own Masala Box | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-BUILD-YOUR-OWN-MASALA-BOX-2` | Product — Build Your Own Masala Box | image | 4:5 | Product in use / plated |
| `PRODUCT-BUILD-YOUR-OWN-MASALA-BOX-3` | Product — Build Your Own Masala Box | image | 4:5 | Close-up texture |
| `PRODUCT-BUILD-YOUR-OWN-MASALA-BOX-4` | Product — Build Your Own Masala Box | video | 4:5 | Optional 10s video |
| `PRODUCT-CHAI-AND-ACHAAR-GIFT-HAMPER-1` | Product — Chai & Achaar Gift Hamper | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-CHAI-AND-ACHAAR-GIFT-HAMPER-2` | Product — Chai & Achaar Gift Hamper | image | 4:5 | Product in use / plated |
| `PRODUCT-CHAI-AND-ACHAAR-GIFT-HAMPER-3` | Product — Chai & Achaar Gift Hamper | image | 4:5 | Close-up texture |
| `PRODUCT-CHAI-AND-ACHAAR-GIFT-HAMPER-4` | Product — Chai & Achaar Gift Hamper | video | 4:5 | Optional 10s video |
| `PRODUCT-FESTIVE-HAMPER-1` | Product — Festive Hamper | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-FESTIVE-HAMPER-2` | Product — Festive Hamper | image | 4:5 | Product in use / plated |
| `PRODUCT-FESTIVE-HAMPER-3` | Product — Festive Hamper | image | 4:5 | Close-up texture |
| `PRODUCT-FESTIVE-HAMPER-4` | Product — Festive Hamper | video | 4:5 | Optional 10s video |

Re-generate this list after adding products, recipes or clients: `node scripts/generate-media-slots.mjs` (keeps paths you already filled).
