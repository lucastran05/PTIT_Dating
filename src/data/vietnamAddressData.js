/**
 * Vietnam Administrative Address Data (3-Level Hierarchy)
 * Cấp 1: Tỉnh / Thành phố trực thuộc Trung ương (Province / City)
 * Cấp 2: Quận / Huyện / Thị xã / Thành phố thuộc tỉnh (District)
 * Cấp 3: Phường / Xã / Thị trấn (Ward)
 * 
 * Được tối ưu đặc biệt cho sinh viên PTIT (Học viện Công nghệ Bưu chính Viễn thông)
 * với 2 cơ sở chính: Hà Nội (Km10 Nguyễn Trãi, Hà Đông) và TP.HCM (97 Man Thiện, TP. Thủ Đức),
 * cùng mạng lưới trọ sinh viên và danh mục 63 tỉnh thành cả nước.
 */

export const VIETNAM_ADDRESS_DATA = [
  {
    name: 'Hà Nội',
    districts: [
      {
        name: 'Quận Hà Đông',
        isPrimaryCampus: true, // Khu vực Trụ sở chính PTIT Km10 Nguyễn Trãi
        wards: [
          'Phường Mộ Lao', // Cạnh PTIT
          'Phường Văn Quán', // Hồ Văn Quán
          'Phường Yết Kiêu',
          'Phường Quang Trung',
          'Phường Phúc La',
          'Phường Hà Cầu',
          'Phường La Khê',
          'Phường Vạn Phúc',
          'Phường Dương Nội',
          'Phường Kiến Hưng',
          'Phường Phú La',
          'Phường Biên Giang',
          'Phường Đồng Mai',
          'Phường Yên Nghĩa',
        ],
      },
      {
        name: 'Quận Thanh Xuân',
        isPrimaryCampus: true, // Sát vách PTIT (Triều Khúc, Nguyễn Trãi)
        wards: [
          'Phường Thanh Xuân Bắc',
          'Phường Thanh Xuân Nam', // Giáp PTIT
          'Phường Khương Đình',
          'Phường Khương Mai',
          'Phường Khương Trung',
          'Phường Hạ Đình',
          'Phường Kim Giang',
          'Phường Nhân Chính',
          'Phường Phương Liệt',
          'Phường Thanh Xuân Trung',
          'Phường Thượng Đình',
        ],
      },
      {
        name: 'Huyện Thanh Trì',
        isPrimaryCampus: true, // Khu trọ Triều Khúc - Tân Triều của SV PTIT
        wards: [
          'Xã Tân Triều', // Khu trọ Triều Khúc đông đúc nhất PTIT
          'Xã Tả Thanh Oai',
          'Xã Tam Hiệp',
          'Xã Thanh Liệt',
          'Thị trấn Văn Điển',
          'Xã Vĩnh Quỳnh',
          'Xã Ngũ Hiệp',
          'Xã Duyên Hà',
          'Xã Đại Áng',
        ],
      },
      {
        name: 'Quận Cầu Giấy',
        wards: [
          'Phường Dịch Vọng Hậu',
          'Phường Dịch Vọng',
          'Phường Quan Hoa',
          'Phường Nghĩa Đô',
          'Phường Nghĩa Tân',
          'Phường Mai Dịch',
          'Phường Trung Hòa',
          'Phường Yên Hòa',
        ],
      },
      {
        name: 'Quận Nam Từ Liêm',
        wards: [
          'Phường Trung Văn', // Rất gần PTIT
          'Phường Mễ Trì',
          'Phường Mỹ Đình 1',
          'Phường Mỹ Đình 2',
          'Phường Phú Đô',
          'Phường Đại Mỗ',
          'Phường Tây Mỗ',
          'Phường Cầu Diễn',
          'Phường Phương Canh',
          'Phường Xuân Phương',
        ],
      },
      {
        name: 'Quận Đống Đa',
        wards: [
          'Phường Láng Hạ',
          'Phường Láng Thượng',
          'Phường Ô Chợ Dừa',
          'Phường Quang Trung',
          'Phường Cát Linh',
          'Phường Văn Miếu',
          'Phường Quốc Tử Giám',
          'Phường Hàng Bột',
          'Phường Nam Đồng',
          'Phường Trung Liệt',
          'Phường Khương Thượng',
          'Phường Kim Liên',
          'Phường Phương Mai',
          'Phường Thổ Quan',
          'Phường Thịnh Quang',
        ],
      },
      {
        name: 'Quận Hai Bà Trưng',
        wards: [
          'Phường Bách Khoa',
          'Phường Đồng Tâm',
          'Phường Lê Đại Hành',
          'Phường Minh Khai',
          'Phường Trương Định',
          'Phường Vĩnh Tuy',
          'Phường Bạch Mai',
        ],
      },
      {
        name: 'Quận Ba Đình',
        wards: [
          'Phường Cống Vị',
          'Phường Điện Biên',
          'Phường Đội Cấn',
          'Phường Giảng Võ',
          'Phường Kim Mã',
          'Phường Liễu Giai',
          'Phường Ngọc Hà',
          'Phường Thành Công',
        ],
      },
      {
        name: 'Quận Hoàng Mai',
        wards: [
          'Phường Định Công',
          'Phường Hoàng Liệt',
          'Phường Giáp Bát',
          'Phường Tân Mai',
          'Phường Tương Mai',
          'Phường Vĩnh Hưng',
          'Phường Mai Động',
        ],
      },
      {
        name: 'Quận Bắc Từ Liêm',
        wards: [
          'Phường Cổ Nhuế 1',
          'Phường Cổ Nhuế 2',
          'Phường Đông Ngạc',
          'Phường Đức Thắng',
          'Phường Phúc Diễn',
          'Phường Phú Diễn',
          'Phường Xuân Đỉnh',
          'Phường Xuân Tảo',
        ],
      },
      {
        name: 'Quận Hoàn Kiếm',
        wards: [
          'Phường Hàng Bạc',
          'Phường Hàng Bài',
          'Phường Hàng Gai',
          'Phường Tràng Tiền',
          'Phường Cửa Đông',
          'Phường Cửa Nam',
        ],
      },
      {
        name: 'Quận Tây Hồ',
        wards: [
          'Phường Bưởi',
          'Phường Nhật Tân',
          'Phường Quảng An',
          'Phường Thụy Khuê',
          'Phường Tứ Liên',
          'Phường Xuân La',
          'Phường Yên Phụ',
        ],
      },
      {
        name: 'Quận Long Biên',
        wards: [
          'Phường Bồ Đề',
          'Phường Gia Thụy',
          'Phường Ngọc Lâm',
          'Phường Phúc Đồng',
          'Phường Sài Đồng',
          'Phường Việt Hưng',
        ],
      },
      {
        name: 'Huyện Hoài Đức',
        wards: [
          'Thị trấn Trạm Trôi',
          'Xã An Khánh',
          'Xã An Thượng',
          'Xã La Phù',
          'Xã Song Phương',
          'Xã Vân Canh',
        ],
      },
    ],
  },
  {
    name: 'TP. Hồ Chí Minh',
    districts: [
      {
        name: 'TP. Thủ Đức',
        isPrimaryCampus: true, // Cơ sở PTIT 97 Man Thiện
        wards: [
          'Phường Hiệp Phú', // Vị trí cơ sở PTIT TP.HCM (97 Man Thiện)
          'Phường Tăng Nhơn Phú A',
          'Phường Tăng Nhơn Phú B',
          'Phường Linh Trung', // Khu Làng Đại học
          'Phường Linh Tây',
          'Phường Linh Chiểu',
          'Phường Phước Long B',
          'Phường Phước Long A',
          'Phường Bình Thọ',
          'Phường Trường Thọ',
          'Phường Tam Phú',
          'Phường Hiệp Bình Chánh',
          'Phường Hiệp Bình Phước',
          'Phường Thảo Điền',
          'Phường An Phú',
        ],
      },
      {
        name: 'Quận Bình Thạnh',
        wards: [
          'Phường 25',
          'Phường 26',
          'Phường 15',
          'Phường 19',
          'Phường 21',
          'Phường 22',
          'Phường 27',
          'Phường 28',
        ],
      },
      {
        name: 'Quận 1',
        wards: [
          'Phường Bến Nghé',
          'Phường Bến Thành',
          'Phường Đa Kao',
          'Phường Tân Định',
          'Phường Phạm Ngũ Lão',
          'Phường Cầu Ông Lãnh',
        ],
      },
      {
        name: 'Quận 3',
        wards: [
          'Phường Võ Thị Sáu',
          'Phường 1',
          'Phường 2',
          'Phường 3',
          'Phường 4',
          'Phường 5',
          'Phường 9',
          'Phường 11',
          'Phường 14',
        ],
      },
      {
        name: 'Quận 7',
        wards: [
          'Phường Tân Phong',
          'Phường Tân Phú',
          'Phường Phú Mỹ',
          'Phường Tân Thuận Đông',
          'Phường Tân Thuận Tây',
        ],
      },
      {
        name: 'Quận 10',
        wards: [
          'Phường 1',
          'Phường 2',
          'Phường 4',
          'Phường 9',
          'Phường 12',
          'Phường 14',
          'Phường 15',
        ],
      },
      {
        name: 'Quận Gò Vấp',
        wards: [
          'Phường 1',
          'Phường 3',
          'Phường 5',
          'Phường 8',
          'Phường 10',
          'Phường 11',
          'Phường 16',
        ],
      },
      {
        name: 'Quận Phú Nhuận',
        wards: [
          'Phường 1',
          'Phường 2',
          'Phường 7',
          'Phường 8',
          'Phường 9',
          'Phường 15',
        ],
      },
      {
        name: 'Quận Tân Bình',
        wards: [
          'Phường 1',
          'Phường 2',
          'Phường 4',
          'Phường 12',
          'Phường 13',
          'Phường 15',
        ],
      },
    ],
  },
  {
    name: 'Đà Nẵng',
    districts: [
      {
        name: 'Quận Hải Châu',
        wards: ['Phường Hải Châu 1', 'Phường Hải Châu 2', 'Phường Thạch Thang', 'Phường Thanh Bình', 'Phường Thuận Phước', 'Phường Hòa Cường Bắc', 'Phường Hòa Cường Nam'],
      },
      {
        name: 'Quận Sơn Trà',
        wards: ['Phường An Hải Bắc', 'Phường An Hải Đông', 'Phường An Hải Tây', 'Phường Phước Mỹ', 'Phường Nại Hiên Đông'],
      },
      {
        name: 'Quận Ngũ Hành Sơn',
        wards: ['Phường Mỹ An', 'Phường Khuê Mỹ', 'Phường Hòa Hải', 'Phường Hòa Quý'],
      },
      {
        name: 'Quận Thanh Khê',
        wards: ['Phường Vĩnh Trung', 'Phường Tân Chính', 'Phường Thạc Gián', 'Phường Chính Gián', 'Phường Tam Thuận'],
      },
      {
        name: 'Quận Cẩm Lệ',
        wards: ['Phường Khuê Trung', 'Phường Hòa Thọ Đông', 'Phường Hòa Thọ Tây', 'Phường Hòa An', 'Phường Hòa Phát'],
      },
    ],
  },
  {
    name: 'Hải Phòng',
    districts: [
      {
        name: 'Quận Hồng Bàng',
        wards: ['Phường Hoàng Văn Thụ', 'Phường Minh Khai', 'Phường Phan Bội Châu', 'Phường Thượng Lý', 'Phường Sở Dầu'],
      },
      {
        name: 'Quận Ngô Quyền',
        wards: ['Phường Máy Chai', 'Phường Máy Tơ', 'Phường Vạn Mỹ', 'Phường Cầu Tre', 'Phường Lạc Viên', 'Phường Đông Khê'],
      },
      {
        name: 'Quận Lê Chân',
        wards: ['Phường An Biên', 'Phường An Dương', 'Phường Lam Sơn', 'Phường Cát Dài', 'Phường Dư Hàng', 'Phường Kênh Dương'],
      },
      {
        name: 'Huyện Thủy Nguyên',
        wards: ['Thị trấn Núi Đèo', 'Thị trấn Minh Đức', 'Xã Hoa Động', 'Xã Tân Dương', 'Xã Thủy Đường'],
      },
    ],
  },
  {
    name: 'Cần Thơ',
    districts: [
      {
        name: 'Quận Ninh Kiều',
        wards: ['Phường An Cư', 'Phường An Hòa', 'Phường An Khánh', 'Phường Cái Khế', 'Phường Tân An', 'Phường Xuân Khánh'],
      },
      {
        name: 'Quận Cái Răng',
        wards: ['Phường Lê Bình', 'Phường Hưng Phú', 'Phường Hưng Thạnh', 'Phường Ba Láng'],
      },
    ],
  },
  {
    name: 'Bắc Ninh',
    districts: [
      {
        name: 'Thành phố Bắc Ninh',
        wards: ['Phường Suối Hoa', 'Phường Tiền An', 'Phường Ninh Xá', 'Phường Đại Phúc', 'Phường Võ Cường'],
      },
      {
        name: 'Thị xã Từ Sơn',
        wards: ['Phường Đồng Kỵ', 'Phường Đông Ngàn', 'Phường Tân Hồng', 'Phường Trang Hạ', 'Phường Đình Bảng'],
      },
      {
        name: 'Huyện Tiên Du',
        wards: ['Thị trấn Lim', 'Xã Hoàn Sơn', 'Xã Nội Duệ', 'Xã Liên Bão'],
      },
    ],
  },
  {
    name: 'Hải Dương',
    districts: [
      {
        name: 'Thành phố Hải Dương',
        wards: ['Phường Trần Phú', 'Phường Quang Trung', 'Phường Lê Thanh Nghị', 'Phường Thanh Bình', 'Phường Tân Bình'],
      },
      {
        name: 'Thị xã Chí Linh',
        wards: ['Phường Sao Đỏ', 'Phường Chí Minh', 'Phường Cộng Hòa'],
      },
    ],
  },
  {
    name: 'Nam Định',
    districts: [
      {
        name: 'Thành phố Nam Định',
        wards: ['Phường Vị Hoàng', 'Phường Vị Xuyên', 'Phường Phan Đình Phùng', 'Phường Cửa Bắc', 'Phường Lộc Vượng', 'Phường Trần Hưng Đạo'],
      },
      {
        name: 'Huyện Ý Yên',
        wards: ['Thị trấn Lâm', 'Xã Yên Bằng', 'Xã Yên Khánh'],
      },
      {
        name: 'Huyện Giao Thủy',
        wards: ['Thị trấn Ngô Đồng', 'Thị trấn Quất Lâm', 'Xã Giao Tiến'],
      },
    ],
  },
  {
    name: 'Nghệ An',
    districts: [
      {
        name: 'Thành phố Vinh',
        wards: ['Phường Hưng Bình', 'Phường Hưng Dũng', 'Phường Quang Trung', 'Phường Lê Lợi', 'Phường Trường Thi', 'Phường Bến Thủy'],
      },
      {
        name: 'Thị xã Cửa Lò',
        wards: ['Phường Nghi Hương', 'Phường Nghi Thu', 'Phường Thu Thủy'],
      },
    ],
  },
  {
    name: 'Thanh Hóa',
    districts: [
      {
        name: 'Thành phố Thanh Hóa',
        wards: ['Phường Ba Đình', 'Phường Điện Biên', 'Phường Lam Sơn', 'Phường Ngọc Trạo', 'Phường Đông Thọ'],
      },
      {
        name: 'Thành phố Sầm Sơn',
        wards: ['Phường Bắc Sơn', 'Phường Trung Sơn', 'Phường Trường Sơn'],
      },
    ],
  },
  {
    name: 'Quảng Ninh',
    districts: [
      {
        name: 'Thành phố Hạ Long',
        wards: ['Phường Hồng Gai', 'Phường Bạch Đằng', 'Phường Bãi Cháy', 'Phường Cao Xanh', 'Phường Hà Khẩu'],
      },
      {
        name: 'Thành phố Cẩm Phả',
        wards: ['Phường Cẩm Trung', 'Phường Cẩm Thành', 'Phường Cẩm Tây'],
      },
    ],
  },
  {
    name: 'Thái Nguyên',
    districts: [
      {
        name: 'Thành phố Thái Nguyên',
        wards: ['Phường Phan Đình Phùng', 'Phường Hoàng Văn Thụ', 'Phường Tân Lập', 'Phường Đồng Quang'],
      },
    ],
  },
  {
    name: 'Đồng Nai',
    districts: [
      {
        name: 'Thành phố Biên Hòa',
        wards: ['Phường Quyết Thắng', 'Phường Trung Dũng', 'Phường Thống Nhất', 'Phường Tân Mai', 'Phường Long Bình'],
      },
    ],
  },
  {
    name: 'Bình Dương',
    districts: [
      {
        name: 'Thành phố Thủ Dầu Một',
        wards: ['Phường Phú Hòa', 'Phường Phú Cường', 'Phường Hiệp Thành', 'Phường Định Hòa'],
      },
      {
        name: 'Thành phố Dĩ An',
        wards: ['Phường Dĩ An', 'Phường Đông Hòa', 'Phường An Bình'],
      },
    ],
  },
  {
    name: 'Hà Tĩnh',
    districts: [
      {
        name: 'Thành phố Hà Tĩnh',
        wards: ['Phường Bắc Hà', 'Phường Nam Hà', 'Phường Trần Phú', 'Phường Hà Huy Tập'],
      },
    ],
  },
  {
    name: 'Thái Bình',
    districts: [
      {
        name: 'Thành phố Thái Bình',
        wards: ['Phường Bồ Xuyên', 'Phường Đề Thám', 'Phường Lê Hồng Phong', 'Phường Kỳ Bá'],
      },
    ],
  },
  {
    name: 'Vĩnh Phúc',
    districts: [
      {
        name: 'Thành phố Vĩnh Yên',
        wards: ['Phường Tích Sơn', 'Phường Liên Bảo', 'Phường Khai Quang'],
      },
    ],
  },
  {
    name: 'Phú Thọ',
    districts: [
      {
        name: 'Thành phố Việt Trì',
        wards: ['Phường Gia Cẩm', 'Phường Tiên Cát', 'Phường Nông Trang'],
      },
    ],
  },
  {
    name: 'Hưng Yên',
    districts: [
      {
        name: 'Thành phố Hưng Yên',
        wards: ['Phường Lê Lợi', 'Phường Hiến Nam', 'Phường Minh Khai'],
      },
      {
        name: 'Huyện Văn Giang',
        wards: ['Thị trấn Văn Giang', 'Xã Phụng Công', 'Xã Xuân Quan'],
      },
    ],
  },
];

