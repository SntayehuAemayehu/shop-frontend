
export interface Product { id: number; name: string; sku: string; category: string; price: string; cost?: string; stock: number; low_stock_alert: number; is_active: boolean; is_low: boolean }
export interface Customer { id: number; name: string; phone: string; debt?: string }
export interface SaleItem { id?: number; product: number; product_name?: string; quantity: number; price?: string }
export interface Sale { id: number; customer: number | null; customer_name: string; cashier_name: string; total: string; paid: string; balance: string; created: string; voided: boolean; items: SaleItem[] }
export interface Dash { today_expenses: number; today_total: number; today_count: number; today_profit: number; credit_owed: number; low_stock_count: number; week: { date: string; total: number }[]; top_products: { product__name: string; qty: number }[] }
export interface AppUser { id: number; username: string; is_staff: boolean; is_active: boolean }
export interface Expense { id: number; title: string; category: string; amount: string; date: string; created_by_name: string }
export interface StockMove { id: number; product_name: string; change: number; reason: string; user_name: string; created: string }