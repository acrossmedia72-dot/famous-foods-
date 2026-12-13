/**
 * Offline pincode → state (by India Post circle prefixes) and → city for the common metros.
 * Used to auto-fill checkout instantly; the online lookup (when reachable) can refine the city.
 */
const P3: Record<string, string> = {
  "160": "Chandigarh", "194": "Ladakh", "396": "Dadra and Nagar Haveli and Daman and Diu", "403": "Goa", "605": "Puducherry", "682": "Kerala",
  "737": "Sikkim", "744": "Andaman and Nicobar Islands", "790": "Arunachal Pradesh", "791": "Arunachal Pradesh", "792": "Arunachal Pradesh",
  "793": "Meghalaya", "794": "Meghalaya", "795": "Manipur", "796": "Mizoram", "797": "Nagaland", "798": "Nagaland", "799": "Tripura",
  "246": "Uttarakhand", "247": "Uttarakhand", "248": "Uttarakhand", "249": "Uttarakhand", "262": "Uttarakhand", "263": "Uttarakhand",
  "813": "Jharkhand", "814": "Jharkhand", "815": "Jharkhand", "816": "Jharkhand", "822": "Jharkhand", "825": "Jharkhand", "826": "Jharkhand", "827": "Jharkhand", "828": "Jharkhand", "829": "Jharkhand", "831": "Jharkhand", "832": "Jharkhand", "833": "Jharkhand", "834": "Jharkhand", "835": "Jharkhand",
};
const P2: Record<string, string> = {
  "11": "Delhi", "12": "Haryana", "13": "Haryana", "14": "Punjab", "15": "Punjab", "16": "Punjab", "17": "Himachal Pradesh", "18": "Jammu and Kashmir", "19": "Jammu and Kashmir",
  "20": "Uttar Pradesh", "21": "Uttar Pradesh", "22": "Uttar Pradesh", "23": "Uttar Pradesh", "24": "Uttar Pradesh", "25": "Uttar Pradesh", "26": "Uttar Pradesh", "27": "Uttar Pradesh", "28": "Uttar Pradesh",
  "30": "Rajasthan", "31": "Rajasthan", "32": "Rajasthan", "33": "Rajasthan", "34": "Rajasthan", "36": "Gujarat", "37": "Gujarat", "38": "Gujarat", "39": "Gujarat",
  "40": "Maharashtra", "41": "Maharashtra", "42": "Maharashtra", "43": "Maharashtra", "44": "Maharashtra", "45": "Madhya Pradesh", "46": "Madhya Pradesh", "47": "Madhya Pradesh", "48": "Madhya Pradesh", "49": "Chhattisgarh",
  "50": "Telangana", "51": "Andhra Pradesh", "52": "Andhra Pradesh", "53": "Andhra Pradesh", "56": "Karnataka", "57": "Karnataka", "58": "Karnataka", "59": "Karnataka",
  "60": "Tamil Nadu", "61": "Tamil Nadu", "62": "Tamil Nadu", "63": "Tamil Nadu", "64": "Tamil Nadu", "67": "Kerala", "68": "Kerala", "69": "Kerala",
  "70": "West Bengal", "71": "West Bengal", "72": "West Bengal", "73": "West Bengal", "74": "West Bengal", "75": "Odisha", "76": "Odisha", "77": "Odisha", "78": "Assam",
  "80": "Bihar", "81": "Bihar", "82": "Bihar", "83": "Jharkhand", "84": "Bihar", "85": "Bihar",
};
const CITY3: Record<string, string> = {
  "400": "Mumbai", "401": "Thane", "410": "Navi Mumbai", "411": "Pune", "110": "New Delhi", "560": "Bengaluru", "600": "Chennai", "500": "Hyderabad", "700": "Kolkata",
  "380": "Ahmedabad", "382": "Ahmedabad", "395": "Surat", "302": "Jaipur", "226": "Lucknow", "440": "Nagpur", "452": "Indore", "462": "Bhopal", "122": "Gurugram", "201": "Noida",
};
export function stateForPincode(pin: string) {
  if (!/^[1-9]\d{5}$/.test(pin)) return null;
  return P3[pin.slice(0, 3)] || P2[pin.slice(0, 2)] || null;
}
export function cityForPincode(pin: string) {
  if (!/^[1-9]\d{5}$/.test(pin)) return null;
  if (/^40[0-2]/.test(pin) && Number(pin) <= 400104) return "Mumbai";
  return CITY3[pin.slice(0, 3)] || null;
}