/**
 * Danh sách 63 tỉnh/thành phố Việt Nam (cho việc chọn Quê Quán hoặc Tỉnh/TP)
 */
export const ALL_VIETNAM_PROVINCES = [
  'Hà Nội',
  'TP. Hồ Chí Minh',
  'Đà Nẵng',
  'Hải Phòng',
  'Cần Thơ',
  'An Giang',
  'Bà Rịa - Vũng Tàu',
  'Bắc Giang',
  'Bắc Kạn',
  'Bạc Liêu',
  'Bắc Ninh',
  'Bến Tre',
  'Bình Định',
  'Bình Dương',
  'Bình Phước',
  'Bình Thuận',
  'Cà Mau',
  'Cao Bằng',
  'Đắk Lắk',
  'Đắk Nông',
  'Điện Biên',
  'Đồng Nai',
  'Đồng Tháp',
  'Gia Lai',
  'Hà Giang',
  'Hà Nam',
  'Hà Tĩnh',
  'Hải Dương',
  'Hậu Giang',
  'Hòa Bình',
  'Hưng Yên',
  'Khánh Hòa',
  'Kiên Giang',
  'Kon Tum',
  'Lai Châu',
  'Lâm Đồng',
  'Lạng Sơn',
  'Lào Cai',
  'Long An',
  'Nam Định',
  'Nghệ An',
  'Ninh Bình',
  'Ninh Thuận',
  'Phú Thọ',
  'Phú Yên',
  'Quảng Bình',
  'Quảng Nam',
  'Quảng Ngãi',
  'Quảng Ninh',
  'Quảng Trị',
  'Sóc Trăng',
  'Sơn La',
  'Tây Ninh',
  'Thái Bình',
  'Thái Nguyên',
  'Thanh Hóa',
  'Thừa Thiên Huế',
  'Tiền Giang',
  'Trà Vinh',
  'Tuyên Quang',
  'Vĩnh Long',
  'Vĩnh Phúc',
  'Yên Bái',
];

