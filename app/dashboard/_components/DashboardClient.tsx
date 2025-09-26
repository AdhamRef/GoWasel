'use client'
import React, { useState, useMemo } from 'react';
import {
  FileText,
  Clock,
  CheckCircle,
  Download,
  TrendingUp,
  DollarSign,
  Users,
  Target,
  Calendar,
  Filter,
  Search,
  Plus,
  Eye,
  Sparkles,
  BarChart3,
  PieChart,
  Activity,
  Zap,
  Star,
  MapPin,
  Building,
  X
} from 'lucide-react';
import { DashboardStats } from '@/components/dashboard/dashboard-stats';

// Mock data - replace with real data in your implementation
const mockTickets = [
  {
    id: '1',
    title: 'ليدز عقارات - القاهرة الجديدة',
    industry: 'عقارات',
    country: 'مصر',
    cities: ['القاهرة الجديدة', 'التجمع الخامس'],
    quantity: 500,
    details: 'مطلوب قاعدة بيانات عملاء مهتمين بشراء شقق في القاهرة الجديدة والتجمع الخامس مع تفاصيل كاملة',
    status: 'DELIVERED',
    priceQuoted: 2500,
    createdAt: '2024-01-15T10:00:00Z',
    sampleFileUrl: '/sample.xlsx',
    finalFileUrl: '/final.xlsx',
    payments: [{ amount: 2500, status: 'CONFIRMED' }]
  },
  {
    id: '2',
    title: 'ليدز تعليم - كورسات أونلاين',
    industry: 'تعليم',
    country: 'مصر',
    cities: ['القاهرة', 'الإسكندرية', 'الجيزة'],
    quantity: 1000,
    details: 'قاعدة بيانات الطلاب المهتمين بالكورسات الأونلاين في مجال البرمجة والتصميم',
    status: 'IN_DISCUSSION',
    priceQuoted: 3500,
    createdAt: '2024-01-20T14:30:00Z'
  },
  {
    id: '3',
    title: 'ليدز طبية - عيادات أسنان',
    industry: 'طب',
    country: 'مصر',
    cities: ['المعادي', 'مدينة نصر'],
    quantity: 200,
    details: 'مرضى محتملين لعيادات الأسنان في المناطق الراقية',
    status: 'SAMPLE_SENT',
    priceQuoted: 1800,
    createdAt: '2024-01-25T09:15:00Z',
    sampleFileUrl: '/sample2.xlsx'
  }
];

const statusLabels = {
  PENDING: "في الانتظار",
  IN_DISCUSSION: "قيد المناقشة", 
  SAMPLE_SENT: "تم إرسال العينة",
  AWAITING_PAYMENT: "في انتظار الدفع",
  PAID: "تم الدفع",
  DELIVERED: "تم التسليم",
  CLOSED: "مغلق",
};

const statusColors = {
  PENDING: "bg-yellow-100 text-yellow-800 border-yellow-300",
  IN_DISCUSSION: "bg-blue-100 text-blue-800 border-blue-300",
  SAMPLE_SENT: "bg-purple-100 text-purple-800 border-purple-300",
  AWAITING_PAYMENT: "bg-orange-100 text-orange-800 border-orange-300", 
  PAID: "bg-green-100 text-green-800 border-green-300",
  DELIVERED: "bg-gradient-to-r from-[#0D1164]/10 to-[#640D5F]/10 text-[#0D1164] border-[#0D1164]/30",
  CLOSED: "bg-gray-100 text-gray-800 border-gray-300",
};

const industryIcons = {
  'عقارات': Building,
  'تعليم': Users,
  'طب': Activity,
  'تجارة': Target,
  'تقنية': Zap
};

