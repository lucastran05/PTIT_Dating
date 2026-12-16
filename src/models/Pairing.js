export const preferences = [
  { key: 'freeTimes', label: 'Thời gian thường rảnh', options: ['Sáng trong tuần', 'Chiều trong tuần', 'Tối trong tuần', 'Ban ngày cuối tuần', 'Tối cuối tuần'] },
  { key: 'dateIdeas', label: 'Muốn cùng nhau', options: ['Đi cà phê', 'Đi dạo', 'Học nhóm', 'Xem phim', 'Ăn vặt', 'Chơi thể thao', 'Chụp ảnh', 'Đi triển lãm', 'Chơi game'] },
  { key: 'contactStyles', label: 'Cách trò chuyện', options: ['Nhắn tin', 'Gọi điện', 'Gọi video', 'Gặp trực tiếp'] },
  { key: 'priorities', label: 'Điều mình coi trọng', options: ['Chân thành', 'Hài hước', 'Biết lắng nghe', 'Tôn trọng riêng tư', 'Cùng phát triển', 'Đúng giờ'] },
];

// Each category contributes at most one point, even if many options overlap.
export function commonGround(me, other) {
  if (!me) return [];
  return [...preferences, { key: 'interests' }].flatMap(({ key }) => {
    const first = me[key]?.find(value => other[key]?.includes(value));
    return first ? [first] : [];
  });
}

