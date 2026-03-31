import React, { useState } from 'react';
import { 
  AreaChart,
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  BarChart3, 
  Settings, 
  Bell, 
  Search,
  Plus,
  ArrowUpRight,
  TrendingUp,
  Package,
  CreditCard,
  MoreVertical,
  Filter,
  Download,
  CheckCircle2,
  Clock,
  AlertCircle,
  Truck,
  MessageCircle,
  Facebook,
  Star,
  Zap,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BizzmerceLogo } from './Logo';
import { cn } from '../lib/utils';

const revenueData = [
  { name: 'Mon', sales: 42000, orders: 24 },
  { name: 'Tue', sales: 31000, orders: 18 },
  { name: 'Wed', sales: 52000, orders: 32 },
  { name: 'Thu', sales: 28000, orders: 15 },
  { name: 'Fri', sales: 69000, orders: 45 },
  { name: 'Sat', sales: 84000, orders: 58 },
  { name: 'Sun', sales: 75000, orders: 50 },
];

const ordersData = [
  { id: '#ORD-7234', customer: 'Ahmed Khan', items: 3, total: 'Rs. 12,450', status: 'Delivered', date: '2 mins ago', method: 'EasyPaisa' },
  { id: '#ORD-7235', customer: 'Sara Malik', items: 1, total: 'Rs. 3,200', status: 'Processing', date: '15 mins ago', method: 'JazzCash' },
  { id: '#ORD-7236', customer: 'Zain Ali', items: 2, total: 'Rs. 8,900', status: 'Shipped', date: '1 hour ago', method: 'Raast' },
  { id: '#ORD-7237', customer: 'Fatima Bibi', items: 5, total: 'Rs. 24,100', status: 'Pending', date: '3 hours ago', method: 'Bank Transfer' },
];

const productsData = [
  { name: 'Lawn Suit - Summer Collection', stock: 45, price: 'Rs. 4,500', category: 'Apparel', channel: 'Web' },
  { name: 'Wireless Earbuds Pro', stock: 12, price: 'Rs. 8,999', category: 'Electronics', channel: 'WhatsApp' },
  { name: 'Organic Honey 500g', stock: 89, price: 'Rs. 1,200', category: 'Groceries', channel: 'Facebook' },
  { name: 'Leather Wallet - Brown', stock: 24, price: 'Rs. 2,800', category: 'Accessories', channel: 'Web' },
];

const customersData = [
  { name: 'Ahmed Khan', email: 'ahmed.k@email.pk', orders: 12, spent: 'Rs. 145,000', location: 'Karachi' },
  { name: 'Sara Malik', email: 'sara.m@email.pk', orders: 5, spent: 'Rs. 32,400', location: 'Lahore' },
  { name: 'Zain Ali', email: 'zain.a@email.pk', orders: 8, spent: 'Rs. 67,800', location: 'Islamabad' },
];

const paymentsData = [
  { method: 'EasyPaisa', amount: 'Rs. 45,200', status: 'Settled', date: 'Today' },
  { method: 'JazzCash', amount: 'Rs. 12,800', status: 'Pending', date: 'Today' },
  { method: 'Bank Transfer (BankIslami)', amount: 'Rs. 89,000', status: 'Settled', date: 'Yesterday' },
  { method: 'Raast', amount: 'Rs. 5,400', status: 'Settled', date: 'Yesterday' },
];

const shippingData = [
  { courier: 'Pakistan Post', tracking: 'PK-9234-1', status: 'In Transit', destination: 'Karachi' },
  { courier: 'Leopard Courier', tracking: 'LPD-7723-X', status: 'Delivered', destination: 'Lahore' },
  { courier: 'TCS', tracking: 'TCS-8812-B', status: 'Pickup Scheduled', destination: 'Faisalabad' },
  { courier: 'M&P', tracking: 'MP-1123-Z', status: 'In Transit', destination: 'Peshawar' },
];