export default function DashboardClient({ user }: { user: any }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [industryFilter, setIndustryFilter] = useState('all');
  const [dateRange, setDateRange] = useState('30');

  // Calculate enhanced statistics
  const tickets = mockTickets;
  const totalTickets = tickets.length;
  const deliveredTickets = tickets.filter(t => t.status === 'DELIVERED').length;
  const inProgressTickets = tickets.filter(t => ['IN_DISCUSSION', 'SAMPLE_SENT', 'AWAITING_PAYMENT'].includes(t.status)).length;
  const totalRevenue = tickets.reduce((sum, ticket) => {
    const paidPayments = ticket.payments?.filter(p => p.status === 'CONFIRMED') || [];
    return sum + paidPayments.reduce((paySum, payment) => paySum + payment.amount, 0);
  }, 0);
  const totalLeads = tickets.reduce((sum, ticket) => sum + (ticket.quantity || 0), 0);
  const avgOrderValue = totalRevenue / Math.max(deliveredTickets, 1);

  // Industry breakdown
  const industryStats = tickets.reduce((acc, ticket) => {
    acc[ticket.industry] = (acc[ticket.industry] || 0) + 1;
    return acc;
  }, {});

  // Filter tickets
  const filteredTickets = useMemo(() => {
    return tickets.filter(ticket => {
      const matchesSearch = search === '' || 
        ticket.title.toLowerCase().includes(search.toLowerCase()) ||
        ticket.details.toLowerCase().includes(search.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
      const matchesIndustry = industryFilter === 'all' || ticket.industry === industryFilter;
      
      return matchesSearch && matchesStatus && matchesIndustry;
    });
  }, [tickets, search, statusFilter, industryFilter]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-[#0D1164]/5">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-[#0D1164] to-[#640D5F] bg-clip-text text-transparent">
                لوحة التحكم
              </h1>
              <p className="text-gray-600 mt-1">مرحباً بك، تابع أداء طلباتك وإحصائياتك</p>
            </div>
            <button className="bg-gradient-to-r from-[#EA2264] to-[#F78D60] hover:from-[#640D5F] hover:to-[#EA2264] text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2">
              <Plus className="h-5 w-5" />
              طلب جديد
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-6 space-y-8">
        <DashboardStats userId={user.id} />

        {/* Enhanced Tickets List */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
              <h2 className="text-xl font-bold text-[#0D1164] flex items-center gap-2">
                <FileText className="h-6 w-6" />
                جميع الطلبات ({filteredTickets.length})
              </h2>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="ابحث في الطلبات..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-4 pr-10 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0D1164]/20 focus:border-[#0D1164]/30 min-w-[200px]"
                  />
                  {search && (
                    <button
                      onClick={() => setSearch('')}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2"
                    >
                      <X className="h-4 w-4 text-gray-400" />
                    </button>
                  )}
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0D1164]/20"
                >
                  <option value="all">جميع الحالات</option>
                  {Object.entries(statusLabels).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>

                <select
                  value={industryFilter}
                  onChange={(e) => setIndustryFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0D1164]/20"
                >
                  <option value="all">جميع المجالات</option>
                  {Object.keys(industryStats).map((industry) => (
                    <option key={industry} value={industry}>{industry}</option>
                  ))}
                </select>
              </div>
            </div>

            {(search || statusFilter !== 'all' || industryFilter !== 'all') && (
              <div className="mb-4 p-3 bg-gradient-to-r from-[#EA2264]/5 to-[#F78D60]/5 rounded-lg border border-[#EA2264]/10">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#0D1164] font-medium">
                    عدد النتائج: {filteredTickets.length}
                  </span>
                  <button
                    onClick={() => {
                      setSearch('');
                      setStatusFilter('all');
                      setIndustryFilter('all');
                    }}
                    className="text-[#EA2264] hover:text-[#640D5F] font-medium"
                  >
                    مسح الفلاتر
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="divide-y divide-gray-100">
            {filteredTickets.map((ticket) => {
              const IconComponent = industryIcons[ticket.industry] || Building;
              return (
                <div key={ticket.id} className="p-6 hover:bg-gray-50 transition-colors group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-gradient-to-r from-[#0D1164] to-[#640D5F] rounded-lg">
                          <IconComponent className="h-4 w-4 text-white" />
                        </div>
                        <h3 className="text-lg font-bold text-[#0D1164] group-hover:text-[#640D5F] transition-colors">
                          {ticket.title}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[ticket.status]}`}>
                          {statusLabels[ticket.status]}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Building className="h-4 w-4" />
                          <span>{ticket.industry}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="h-4 w-4" />
                          <span>{ticket.country}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Target className="h-4 w-4" />
                          <span>{ticket.cities.join(", ")}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Users className="h-4 w-4" />
                          <span>{ticket.quantity?.toLocaleString()} ليد</span>
                        </div>
                      </div>

                      {ticket.details && (
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {ticket.details}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-3">
                        <button className=" cursor-pointer bg-white border border-[#0D1164]/20 text-[#0D1164] hover:bg-[#0D1164] hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2">
                          <Eye className="h-4 w-4" />
                          عرض التفاصيل
                        </button>

                        {ticket.sampleFileUrl && (
                          <button className="bg-white border border-[#640D5F]/20 text-[#640D5F] hover:bg-[#640D5F] hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2">
                            <Download className="h-4 w-4" />
                            تحميل العينة
                          </button>
                        )}

                        {ticket.finalFileUrl && ticket.status === "DELIVERED" && (
                          <button className="bg-gradient-to-r from-[#EA2264] to-[#F78D60] hover:from-[#640D5F] hover:to-[#EA2264] text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2">
                            <Download className="h-4 w-4" />
                            تحميل الملف النهائي
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                      {ticket.priceQuoted && (
                        <div className="text-right">
                          <div className="text-sm text-gray-500">السعر المقترح</div>
                          <div className="text-xl font-bold bg-gradient-to-r from-[#EA2264] to-[#F78D60] bg-clip-text text-transparent">
                            {ticket.priceQuoted.toLocaleString()} جنيه
                          </div>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="h-4 w-4" />
                        <span>منذ 5 أيام</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredTickets.length === 0 && (
            <div className="text-center py-16">
              <div className="h-16 w-16 rounded-full bg-gradient-to-r from-[#0D1164]/10 to-[#640D5F]/10 flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-[#0D1164]" />
              </div>
              <h3 className="text-xl font-bold text-[#0D1164] mb-2">لا توجد نتائج مطابقة</h3>
              <p className="text-gray-600">جرب تعديل معايير البحث أو إزالة الفلاتر</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}