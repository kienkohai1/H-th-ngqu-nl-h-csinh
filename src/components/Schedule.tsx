import React from 'react';
import { CalendarDays } from 'lucide-react';
import { schedule } from '../data';

export default function Schedule() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 mb-1">Lịch học</h1>
        <p className="text-slate-500">Xem danh sách các môn học và thông tin lớp học</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-slate-900">Thời khóa biểu tuần này</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-sm font-semibold text-slate-900 w-32">Thời gian</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Thứ 2</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Thứ 3</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Thứ 4</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Thứ 5</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Thứ 6</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Thứ 7</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {schedule.map((slot, index) => (
                <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-slate-600 bg-slate-50/50">{slot.time}</td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    <div className="bg-blue-50 text-blue-800 px-3 py-2 rounded-lg text-center font-medium border border-blue-100/50">
                      {slot.mon}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    <div className="bg-indigo-50 text-indigo-800 px-3 py-2 rounded-lg text-center font-medium border border-indigo-100/50">
                      {slot.tue}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    <div className="bg-emerald-50 text-emerald-800 px-3 py-2 rounded-lg text-center font-medium border border-emerald-100/50">
                      {slot.wed}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    <div className="bg-amber-50 text-amber-800 px-3 py-2 rounded-lg text-center font-medium border border-amber-100/50">
                      {slot.thu}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    <div className="bg-rose-50 text-rose-800 px-3 py-2 rounded-lg text-center font-medium border border-rose-100/50">
                      {slot.fri}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    {slot.sat !== '-' ? (
                      <div className="bg-slate-100 text-slate-800 px-3 py-2 rounded-lg text-center font-medium border border-slate-200/50">
                        {slot.sat}
                      </div>
                    ) : (
                      <div className="text-center text-slate-400">-</div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
