import React from 'react';
import { Calendar, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { attendance } from '../data';
import { cn } from '../lib/utils';

export default function Attendance() {
  const totalDays = 14;
  const presentDays = attendance.filter(a => a.status === 'Có mặt').length;
  const absentDays = attendance.filter(a => a.status === 'Vắng mặt').length;
  const attendanceRate = ((presentDays / totalDays) * 100).toFixed(1);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Có mặt':
        return 'bg-green-100 text-green-700';
      case 'Đi muộn':
        return 'bg-yellow-100 text-yellow-700';
      case 'Vắng mặt':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 mb-1">Lịch sử điểm danh</h1>
        <p className="text-slate-500">Theo dõi tình trạng chuyên cần và lịch sử điểm danh</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 mb-1">Tổng số ngày</p>
            <p className="text-2xl font-semibold text-slate-900">{totalDays}</p>
          </div>
          <div className="bg-blue-50 p-3 rounded-xl">
            <Calendar className="w-6 h-6 text-blue-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 mb-1">Có mặt</p>
            <p className="text-2xl font-semibold text-green-600">{presentDays}</p>
          </div>
          <div className="bg-green-50 p-3 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 mb-1">Vắng mặt</p>
            <p className="text-2xl font-semibold text-red-600">{absentDays}</p>
          </div>
          <div className="bg-red-50 p-3 rounded-xl">
            <XCircle className="w-6 h-6 text-red-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 mb-1">Tỷ lệ chuyên cần</p>
            <p className="text-2xl font-semibold text-blue-600">{attendanceRate}%</p>
          </div>
          <div className="bg-blue-50 p-3 rounded-xl">
            <AlertCircle className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-900 mb-1">Chi tiết điểm danh</h2>
          <p className="text-sm text-slate-500">Lịch sử điểm danh theo ngày (Tháng 3/2026)</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-sm font-semibold text-slate-900 w-24">STT</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Ngày</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Trạng thái</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Ghi chú</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {attendance.map((record, index) => (
                <tr key={record.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-600">{index + 1}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{record.date}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium text-xs", getStatusBadge(record.status))}>
                      {record.status === 'Có mặt' && <CheckCircle className="w-3.5 h-3.5" />}
                      {record.status === 'Đi muộn' && <AlertCircle className="w-3.5 h-3.5" />}
                      {record.status === 'Vắng mặt' && <XCircle className="w-3.5 h-3.5" />}
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{record.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