const feedbackData = [
  { user: 'Hassan R.', rating: 5, comment: 'Excellent quality lawn suit! Delivery was super fast.', date: '1h ago', sentiment: 'Positive' },
  { user: 'Amina S.', rating: 4, comment: 'The earbuds are great, but the packaging was slightly dented.', date: '5h ago', sentiment: 'Neutral' },
  { user: 'Bilal T.', rating: 5, comment: 'Best organic honey in Pakistan. Highly recommended.', date: '1d ago', sentiment: 'Positive' },
];

const topProductsData = [
  { name: 'Lawn Suit - Summer', sales: 124, revenue: 'Rs. 558,000', growth: '+12%' },
  { name: 'Wireless Earbuds Pro', sales: 89, revenue: 'Rs. 800,911', growth: '+8%' },
  { name: 'Leather Wallet', sales: 56, revenue: 'Rs. 156,800', growth: '+15%' },
];

const channelDistribution = [
  { name: 'Direct', value: 45, color: '#1A1A1A' },
  { name: 'WhatsApp', value: 30, color: '#25D366' },
  { name: 'Facebook', value: 15, color: '#1877F2' },
  { name: 'Instagram', value: 10, color: '#E4405F' },
];

const topCitiesData = [
  { city: 'Karachi', orders: 450, growth: '+12%' },
  { city: 'Lahore', orders: 380, growth: '+8%' },
  { city: 'Islamabad', orders: 290, growth: '+15%' },
  { city: 'Faisalabad', orders: 150, growth: '+5%' },
];

const activityFeed = [
  { type: 'order', text: 'New order from Karachi', time: 'Just now', icon: ShoppingBag },
  { type: 'customer', text: 'New customer registered', time: '5m ago', icon: Users },
  { type: 'payment', text: 'Payment of Rs. 12,000 received', time: '12m ago', icon: CreditCard },
];

type ViewType = 'Dashboard' | 'Orders' | 'Products' | 'Customers' | 'Analytics' | 'Payments' | 'Shipping' | 'Settings';

