export const currentUser = {
  id: 'HS001',
  name: 'Nguyễn Văn A',
  className: '10A1'
};

export const notices = [
  { id: 1, title: 'Thông báo nghỉ học', type: 'Quan trọng', date: '2026-03-18', content: 'Ngày 22/03/2026 nghỉ học do bão lụt' },
  { id: 2, title: 'Họp phụ huynh', type: 'Sự kiện', date: '2026-03-15', content: 'Họp phụ huynh vào ngày 30/03/2026 lúc 8:00 sáng' },
  { id: 3, title: 'Nộp học phí', type: 'Nhắc nhở', date: '2026-03-10', content: 'Hạn nộp học phí học kỳ 2 đến ngày 31/03/2026' },
];

export const grades = [
  { id: 1, subject: 'Toán học', oral: '8, 9', min15: '7.5, 8', mid: '8.5', final: '8', avg: 8.1 },
  { id: 2, subject: 'Văn học', oral: '9, 8.5', min15: '8, 8.5', mid: '8', final: '8.5', avg: 8.3 },
  { id: 3, subject: 'Tiếng Anh', oral: '9, 9', min15: '8.5, 9', mid: '9', final: '9', avg: 9.0 },
  { id: 4, subject: 'Vật lý', oral: '7, 7.5', min15: '7, 7', mid: '7.5', final: '7', avg: 7.2 },
  { id: 5, subject: 'Hóa học', oral: '8, 8', min15: '7.5, 8', mid: '8', final: '8', avg: 7.9 },
  { id: 6, subject: 'Sinh học', oral: '9, 8.5', min15: '8, 8.5', mid: '8.5', final: '9', avg: 8.6 },
  { id: 7, subject: 'Lịch sử', oral: '8, 8', min15: '7.5, 8', mid: '8', final: '8', avg: 7.9 },
  { id: 8, subject: 'Địa lý', oral: '8.5, 8', min15: '8, 8', mid: '8', final: '8.5', avg: 8.2 },
];

export const attendance = [
  { id: 1, date: '2026-03-03', status: 'Có mặt', note: '-' },
  { id: 2, date: '2026-03-04', status: 'Có mặt', note: '-' },
  { id: 3, date: '2026-03-05', status: 'Có mặt', note: '-' },
  { id: 4, date: '2026-03-06', status: 'Đi muộn', note: 'Đến muộn 15 phút' },
  { id: 5, date: '2026-03-07', status: 'Có mặt', note: '-' },
  { id: 6, date: '2026-03-10', status: 'Có mặt', note: '-' },
  { id: 7, date: '2026-03-11', status: 'Vắng mặt', note: 'Nghỉ ốm (Có phép)' },
];

export const schedule = [
  { time: '07:00 - 07:45', mon: 'Chào cờ', tue: 'Toán', wed: 'Văn', thu: 'Anh', fri: 'Lý', sat: 'Hóa' },
  { time: '07:50 - 08:35', mon: 'Toán', tue: 'Toán', wed: 'Văn', thu: 'Anh', fri: 'Lý', sat: 'Hóa' },
  { time: '08:55 - 09:40', mon: 'Văn', tue: 'Sinh', wed: 'Sử', thu: 'Địa', fri: 'Toán', sat: 'GDCD' },
  { time: '09:45 - 10:30', mon: 'Văn', tue: 'Sinh', wed: 'Sử', thu: 'Địa', fri: 'Toán', sat: 'Sinh hoạt' },
  { time: '10:35 - 11:20', mon: 'Anh', tue: 'Thể dục', wed: 'Tin học', thu: 'Công nghệ', fri: 'GDQP', sat: '-' },
];
