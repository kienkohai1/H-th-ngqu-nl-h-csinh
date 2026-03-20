import React from 'react';
import { Bell, Calendar, Clock, AlertCircle } from 'lucide-react';
import { currentUser, notices } from '../data';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'Quan trọng':
        return 'bg-red-100 text-red-700';
      case 'Sự kiện':
        return 'bg-blue-100 text-blue-700';
      case 'Nhắc nhở':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h1 className="text-3xl font-semibold text-slate-900 mb-2">Xin chào, {currentUser.name}</h1>
        <p className="text-slate-500">Lớp {currentUser.className} - Mã học sinh: {currentUser.id}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <div className="flex items-center gap-2 mb-1">
                <Bell className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-slate-900">Thông báo</h2>
              </div>
              <p className="text-sm text-slate-500">Các thông báo mới nhất từ nhà trường</p>
            </div>
            
            <div className="divide-y divide-slate-100">
              {notices.map((notice) => (
                <div key={notice.id} className="p-6 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-medium text-slate-900">{notice.title}</h3>
                    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium", getBadgeColor(notice.type))}>
                      {notice.type}
                    </span>
                  </div>
                  <p className="text-slate-600 mb-3 text-sm">{notice.content}</p>
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{notice.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" />
              Lịch học hôm nay
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-sm font-medium text-slate-700">07:00 - 07:45</span>
                <span className="text-sm text-slate-900">Toán học</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-sm font-medium text-slate-700">07:50 - 08:35</span>
                <span className="text-sm text-slate-900">Văn học</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-sm font-medium text-slate-700">08:55 - 09:40</span>
                <span className="text-sm text-slate-900">Tiếng Anh</span>
              </div>
            </div>
            <button className="w-full mt-4 text-sm text-blue-600 font-medium hover:text-blue-700 transition-colors">
              Xem toàn bộ lịch học &rarr;
            </button>
          </div>

          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900 mb-1">Nhận xét của giáo viên</h4>
                <p className="text-sm text-blue-800 leading-relaxed">
                  "Em Nguyễn Văn A có tiến bộ trong môn Toán, cần cố gắng phát biểu nhiều hơn trong giờ Tiếng Anh."
                </p>
                <p className="text-xs text-blue-600 mt-2">- GVCN: Trần Thị B</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