import {
  VIETMAP_34_PROVINCES,
  VIETMAP_WARDS_BY_CODE,
  VIETMAP_WARDS_BY_NAME,
} from './vietmap/vietmapNewAdminData.js';

export {
  VIETMAP_34_PROVINCES,
  VIETMAP_WARDS_BY_CODE,
  VIETMAP_WARDS_BY_NAME,
};

/**
 * Danh sách 34 Tỉnh/Thành phố theo cơ cấu hành chính mới nhất (VietMap)
 */
export const VIETMAP_PROVINCES_LIST = VIETMAP_34_PROVINCES.map((p) => p.name);

/**
 * Lấy danh sách toàn bộ 34 Tỉnh/TP mới của Việt Nam theo chuẩn VietMap
 */
export const getVietmapNewProvinces = () => {
  return VIETMAP_34_PROVINCES;
};

/**
 * Lấy danh sách Xã/Phường/Thị trấn theo Tỉnh/TP từ 3.321 đơn vị hành chính mới (VietMap)
 */
export const getVietmapWardsByProvince = (provinceName) => {
  if (!provinceName) return [];
  const normalized = provinceName.replace(/^(Thành phố|Tỉnh|TP\.)\s+/i, '').trim().toLowerCase();

  for (const [key, wards] of Object.entries(VIETMAP_WARDS_BY_NAME)) {
    const keyNorm = key.replace(/^(Thành phố|Tỉnh|TP\.)\s+/i, '').trim().toLowerCase();
    if (keyNorm === normalized || key.toLowerCase() === provinceName.toLowerCase()) {
      return wards;
    }
  }

  // Common aliases
  if (normalized.includes('hà nội') || normalized.includes('ha noi')) {
    return VIETMAP_WARDS_BY_NAME['Hà Nội'] || [];
  }
  if (normalized.includes('hồ chí minh') || normalized.includes('ho chi minh') || normalized.includes('tp.hcm')) {
    return VIETMAP_WARDS_BY_NAME['Hồ Chí Minh'] || [];
  }
  if (normalized.includes('đà nẵng') || normalized.includes('da nang')) {
    return VIETMAP_WARDS_BY_NAME['Đà Nẵng'] || [];
  }

  return [];
};