export const DashboardPreview = () => {
  const [activeView, setActiveView] = useState<ViewType>('Dashboard');

  const renderContent = () => {
    switch (activeView) {
      case 'Dashboard':
        return (
          <>
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-2xl font-bold">Overview</h2>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-100 rounded-full">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
                    </span>
                    <span className="text-[10px] font-bold text-green-600 uppercase tracking-wider">Live</span>
                  </div>
                </div>
                <p className="text-charcoal/50 text-sm">Welcome back, here's what's happening today.</p>
              </div>
              <button className="bg-charcoal text-white px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-charcoal/10">
                <Plus size={16} />
                Add Product
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
              {[
                { label: 'Total Revenue', value: 'Rs. 452,318', trend: '+20.1%', icon: TrendingUp },
                { label: 'Active Orders', value: '1,234', trend: '+12.5%', icon: ShoppingBag },
                { label: 'Conversion Rate', value: '3.45%', trend: '+4.3%', icon: ArrowUpRight },
              ].map((stat, i) => (
                <div key={`stat-card-${stat.label}`} className={cn(
                  "bg-white/60 p-6 rounded-2xl border border-white/40 shadow-sm hover:shadow-md transition-shadow",
                  i === 2 && "sm:col-span-2 lg:col-span-1"
                )}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 bg-lavender/50 rounded-xl">
                      <stat.icon size={20} className="text-charcoal" />
                    </div>
                    <span className="text-xs font-bold text-green-600 bg-green-100 px-2.5 py-1 rounded-full">
                      {stat.trend}
                    </span>
                  </div>
                  <p className="text-charcoal/50 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
                  <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* Revenue Chart */}
              <div className="md:col-span-2 bg-white/60 p-4 md:p-6 rounded-3xl border border-white/40 shadow-sm h-72 md:h-80">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h4 className="font-bold text-sm">Revenue Growth (PKR)</h4>
                    <p className="text-[10px] text-charcoal/40 font-bold uppercase tracking-wider">Weekly Performance</p>
                  </div>
                  <select className="bg-transparent border-none text-xs font-bold text-charcoal/50 focus:ring-0 cursor-pointer">
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                  </select>
                </div>
                <div className="w-full h-full pb-12">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#E6E6FA" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#E6E6FA" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#00000010" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 10, fill: '#1A1A1A50', fontWeight: 600 }}
                      />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#FFFFFF', 
                          borderRadius: '16px', 
                          border: 'none', 
                          boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' 
                        }} 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="sales" 
                        stroke="#1A1A1A" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorSales)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Top Products Widget */}
              <div className="md:col-span-2 lg:col-span-1 bg-white/60 p-6 rounded-3xl border border-white/40 shadow-sm overflow-hidden flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="font-bold text-sm">Top Products</h4>
                  <button className="text-[10px] font-bold text-lavender uppercase hover:underline">View All</button>
                </div>
                <div className="space-y-4 flex-1">
                  {topProductsData.map((product, i) => (
                    <div key={i} className="flex items-center justify-between group cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-lavender/20 rounded-xl flex items-center justify-center font-bold text-charcoal/40 text-xs">
                          0{i+1}
                        </div>
                        <div>
                          <p className="text-sm font-bold group-hover:text-lavender transition-colors">{product.name}</p>
                          <p className="text-[10px] text-charcoal/40 font-bold uppercase">{product.sales} Sales</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold">{product.revenue}</p>
                        <p className="text-[10px] text-green-600 font-bold">{product.growth}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Customer Feedback Widget */}
              <div className="bg-white/60 p-4 md:p-6 rounded-3xl border border-white/40 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="font-bold text-sm">Recent Feedback</h4>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={10} className={s <= 4 ? "text-yellow-400 fill-yellow-400" : "text-charcoal/10"} />
                    ))}
                    <span className="text-[10px] font-bold text-charcoal/40 ml-1">4.8 Avg</span>
                  </div>
                </div>
                <div className="space-y-4">
                  {feedbackData.map((item, i) => (
                    <div key={i} className="p-4 bg-white/40 rounded-2xl border border-white/20 hover:border-lavender/30 transition-all">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-lavender flex items-center justify-center text-[10px] font-bold">
                            {item.user[0]}
                          </div>
                          <span className="text-xs font-bold">{item.user}</span>
                        </div>
                        <span className="text-[10px] text-charcoal/40 font-bold">{item.date}</span>
                      </div>
                      <p className="text-xs text-charcoal/70 leading-relaxed italic">"{item.comment}"</p>
                      <div className="mt-2 flex items-center gap-2">
                        <span className={cn(
                          "text-[8px] font-bold uppercase px-2 py-0.5 rounded-full",
                          item.sentiment === 'Positive' ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"
                        )}>
                          {item.sentiment}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Activity Feed */}
              <div className="bg-white/60 p-4 md:p-6 rounded-3xl border border-white/40 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="font-bold text-sm">Live Activity</h4>
                  <button className="text-[10px] font-bold text-lavender uppercase hover:underline">Clear</button>
                </div>
                <div className="space-y-4">
                  {activityFeed.map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-3 rounded-2xl hover:bg-white/40 transition-all cursor-pointer group">
                      <div className="p-2 bg-charcoal/5 rounded-xl group-hover:bg-lavender/30 transition-colors">
                        <item.icon size={16} className="text-charcoal/60" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-bold text-charcoal/80">{item.text}</p>
                        <p className="text-[10px] text-charcoal/40 font-bold uppercase mt-0.5">{item.time}</p>
                      </div>
                      <ArrowUpRight size={14} className="text-charcoal/20 group-hover:text-charcoal transition-colors" />
                    </div>
                  ))}
                  <div className="pt-4 mt-4 border-t border-charcoal/5">
                    <div className="flex items-center justify-between p-4 bg-charcoal text-white rounded-2xl">
                      <div>
                        <p className="text-[10px] font-bold text-white/40 uppercase">Total Active Users</p>
                        <p className="text-xl font-bold">1,240</p>
                      </div>
                      <div className="flex -space-x-2">
                        {[1,2,3].map(i => (
                          <div key={i} className="w-8 h-8 rounded-full border-2 border-charcoal bg-lavender overflow-hidden">
                            <img src={`https://picsum.photos/seed/user${i}/32/32`} alt="User" referrerPolicy="no-referrer" />
                          </div>
                        ))}
                        <div className="w-8 h-8 rounded-full border-2 border-charcoal bg-white/10 flex items-center justify-center text-[10px] font-bold">
                          +1k
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        );
      case 'Orders':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Recent Orders</h2>
              <div className="flex gap-2">
                <button className="p-2 bg-white/60 rounded-xl border border-white/40"><Filter size={18} /></button>
                <button className="p-2 bg-white/60 rounded-xl border border-white/40"><Download size={18} /></button>
              </div>
            </div>
            <div className="bg-white/60 rounded-3xl border border-white/40 overflow-hidden overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[600px]">
                <thead>
                  <tr className="border-b border-charcoal/5">
                    <th className="p-4 font-bold text-charcoal/50">Order ID</th>
                    <th className="p-4 font-bold text-charcoal/50">Customer</th>
                    <th className="p-4 font-bold text-charcoal/50">Payment</th>
                    <th className="p-4 font-bold text-charcoal/50">Total</th>
                    <th className="p-4 font-bold text-charcoal/50">Status</th>
                    <th className="p-4 font-bold text-charcoal/50">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {ordersData.map((order) => (
                    <tr key={order.id} className="border-b border-charcoal/5 last:border-0">
                      <td className="p-4 font-bold">{order.id}</td>
                      <td className="p-4">{order.customer}</td>
                      <td className="p-4 text-xs font-medium">{order.method}</td>
                      <td className="p-4 font-bold">{order.total}</td>
                      <td className="p-4">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-xs font-bold",
                          order.status === 'Delivered' ? "bg-green-100 text-green-600" :
                          order.status === 'Processing' ? "bg-blue-100 text-blue-600" :
                          order.status === 'Shipped' ? "bg-purple-100 text-purple-600" :
                          "bg-yellow-100 text-yellow-600"
                        )}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4 text-charcoal/50">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'Products':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Inventory</h2>
              <button className="bg-charcoal text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                <Plus size={16} /> New Product
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {productsData.map((product) => (
                <div key={product.name} className="bg-white/60 p-4 rounded-2xl border border-white/40 flex items-center gap-4">
                  <div className="w-16 h-16 bg-lavender/30 rounded-xl flex items-center justify-center">
                    <Package className="text-charcoal/40" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold">{product.name}</h4>
                    <p className="text-xs text-charcoal/50">{product.category} • {product.stock} in stock</p>
                    <div className="flex items-center gap-2 mt-1">
                      {product.channel === 'WhatsApp' && <MessageCircle size={12} className="text-green-500" />}
                      {product.channel === 'Facebook' && <Facebook size={12} className="text-blue-600" />}
                      <span className="text-[10px] font-bold text-charcoal/40 uppercase">{product.channel} Sales Enabled</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{product.price}</p>
                    <button className="text-xs text-lavender font-bold">Edit</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'Customers':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Customers</h2>
            <div className="bg-white/60 rounded-3xl border border-white/40 overflow-hidden">
              {customersData.map((customer) => (
                <div key={customer.email} className="p-4 border-b border-charcoal/5 last:border-0 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-charcoal/5 flex items-center justify-center font-bold text-charcoal/40">
                      {customer.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold">{customer.name}</h4>
                      <p className="text-xs text-charcoal/50">{customer.email} • {customer.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-charcoal/50">{customer.orders} Orders</p>
                    <p className="font-bold">{customer.spent}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'Analytics':
        return (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-2xl font-bold">Analytics Insights</h2>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-100 rounded-full">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
                    </span>
                    <span className="text-[10px] font-bold text-green-600 uppercase tracking-wider">Live</span>
                  </div>
                </div>
                <p className="text-charcoal/50 text-sm">Deep dive into your store's performance.</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white/60 rounded-full border border-white/40 text-xs font-bold">Export Report</button>
                <select className="px-4 py-2 bg-charcoal text-white rounded-full text-xs font-bold border-none outline-none">
                  <option>Last 30 Days</option>
                  <option>Last 90 Days</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: 'Avg. Order Value', value: 'Rs. 4,250', change: '+5.2%' },
                { label: 'Customer LTV', value: 'Rs. 18,400', change: '+12.1%' },
                { label: 'Repeat Rate', value: '24.5%', change: '+2.4%' },
                { label: 'Bounce Rate', value: '42.1%', change: '-1.2%' },
              ].map((m, i) => (
                <div key={i} className="bg-white/40 p-4 rounded-2xl border border-white/20">
                  <p className="text-[10px] font-bold text-charcoal/40 uppercase tracking-wider">{m.label}</p>
                  <div className="flex items-end justify-between mt-1">
                    <h4 className="text-lg font-bold">{m.value}</h4>
                    <span className={cn(
                      "text-[10px] font-bold",
                      m.change.startsWith('+') ? "text-green-600" : "text-red-600"
                    )}>{m.change}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Sales by Category */}
              <div className="bg-white/60 p-4 md:p-6 rounded-3xl border border-white/40 h-72 md:h-80 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="font-bold text-sm">Sales by Category</h4>
                  <BarChart3 size={16} className="text-charcoal/30" />
                </div>
                <div className="flex-1 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { name: 'Apparel', val: 45000 },
                      { name: 'Electronics', val: 32000 },
                      { name: 'Groceries', val: 21000 },
                      { name: 'Accessories', val: 15000 },
                      { name: 'Home', val: 12000 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#00000005" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#1A1A1A50' }} />
                      <YAxis hide />
                      <Tooltip 
                        cursor={{ fill: '#00000005' }}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Bar dataKey="val" fill="#1A1A1A" radius={[6, 6, 0, 0]} barSize={32} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Top Cities Analytics */}
              <div className="bg-white/60 p-4 md:p-6 rounded-3xl border border-white/40 h-auto md:h-80 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="font-bold text-sm">Top Cities</h4>
                  <Globe size={16} className="text-charcoal/30" />
                </div>
                <div className="space-y-3 flex-1">
                  {topCitiesData.map((city, i) => (
                    <div key={i} className="flex items-center justify-between p-2 md:p-3 bg-white/40 rounded-2xl border border-white/20 group hover:border-lavender/50 transition-all cursor-pointer">
                      <div className="flex items-center gap-2 md:gap-3">
                        <div className="w-7 h-7 md:w-8 md:h-8 bg-lavender/20 rounded-lg flex items-center justify-center font-bold text-charcoal/40 text-[10px]">
                          {i+1}
                        </div>
                        <span className="text-[11px] md:text-xs font-bold">{city.city}</span>
                      </div>
                      <div className="flex items-center gap-3 md:gap-4">
                        <div className="text-right">
                          <p className="text-[11px] md:text-xs font-bold">{city.orders} Orders</p>
                          <p className="text-[9px] md:text-[10px] text-green-600 font-bold">{city.growth}</p>
                        </div>
                        <div className="w-12 md:w-16 h-1.5 bg-charcoal/5 rounded-full overflow-hidden">
                          <div className="h-full bg-charcoal rounded-full" style={{ width: `${100 - i * 20}%` }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-charcoal text-white p-8 rounded-[2.5rem] relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-lavender/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-700" />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-md">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="px-3 py-1 bg-lavender/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-lavender">AI Insight</div>
                  </div>
                  <h4 className="text-2xl font-bold mb-2">Growth Prediction</h4>
                  <p className="text-white/60 text-sm leading-relaxed">
                    Based on your current trajectory, we predict a <span className="text-lavender font-bold">18.5% increase</span> in revenue for the upcoming Eid season. Focus on your <span className="text-lavender font-bold">WhatsApp Business</span> channel to maximize conversion.
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="p-6 bg-white/5 rounded-3xl border border-white/10 text-center min-w-[120px]">
                    <p className="text-[10px] font-bold text-white/40 uppercase mb-1">Confidence</p>
                    <p className="text-3xl font-bold">94%</p>
                  </div>
                  <div className="p-6 bg-white/5 rounded-3xl border border-white/10 text-center min-w-[120px]">
                    <p className="text-[10px] font-bold text-white/40 uppercase mb-1">Impact</p>
                    <p className="text-3xl font-bold text-lavender">High</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'Payments':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Payments & Payouts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {paymentsData.map((pay, i) => (
                <div key={i} className="bg-white/60 p-4 rounded-2xl border border-white/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-lavender/30 rounded-lg">
                      <CreditCard size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold">{pay.method}</h4>
                      <p className="text-xs text-charcoal/50">{pay.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{pay.amount}</p>
                    <span className={cn(
                      "text-[10px] font-bold uppercase",
                      pay.status === 'Settled' ? "text-green-600" : "text-yellow-600"
                    )}>{pay.status}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-6 bg-charcoal text-white rounded-3xl">
              <h4 className="font-bold mb-2">Next Payout</h4>
              <p className="text-3xl font-bold">Rs. 124,500</p>
              <p className="text-sm text-white/60 mt-1">Scheduled for tomorrow, 10:00 AM via Raast</p>
            </div>
          </div>
        );
      case 'Shipping':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Shipping & Logistics</h2>
              <button className="bg-charcoal text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                <Truck size={16} /> Book Courier
              </button>
            </div>
            <div className="bg-white/60 rounded-3xl border border-white/40 overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-charcoal/5">
                    <th className="p-4 font-bold text-charcoal/50">Courier</th>
                    <th className="p-4 font-bold text-charcoal/50">Tracking ID</th>
                    <th className="p-4 font-bold text-charcoal/50">Destination</th>
                    <th className="p-4 font-bold text-charcoal/50">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {shippingData.map((ship, i) => (
                    <tr key={i} className="border-b border-charcoal/5 last:border-0">
                      <td className="p-4 font-bold">{ship.courier}</td>
                      <td className="p-4 font-mono text-xs">{ship.tracking}</td>
                      <td className="p-4">{ship.destination}</td>
                      <td className="p-4">
                        <span className={cn(
                          "px-2 py-1 rounded-md text-[10px] font-bold uppercase",
                          ship.status === 'Delivered' ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"
                        )}>
                          {ship.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'Settings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Store Settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-charcoal/40 uppercase tracking-wider">General</h4>
                {[
                  { label: 'Store Name', val: 'My Bizzmerce Store' },
                  { label: 'Currency', val: 'PKR (Pakistani Rupee)' },
                  { label: 'Timezone', val: 'PKT (UTC+5)' },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between p-4 bg-white/40 rounded-2xl border border-white/20">
                    <span className="text-sm font-bold text-charcoal/60">{s.label}</span>
                    <span className="text-sm font-bold">{s.val}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-charcoal/40 uppercase tracking-wider">Integrations</h4>
                {[
                  { label: 'WhatsApp Business', status: 'Connected' },
                  { label: 'Facebook Pixel', status: 'Connected' },
                  { label: 'EasyPaisa Gateway', status: 'Connected' },
                  { label: 'Leopard Courier API', status: 'Connected' },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between p-4 bg-white/40 rounded-2xl border border-white/20">
                    <span className="text-sm font-bold text-charcoal/60">{s.label}</span>
                    <span className="text-xs font-bold text-green-600">{s.status}</span>
                  </div>
                ))}
              </div>
            </div>
            <button className="w-full py-4 bg-charcoal text-white rounded-2xl font-bold mt-4">Save All Changes</button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="w-full max-w-6xl mx-auto glass rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/40"
    >
      <div className="flex h-auto md:h-[650px] flex-col md:flex-row">
        {/* Mobile Navigation */}
        <div className="md:hidden border-b border-charcoal/5 p-4 bg-white/20 overflow-x-auto custom-scrollbar">
          <div className="flex gap-2 min-w-max">
            {[
              { icon: LayoutDashboard, label: 'Dashboard' },
              { icon: ShoppingBag, label: 'Orders' },
              { icon: Package, label: 'Products' },
              { icon: Users, label: 'Customers' },
              { icon: BarChart3, label: 'Analytics' },
              { icon: CreditCard, label: 'Payments' },
              { icon: Truck, label: 'Shipping' },
              { icon: Settings, label: 'Settings' },
            ].map((item) => (
              <button 
                key={`mobile-nav-${item.label}`}
                onClick={() => setActiveView(item.label as ViewType)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap",
                  activeView === item.label 
                    ? 'bg-charcoal text-white shadow-md' 
                    : 'text-charcoal/60 hover:bg-charcoal/5'
                )}
              >
                <item.icon size={16} />
                <span className="text-xs font-bold">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sidebar (Desktop) */}
        <div className="w-64 border-e border-charcoal/5 p-6 hidden md:flex flex-col gap-8 bg-white/20">
          <BizzmerceLogo />
          
          <nav className="flex flex-col gap-1">
            {[
              { icon: LayoutDashboard, label: 'Dashboard' },
              { icon: ShoppingBag, label: 'Orders' },
              { icon: Package, label: 'Products' },
              { icon: Users, label: 'Customers' },
              { icon: BarChart3, label: 'Analytics' },
              { icon: CreditCard, label: 'Payments' },
              { icon: Truck, label: 'Shipping' },
              { icon: Settings, label: 'Settings' },
            ].map((item) => (
              <button 
                key={`sidebar-nav-${item.label}`}
                onClick={() => setActiveView(item.label as ViewType)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-start",
                  activeView === item.label 
                    ? 'bg-charcoal text-white shadow-lg shadow-charcoal/20' 
                    : 'text-charcoal/60 hover:bg-charcoal/5 hover:text-charcoal'
                )}
              >
                <item.icon size={18} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col bg-white/10 overflow-hidden">
          {/* Top Bar */}
          <header className="h-16 border-b border-charcoal/5 px-4 md:px-8 flex items-center justify-between bg-white/30 backdrop-blur-sm">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative w-full max-w-md">
                <Search className="absolute start-3 top-1/2 -translate-y-1/2 text-charcoal/30" size={16} />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="w-full bg-charcoal/5 border-none rounded-full py-2 ps-10 pe-4 text-sm focus:ring-2 focus:ring-lavender transition-all"
                />
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-4 ml-2">
              <button className="p-2 text-charcoal/60 hover:bg-charcoal/5 rounded-full transition-all relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </button>
              <div className="w-8 h-8 rounded-full bg-lavender border border-charcoal/10 overflow-hidden shrink-0">
                <img src="https://picsum.photos/seed/user/100/100" alt="User" referrerPolicy="no-referrer" />
              </div>
            </div>
          </header>

          {/* Dashboard Content */}
          <main className="p-4 md:p-8 overflow-y-auto custom-scrollbar flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </motion.div>
  );
};


