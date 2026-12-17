# Media slots

Every photo and video on the site is a **media slot**. Empty slots show a styled placeholder; to fill one, put the file in `public/media/` and set its path in `data/media.ts`.

- Images: JPG/WebP/AVIF, at least 1600px on the long side (product packs 1200×1500).
- Videos: MP4 (H.264), muted, under 4 MB, 6–15 s loops. Add a `poster` JPG for each video.
- Keep the stated ratio — layouts never jump when media is added.

| Slot id | Page / section | Type | Ratio | What to shoot |
|---|---|---|---|---|
| `HERO-IMAGE` | Home — hero | image | 4:5 | Bestsellers styled together (ghee jar, ginger garlic paste, masala packs) on a beige surface, soft daylight |
| `HOME-KITCHEN` | Home — why Famous Foods | image | 4:5 | Real kitchen / process photo: masala being roasted or packed in the shop |
| `CAT-GGP` | Home — shop by category · shop menu | image | 3:4 | Ginger Garlic Paste: moody top-down shot on stone/brass |
| `CAT-BIRISTA` | Home — shop by category · shop menu | image | 3:4 | Fried Onion (Birista): moody top-down shot on stone/brass |
| `CAT-VEG-MASALA` | Home — shop by category · shop menu | image | 3:4 | Veg Ready-to-Cook Masalas: moody top-down shot on stone/brass |
| `CAT-NONVEG-MASALA` | Home — shop by category · shop menu | image | 3:4 | Non-Veg Ready-to-Cook Masalas: moody top-down shot on stone/brass |
| `CAT-PICKLES` | Home — shop by category · shop menu | image | 3:4 | Pickles: moody top-down shot on stone/brass |
| `CAT-GHEE` | Home — shop by category · shop menu | image | 3:4 | Desi Cow Ghee: moody top-down shot on stone/brass |
| `CAT-CHAI` | Home — shop by category · shop menu | image | 3:4 | Chai Patti: moody top-down shot on stone/brass |
| `CAT-COMBOS` | Home — shop by category · shop menu | image | 3:4 | Combos & Gift Hampers: moody top-down shot on stone/brass |
| `KIT-BIRYANI` | Home — combo spotlight | image | 21:9 | Dum biryani pot opened with steam, birista, ghee and masala pack around it |
| `STORY-01` | About — from our kitchen to yours (step 1) | video | 1:1 | Fresh garlic and ginger being ground into paste |
| `STORY-02` | About — from our kitchen to yours (step 2) | video | 1:1 | Sliced onions frying into golden birista |
| `STORY-03` | About — from our kitchen to yours (step 3) | video | 1:1 | Whole spices roasting, then ground into masala |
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
| `PRODUCT-GINGER-GARLIC-PASTE-1` | Product — Ginger Garlic Paste | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-GINGER-GARLIC-PASTE-2` | Product — Ginger Garlic Paste | image | 4:5 | Product in use / plated |
| `PRODUCT-GINGER-GARLIC-PASTE-3` | Product — Ginger Garlic Paste | image | 4:5 | Close-up texture |
| `PRODUCT-GINGER-GARLIC-PASTE-4` | Product — Ginger Garlic Paste | video | 4:5 | Optional 10s video |
| `PRODUCT-GOLDEN-BIRISTA-1` | Product — Fried Onion (Birista) | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-GOLDEN-BIRISTA-2` | Product — Fried Onion (Birista) | image | 4:5 | Product in use / plated |
| `PRODUCT-GOLDEN-BIRISTA-3` | Product — Fried Onion (Birista) | image | 4:5 | Close-up texture |
| `PRODUCT-GOLDEN-BIRISTA-4` | Product — Fried Onion (Birista) | video | 4:5 | Optional 10s video |
| `PRODUCT-CHICKEN-ANGARA-MASALA-1` | Product — Chicken Angara Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-CHICKEN-ANGARA-MASALA-2` | Product — Chicken Angara Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-CHICKEN-ANGARA-MASALA-3` | Product — Chicken Angara Masala | image | 4:5 | Close-up texture |
| `PRODUCT-CHICKEN-ANGARA-MASALA-4` | Product — Chicken Angara Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-BUTTER-CHICKEN-MASALA-1` | Product — Butter Chicken Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-BUTTER-CHICKEN-MASALA-2` | Product — Butter Chicken Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-BUTTER-CHICKEN-MASALA-3` | Product — Butter Chicken Masala | image | 4:5 | Close-up texture |
| `PRODUCT-BUTTER-CHICKEN-MASALA-4` | Product — Butter Chicken Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-ACHARI-CHICKEN-MASALA-1` | Product — Achari Chicken Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-ACHARI-CHICKEN-MASALA-2` | Product — Achari Chicken Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-ACHARI-CHICKEN-MASALA-3` | Product — Achari Chicken Masala | image | 4:5 | Close-up texture |
| `PRODUCT-ACHARI-CHICKEN-MASALA-4` | Product — Achari Chicken Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-AFGHANI-CHICKEN-MASALA-1` | Product — Afghani Chicken Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-AFGHANI-CHICKEN-MASALA-2` | Product — Afghani Chicken Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-AFGHANI-CHICKEN-MASALA-3` | Product — Afghani Chicken Masala | image | 4:5 | Close-up texture |
| `PRODUCT-AFGHANI-CHICKEN-MASALA-4` | Product — Afghani Chicken Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-MUTTON-CHICKEN-BIRYANI-MASALA-1` | Product — Mutton / Chicken Biryani Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-MUTTON-CHICKEN-BIRYANI-MASALA-2` | Product — Mutton / Chicken Biryani Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-MUTTON-CHICKEN-BIRYANI-MASALA-3` | Product — Mutton / Chicken Biryani Masala | image | 4:5 | Close-up texture |
| `PRODUCT-MUTTON-CHICKEN-BIRYANI-MASALA-4` | Product — Mutton / Chicken Biryani Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-CHICKEN-CHANGEZI-MASALA-1` | Product — Chicken Changezi Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-CHICKEN-CHANGEZI-MASALA-2` | Product — Chicken Changezi Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-CHICKEN-CHANGEZI-MASALA-3` | Product — Chicken Changezi Masala | image | 4:5 | Close-up texture |
| `PRODUCT-CHICKEN-CHANGEZI-MASALA-4` | Product — Chicken Changezi Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-CHICKEN-FRY-MASALA-1` | Product — Chicken Fry Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-CHICKEN-FRY-MASALA-2` | Product — Chicken Fry Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-CHICKEN-FRY-MASALA-3` | Product — Chicken Fry Masala | image | 4:5 | Close-up texture |
| `PRODUCT-CHICKEN-FRY-MASALA-4` | Product — Chicken Fry Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-CHICKEN-KOLHAPURI-MASALA-1` | Product — Chicken Kolhapuri Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-CHICKEN-KOLHAPURI-MASALA-2` | Product — Chicken Kolhapuri Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-CHICKEN-KOLHAPURI-MASALA-3` | Product — Chicken Kolhapuri Masala | image | 4:5 | Close-up texture |
| `PRODUCT-CHICKEN-KOLHAPURI-MASALA-4` | Product — Chicken Kolhapuri Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-DAL-GOSHT-MASALA-1` | Product — Dal Gosht Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-DAL-GOSHT-MASALA-2` | Product — Dal Gosht Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-DAL-GOSHT-MASALA-3` | Product — Dal Gosht Masala | image | 4:5 | Close-up texture |
| `PRODUCT-DAL-GOSHT-MASALA-4` | Product — Dal Gosht Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-FISH-PRAWN-CURRY-MASALA-1` | Product — Fish / Prawn Curry Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-FISH-PRAWN-CURRY-MASALA-2` | Product — Fish / Prawn Curry Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-FISH-PRAWN-CURRY-MASALA-3` | Product — Fish / Prawn Curry Masala | image | 4:5 | Close-up texture |
| `PRODUCT-FISH-PRAWN-CURRY-MASALA-4` | Product — Fish / Prawn Curry Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-GOAN-FISH-PRAWN-FRY-MASALA-1` | Product — Goan Fish / Prawn Fry Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-GOAN-FISH-PRAWN-FRY-MASALA-2` | Product — Goan Fish / Prawn Fry Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-GOAN-FISH-PRAWN-FRY-MASALA-3` | Product — Goan Fish / Prawn Fry Masala | image | 4:5 | Close-up texture |
| `PRODUCT-GOAN-FISH-PRAWN-FRY-MASALA-4` | Product — Goan Fish / Prawn Fry Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-GREEN-KHEEMA-MASALA-1` | Product — Green Kheema Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-GREEN-KHEEMA-MASALA-2` | Product — Green Kheema Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-GREEN-KHEEMA-MASALA-3` | Product — Green Kheema Masala | image | 4:5 | Close-up texture |
| `PRODUCT-GREEN-KHEEMA-MASALA-4` | Product — Green Kheema Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-HYDERABADI-GREEN-CHICKEN-MASALA-1` | Product — Hyderabadi Green Chicken Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-HYDERABADI-GREEN-CHICKEN-MASALA-2` | Product — Hyderabadi Green Chicken Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-HYDERABADI-GREEN-CHICKEN-MASALA-3` | Product — Hyderabadi Green Chicken Masala | image | 4:5 | Close-up texture |
| `PRODUCT-HYDERABADI-GREEN-CHICKEN-MASALA-4` | Product — Hyderabadi Green Chicken Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-KABAB-MASALA-1` | Product — Kabab Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-KABAB-MASALA-2` | Product — Kabab Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-KABAB-MASALA-3` | Product — Kabab Masala | image | 4:5 | Close-up texture |
| `PRODUCT-KABAB-MASALA-4` | Product — Kabab Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-CHICKEN-LOLLIPOP-MASALA-1` | Product — Chicken Lollipop Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-CHICKEN-LOLLIPOP-MASALA-2` | Product — Chicken Lollipop Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-CHICKEN-LOLLIPOP-MASALA-3` | Product — Chicken Lollipop Masala | image | 4:5 | Close-up texture |
| `PRODUCT-CHICKEN-LOLLIPOP-MASALA-4` | Product — Chicken Lollipop Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-MUTTON-CHICKEN-GRAVY-MASALA-1` | Product — Mutton / Chicken Gravy Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-MUTTON-CHICKEN-GRAVY-MASALA-2` | Product — Mutton / Chicken Gravy Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-MUTTON-CHICKEN-GRAVY-MASALA-3` | Product — Mutton / Chicken Gravy Masala | image | 4:5 | Close-up texture |
| `PRODUCT-MUTTON-CHICKEN-GRAVY-MASALA-4` | Product — Mutton / Chicken Gravy Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-WHITE-MUTTON-CHICKEN-GRAVY-MASALA-1` | Product — White Mutton / Chicken Gravy Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-WHITE-MUTTON-CHICKEN-GRAVY-MASALA-2` | Product — White Mutton / Chicken Gravy Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-WHITE-MUTTON-CHICKEN-GRAVY-MASALA-3` | Product — White Mutton / Chicken Gravy Masala | image | 4:5 | Close-up texture |
| `PRODUCT-WHITE-MUTTON-CHICKEN-GRAVY-MASALA-4` | Product — White Mutton / Chicken Gravy Masala | video | 4:5 | Optional 10s video |
| `PRODUCT-YAKHNI-PULAV-MASALA-1` | Product — Yakhni Pulav Masala | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-YAKHNI-PULAV-MASALA-2` | Product — Yakhni Pulav Masala | image | 4:5 | Product in use / plated |
| `PRODUCT-YAKHNI-PULAV-MASALA-3` | Product — Yakhni Pulav Masala | image | 4:5 | Close-up texture |
| `PRODUCT-YAKHNI-PULAV-MASALA-4` | Product — Yakhni Pulav Masala | video | 4:5 | Optional 10s video |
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
| `PRODUCT-PURE-DESI-COW-GHEE-1` | Product — Pure Desi Cow Ghee | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-PURE-DESI-COW-GHEE-2` | Product — Pure Desi Cow Ghee | image | 4:5 | Product in use / plated |
| `PRODUCT-PURE-DESI-COW-GHEE-3` | Product — Pure Desi Cow Ghee | image | 4:5 | Close-up texture |
| `PRODUCT-PURE-DESI-COW-GHEE-4` | Product — Pure Desi Cow Ghee | video | 4:5 | Optional 10s video |
| `PRODUCT-STRONG-CTC-CHAI-PATTI-1` | Product — Chai Patti | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-STRONG-CTC-CHAI-PATTI-2` | Product — Chai Patti | image | 4:5 | Product in use / plated |
| `PRODUCT-STRONG-CTC-CHAI-PATTI-3` | Product — Chai Patti | image | 4:5 | Close-up texture |
| `PRODUCT-STRONG-CTC-CHAI-PATTI-4` | Product — Chai Patti | video | 4:5 | Optional 10s video |
| `PRODUCT-MANGO-PICKLE-1` | Product — Mango Pickle | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-MANGO-PICKLE-2` | Product — Mango Pickle | image | 4:5 | Product in use / plated |
| `PRODUCT-MANGO-PICKLE-3` | Product — Mango Pickle | image | 4:5 | Close-up texture |
| `PRODUCT-MANGO-PICKLE-4` | Product — Mango Pickle | video | 4:5 | Optional 10s video |
| `PRODUCT-RAW-MANGO-PICKLE-1` | Product — Raw Mango Pickle | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-RAW-MANGO-PICKLE-2` | Product — Raw Mango Pickle | image | 4:5 | Product in use / plated |
| `PRODUCT-RAW-MANGO-PICKLE-3` | Product — Raw Mango Pickle | image | 4:5 | Close-up texture |
| `PRODUCT-RAW-MANGO-PICKLE-4` | Product — Raw Mango Pickle | video | 4:5 | Optional 10s video |
| `PRODUCT-VEGETABLE-PICKLE-1` | Product — Vegetable Pickle | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-VEGETABLE-PICKLE-2` | Product — Vegetable Pickle | image | 4:5 | Product in use / plated |
| `PRODUCT-VEGETABLE-PICKLE-3` | Product — Vegetable Pickle | image | 4:5 | Close-up texture |
| `PRODUCT-VEGETABLE-PICKLE-4` | Product — Vegetable Pickle | video | 4:5 | Optional 10s video |
| `PRODUCT-FRESH-LEMON-PICKLE-1` | Product — Fresh Lemon Pickle | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-FRESH-LEMON-PICKLE-2` | Product — Fresh Lemon Pickle | image | 4:5 | Product in use / plated |
| `PRODUCT-FRESH-LEMON-PICKLE-3` | Product — Fresh Lemon Pickle | image | 4:5 | Close-up texture |
| `PRODUCT-FRESH-LEMON-PICKLE-4` | Product — Fresh Lemon Pickle | video | 4:5 | Optional 10s video |
| `PRODUCT-CHILLI-PICKLE-1` | Product — Chilli Pickle | image | 4:5 | Pack shot on a clean backdrop (also used on cards) |
| `PRODUCT-CHILLI-PICKLE-2` | Product — Chilli Pickle | image | 4:5 | Product in use / plated |
| `PRODUCT-CHILLI-PICKLE-3` | Product — Chilli Pickle | image | 4:5 | Close-up texture |
| `PRODUCT-CHILLI-PICKLE-4` | Product — Chilli Pickle | video | 4:5 | Optional 10s video |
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
