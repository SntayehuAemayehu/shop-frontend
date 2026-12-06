
import { createContext, useContext, useState, type ReactNode } from 'react';

const am: Record<string, string> = {
  Expenses: 'ወጪዎች', 'Stock history': 'የክምችት ታሪክ', Title: 'ርዕስ', Amount: 'መጠን', 'Add expense': 'ወጪ ጨምር', Delete: 'አጥፋ',
  'Delete this entry?': 'ይህ መዝገብ ይጥፋ?', "Today's expenses": 'የዛሬ ወጪ', 'Net profit today': 'የዛሬ የተጣራ ትርፍ', Change: 'ለውጥ', Reason: 'ምክንያት',
  By: 'በ', 'Download CSV (Excel)': 'CSV (ለExcel) አውርድ', 'Dark mode': 'ጨለማ ገጽታ', 'Light mode': 'ብርሃን ገጽታ', 'Search customers…': 'ደንበኛ ፈልግ…',
  'Edit customer': 'ደንበኛ አስተካክል', Sale: 'ሽያጭ', Restock: 'ጭማሪ', 'Cancelled sale': 'የተሰረዘ ሽያጭ', 'Manual edit': 'በእጅ ማስተካከያ', 'Opening stock': 'መጀመሪያ ክምችት',
  'Search…': 'ፈልግ…', 'No records.': 'መዝገብ የለም።',
  Account: 'መለያ', 'Change password': 'የይለፍ ቃል ቀይር', 'Current password': 'አሁን ያለው የይለፍ ቃል', 'New password': 'አዲስ የይለፍ ቃል',
  'Confirm new password': 'አዲሱን የይለፍ ቃል አረጋግጥ', 'Passwords do not match.': 'የይለፍ ቃሎቹ አይመሳሰሉም።', 'Password changed.': 'የይለፍ ቃል ተቀይሯል።',
  'Reset password': 'የይለፍ ቃል ዳግም አስጀምር', Save: 'አስቀምጥ', 'Add stock': 'ክምችት ጨምር', 'How many units to add?': 'ስንት ዕቃ መጨመር ይፈልጋሉ?',
  'Cancel sale': 'ሽያጩን ሰርዝ', 'Cancel this sale? Stock will be returned.': 'ይህ ሽያጭ ይሰረዝ? ዕቃው ወደ ክምችት ይመለሳል።', CANCELLED: 'ተሰርዟል', 'Logged in as': 'የገቡት በ',
  Dashboard: 'ዳሽቦርድ', 'New Sale': 'አዲስ ሽያጭ', Products: 'ምርቶች', Sales: 'ሽያጮች', Customers: 'ደንበኞች', Users: 'ተጠቃሚዎች',
  Reports: 'ሪፖርቶች', Logout: 'ውጣ', Login: 'ግባ', Username: 'የተጠቃሚ ስም', Password: 'የይለፍ ቃል',
  'Wrong username or password.': 'የተሳሳተ የተጠቃሚ ስም ወይም የይለፍ ቃል።', 'Loading…': 'በመጫን ላይ…', birr: 'ብር',
  "Today's sales": 'የዛሬ ሽያጭ', "Today's profit": 'የዛሬ ትርፍ', 'Credit owed to you': 'ሊሰበሰብ የሚገባ ዱቤ',
  'Low stock items': 'ሊያልቁ የተቃረቡ ምርቶች', 'Last 7 days': 'ያለፉት 7 ቀናት', 'Top products (30 days)': 'ከፍተኛ የተሸጡ ምርቶች (30 ቀን)',
  sold: 'ተሸጧል', 'No sales yet.': 'እስካሁን ሽያጭ የለም።', 'Add product': 'ምርት ጨምር', 'Edit product': 'ምርት አስተካክል',
  Name: 'ስም', 'Code / Barcode': 'ኮድ / ባርኮድ', Category: 'ምድብ', 'Selling price': 'መሸጫ ዋጋ', 'Buying cost': 'መግዣ ዋጋ',
  Stock: 'ክምችት', 'Low-stock alert at': 'ክምችት ሲቀንስ አስጠንቅቅ', 'Active (shown in New Sale)': 'ንቁ (በአዲስ ሽያጭ ይታያል)',
  Update: 'አዘምን', Add: 'ጨምር', Cancel: 'ሰርዝ', 'Search products…': 'ምርት ፈልግ…', Price: 'ዋጋ', Edit: 'አስተካክል',
  'Search product or scan barcode…': 'ምርት ፈልግ ወይም ባርኮድ ስካን አድርግ…', 'Scan with camera': 'በካሜራ ስካን አድርግ', left: 'ቀርቷል',
  Cart: 'ጋሪ', 'Tap a product to add it.': 'ለመጨመር ምርት ይንኩ።', 'Customer (needed for credit)': 'ደንበኛ (ለዱቤ ያስፈልጋል)',
  'Walk-in': 'ያለ ስም ደንበኛ', 'Amount paid (empty = paid in full)': 'የተከፈለ መጠን (ባዶ = ሙሉ ተከፍሏል)',
  'Complete sale': 'ሽያጭ ጨርስ', Receipt: 'ደረሰኝ', Total: 'ጠቅላላ', Paid: 'የተከፈለ', Balance: 'ቀሪ', Print: 'አትም',
  Date: 'ቀን', Time: 'ሰዓት', Customer: 'ደንበኛ', Items: 'ዕቃዎች', Receive: 'ተቀበል', 'No sales on this day.': 'በዚህ ቀን ሽያጭ የለም።',
  'Payment received': 'የተቀበሉት ክፍያ', 'Add customer': 'ደንበኛ ጨምር', Phone: 'ስልክ', Owes: 'ዕዳ', Role: 'ሚና', Owner: 'ባለቤት',
  Cashier: 'ገንዘብ ተቀባይ', 'Add user': 'ተጠቃሚ ጨምር', Active: 'ንቁ', Disable: 'አሰናክል', Enable: 'አንቃ', From: 'ከ', To: 'እስከ',
  'Download PDF report': 'የPDF ሪፖርት አውርድ', 'Sales report': 'የሽያጭ ሪፖርት', 'Point the camera at a barcode': 'ካሜራውን ወደ ባርኮድ ያቅኑ',
  Close: 'ዝጋ', 'No product with this code.': 'በዚህ ኮድ ምርት አልተገኘም።', 'PDF reports are in English.': 'የPDF ሪፖርቶች በእንግሊዝኛ ናቸው።',
};

interface I18n { lang: string; setLang: (l: string) => void; t: (s: string) => string }
const Ctx = createContext<I18n>(null!);
export const useT = () => useContext(Ctx);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState(localStorage.getItem('lang') ?? 'en');
  const setLang = (l: string) => { localStorage.setItem('lang', l); set(l); };
  const t = (s: string) => (lang === 'am' ? am[s] ?? s : s);
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}