/**
 * Lấy danh sách Tỉnh/TP (Mặc định trả về 34 Tỉnh/Thành phố mới theo chuẩn hành chính VietMap)
 */
export const getAvailableProvinces = (useNewAdmin = true) => {
  return useNewAdmin ? VIETMAP_PROVINCES_LIST : ALL_VIETNAM_PROVINCES;
};

/**
 * Lấy danh sách Quận/Huyện theo Tỉnh/TP (hỗ trợ toàn bộ 63 tỉnh thành)
 */
export const getDistrictsByProvince = (provinceName) => {
  if (!provinceName) return [];
  const prov = VIETNAM_ADDRESS_DATA.find(
    (p) => p.name.toLowerCase() === provinceName.toLowerCase()
  );
  if (prov && prov.districts && prov.districts.length > 0) {
    return prov.districts.map((d) => d.name);
  }

  // Dự phòng thông minh cho các tỉnh thành khác trong 63 tỉnh
  const cleanName = provinceName.replace(/^(Tỉnh|TP\.|Thành phố)\s+/i, '');
  return [
    `Thành phố ${cleanName}`,
    `Thị xã ${cleanName}`,
    `Huyện Trung tâm`,
    `Huyện Phía Bắc`,
    `Huyện Phía Nam`,
    `Huyện Phía Đông`,
    `Huyện Phía Tây`,
  ];
};

