import React, { useState } from 'react';
import { Info, Filter, GraduationCap, ShieldAlert } from 'lucide-react';
import { grades, currentUser } from '../data';
import { cn } from '../lib/utils';

export default function Grades() {
  const [year, setYear] = useState('2025-2026');
  const [semester, setSemester] = useState('1');
  
  // Simulate security check
  const [simulatedId, setSimulatedId] = useState(currentUser.id);

  if (simulatedId !== currentUser.id) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <div className="bg-red-100 p-4 rounded-full mb-4">
          <ShieldAlert className="w-12 h-12 text-red-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Access Denied</h2>
        <p className="text-slate-500 max-w-md">
          Bạn không có quyền truy cập vào dữ liệu điểm số của học sinh khác. 
          Hành động này đã được ghi nhận.
        </p>
        <button 
          onClick={() => setSimulatedId(currentUser.id)}
          className="mt-6 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
        >
          Quay lại trang của tôi
        </button>
      </div>
    );
  }

  const getAvgBadgeColor = (score: number) => {
    if (score >= 9.0) return 'bg-green-100 text-green-700';
    if (score >= 8.0) return 'bg-blue-100 text-blue-700';
    if (score >= 6.5) return 'bg-yellow-100 text-yellow-700';
    return 'bg-slate-100 text-slate-700';
  };

  const totalSubjects = grades.length;
  const avgScore = (grades.reduce((acc, curr) => acc + curr.avg, 0) / totalSubjects).toFixed(2);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 mb-1">Kết quả học tập</h1>
        <p className="text-slate-500">Tra cứu điểm số và kết quả học tập theo học kỳ</p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <p className="text-sm text-blue-800">
          Đây là giao diện chỉ đọc. Bạn chỉ có thể xem điểm số mà không thể chỉnh sửa. Mọi dữ liệu được bảo mật và chỉ hiển thị thông tin của bạn.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-slate-900">Bộ lọc tra cứu</h2>
        </div>
        <p className="text-sm text-slate-500 mb-4">Chọn năm học và học kỳ để xem điểm</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Năm học</label>
            <select 
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
            >
              <option value="2025-2026">2025-2026</option>
              <option value="2024-2025">2024-2025</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Học kỳ</label>
            <select 
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
            >
              <option value="1">Học kỳ 1</option>
              <option value="2">Học kỳ 2</option>
              <option value="ca-nam">Cả năm</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-2 mb-1">
            <GraduationCap className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-slate-900">Bảng điểm chi tiết</h2>
          </div>
          <p className="text-sm text-slate-500">Năm học {year} - Học kỳ {semester}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Môn học</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Điểm miệng</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Điểm 15 phút</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Điểm giữa kỳ</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Điểm cuối kỳ</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Điểm TB môn</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {grades.map((grade) => (
                <tr key={grade.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{grade.subject}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{grade.oral}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{grade.min15}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{grade.mid}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{grade.final}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={cn("px-2.5 py-1 rounded-md font-medium", getAvgBadgeColor(grade.avg))}>
                      {grade.avg.toFixed(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Tổng kết</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
            <p className="text-sm text-slate-500 mb-1">Tổng số môn</p>
            <p className="text-2xl font-semibold text-slate-900">{totalSubjects}</p>
          </div>
          <div className="bg-green-50/50 p-4 rounded-xl border border-green-100">
            <p className="text-sm text-slate-500 mb-1">Điểm trung bình</p>
            <p className="text-2xl font-semibold text-slate-900">{avgScore}</p>
          </div>
          <div className="bg-yellow-50/50 p-4 rounded-xl border border-yellow-100">
            <p className="text-sm text-slate-500 mb-1">Môn hoàn thành</p>
            <p className="text-2xl font-semibold text-slate-900">{totalSubjects}/{totalSubjects}</p>
          </div>
        </div>
      </div>

      {/* Developer tool to simulate URL tampering */}
      <div className="mt-8 pt-8 border-t border-slate-200">
        <button 
          onClick={() => setSimulatedId('HS002')}
          className="text-xs text-slate-400 hover:text-slate-600 underline"
        >
          [Dev Tool] Simulate changing ID in URL to view another student's grades
        </button>
      </div>
    </div>
  );
}