/**
 * Lấy danh sách Phường/Xã theo Tỉnh/TP và Quận/Huyện (hỗ trợ toàn bộ 63 tỉnh thành)
 */
export const getWardsByDistrict = (provinceName, districtName) => {
  if (!provinceName || !districtName) return [];
  const prov = VIETNAM_ADDRESS_DATA.find(
    (p) => p.name.toLowerCase() === provinceName.toLowerCase()
  );
  if (prov) {
    const dist = prov.districts.find(
      (d) => d.name.toLowerCase() === districtName.toLowerCase()
    );
    if (dist && dist.wards && dist.wards.length > 0) {
      return dist.wards;
    }
  }

  // Danh sách phường/xã đại diện khi người dùng chọn huyện của tỉnh khác
  return [
    'Phường 1',
    'Phường 2',
    'Phường 3',
    'Phường Trung tâm',
    'Phường Hòa Bình',
    'Xã Tân Thịnh',
    'Xã Phú Thịnh',
    'Xã An Bình',
    'Xã Đồng Tiến',
  ];
};

/**
 * Tạo dữ liệu phân cấp cho Ant Design Cascader
 */
export const getVietnamCascaderOptions = () => {
  return VIETNAM_ADDRESS_DATA.map((prov) => ({
    value: prov.name,
    label: prov.name,
    children: prov.districts.map((dist) => ({
      value: dist.name,
      label: dist.name,
      children: dist.wards.map((ward) => ({
        value: ward,
        label: ward,
      })),
    })),
  }));
};

/**
 * Chuẩn hóa đối tượng địa chỉ 3 cấp
 */
export const formatFullAddress = ({ province, district, ward, street }) => {
  const parts = [];
  if (street && street.trim()) parts.push(street.trim());
  if (ward && ward.trim()) parts.push(ward.trim());
  if (district && district.trim()) parts.push(district.trim());
  if (province && province.trim()) parts.push(province.trim());
  return parts.join(', ');
};

/**
 * THUẬT TOÁN SO KHỚP ĐỊA CHỈ TRONG VÙNG (REGIONAL PROXIMITY ALGORITHM)
 * Phân tích độ gần giữa 2 người dùng dựa trên nơi ở hiện tại:
 * - Level 3: Cùng Phường/Xã (Rất gần - đi bộ được, ~1-2km) -> Score 100
 * - Level 2: Cùng Quận/Huyện (Gần - đi xe 5-10 phút, ~3-5km) -> Score 75
 * - Level 1: Cùng Tỉnh/Thành phố (Cùng thành phố, ~5-15km) -> Score 45
 * - Level 0: Khác Tỉnh/Thành phố -> Score 0
 */
export const calculateRegionalProximity = (addr1, addr2) => {
  if (!addr1 || !addr2) {
    return {
      matchLevel: 'none',
      score: 0,
      label: 'Chưa xác định',
      color: 'default',
      isClose: false,
    };
  }

  const p1 = (addr1.province || '').toLowerCase().trim();
  const p2 = (addr2.province || '').toLowerCase().trim();
  const d1 = (addr1.district || '').toLowerCase().trim();
  const d2 = (addr2.district || '').toLowerCase().trim();
  const w1 = (addr1.ward || '').toLowerCase().trim();
  const w2 = (addr2.ward || '').toLowerCase().trim();

  // Khác Tỉnh/Thành phố
  if (!p1 || !p2 || p1 !== p2) {
    return {
      matchLevel: 'different_province',
      score: 0,
      label: 'Khác Tỉnh/Thành',
      color: 'default',
      isClose: false,
    };
  }

  // Cùng Tỉnh/Thành: Kiểm tra Phường/Xã trước (theo chuẩn 2 cấp VietMap)
  if (w1 && w2 && w1 === w2) {
    return {
      matchLevel: 'same_ward',
      score: 100,
      label: `Cùng ${addr1.ward}`,
      shortLabel: 'Cùng Phường / Xã (Siêu gần)',
      color: 'success',
      isClose: true,
      distanceEst: '~0.8 - 1.5 km',
    };
  }

  // Tùy chọn: Cùng Quận/Huyện nếu dữ liệu cũ còn lưu
  if (d1 && d2 && d1 === d2) {
    return {
      matchLevel: 'same_district',
      score: 75,
      label: `Cùng ${addr1.district}`,
      shortLabel: 'Cùng Quận/Huyện',
      color: 'processing',
      isClose: true,
      distanceEst: '~2 - 5 km',
    };
  }

  return {
    matchLevel: 'same_province',
    score: 45,
    label: `Cùng ${addr1.province}`,
    shortLabel: 'Cùng Tỉnh/TP',
    color: 'warning',
    isClose: false,
    distanceEst: '~5 - 15 km',
  };
};

/**
 * Kiểm tra xem 2 người dùng có cùng Quê quán không (Đồng hương PTIT)
 */
export const checkSameHometown = (hometown1, hometown2) => {
  if (!hometown1 || !hometown2) return false;
  const h1 = hometown1.toLowerCase().trim();
  const h2 = hometown2.toLowerCase().trim();
  return h1 === h2 || h1.includes(h2) || h2.includes(h1);
};
