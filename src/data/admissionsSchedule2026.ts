export type ExamRegion = 'BAC' | 'TRUNG' | 'NAM' | 'TOAN_QUOC';

export interface AdmissionsMilestone2026 {
  id: string;
  phase: 'TRUOC_THI' | 'SAU_CO_DIEM' | 'NHAP_HOC';
  phaseLabel: string;
  dateRange: string;
  deadlineNote?: string;
  title: string;
  actionRequired: string;
  whereToSubmit: string;
  isCritical?: boolean;
}

export interface ExamRound2026 {
  roundName: string;
  registerWindow: string;
  examDate: string;
  resultDate: string;
  locations: string;
}

export interface SeparateExam2026 {
  id: string;
  code: string;
  name: string;
  organizer: string;
  regions: ExamRegion[];
  regionLabel: string;
  formatAndScale: string;
  officialPortal: string;
  rounds: ExamRound2026[];
  keyTips: string;
}

export interface DossierItem2026 {
  id: string;
  group: 'XET_TUYEN_THANG' | 'THI_RIENG' | 'NHAP_HOC';
  groupLabel: string;
  title: string;
  requirementType: 'Bản chính' | 'Bản sao công chứng' | 'Bản điện tử / Trực tuyến' | 'Tùy trường / Nếu có';
  whoNeedsIt: string;
  note: string;
}

export const ADMISSIONS_2026_TIMELINE: AdmissionsMilestone2026[] = [
  {
    id: 'm-01',
    phase: 'TRUOC_THI',
    phaseLabel: 'Trước kỳ thi THPT',
    dateRange: '01/2026 – 05/2026',
    title: 'Đăng ký & dự thi các kỳ thi riêng (ĐGNL, ĐGTD, V-SAT, SPT, H-SCA)',
    actionRequired: 'Tạo tài khoản, chọn đợt thi/ca thi sớm và nộp lệ phí trên cổng riêng của từng đơn vị tổ chức thi.',
    whereToSubmit: 'Cổng thi của ĐHQG-HCM, ĐHQG-HN, ĐHBK Hà Nội, ĐHSP HN/TP.HCM hoặc trường thành viên V-SAT.',
    isCritical: true
  },
  {
    id: 'm-02',
    phase: 'TRUOC_THI',
    phaseLabel: 'Trước kỳ thi THPT',
    dateRange: '15/03 – 15/04/2026',
    title: 'Sơ tuyển vào các trường Công an nhân dân (nếu đăng ký khối CAND)',
    actionRequired: 'Mang CCCD, học bạ, giấy khám sức khỏe đến Công an xã/phường nơi đăng ký hộ khẩu thường trú để làm hồ sơ sơ tuyển.',
    whereToSubmit: 'Công an xã/phường nơi thường trú.'
  },
  {
    id: 'm-03',
    phase: 'TRUOC_THI',
    phaseLabel: 'Trước kỳ thi THPT',
    dateRange: '01/05 – 20/05/2026',
    title: 'Cấp tài khoản Hệ thống tuyển sinh cho thí sinh tự do',
    actionRequired: 'Thí sinh đã tốt nghiệp THPT các năm trước đến điểm tiếp nhận của Sở GD&ĐT để được cấp tài khoản đăng nhập hệ thống chung.',
    whereToSubmit: 'Điểm tiếp nhận hồ sơ do Sở GD&ĐT quy định (học sinh lớp 12 được cấp tại trường THPT).'
  },
  {
    id: 'm-04',
    phase: 'TRUOC_THI',
    phaseLabel: 'Trước kỳ thi THPT',
    dateRange: '17/06 – 21/06/2026',
    title: 'Thực hành đăng ký & điều chỉnh nguyện vọng (chạy thử nghiệm)',
    actionRequired: 'Đăng nhập Cổng thông tin tuyển sinh Bộ GD&ĐT để tập đặt thứ tự nguyện vọng trước khi mở cổng chính thức.',
    whereToSubmit: 'Hệ thống hỗ trợ tuyển sinh chung của Bộ GD&ĐT (thisinh.thitotnghiepthpt.edu.vn).'
  },
  {
    id: 'm-05',
    phase: 'TRUOC_THI',
    phaseLabel: 'Trước kỳ thi THPT',
    dateRange: 'Trước 17h00 ngày 20/06/2026',
    deadlineNote: 'Hạn chót',
    title: 'Nộp hồ sơ Xét tuyển thẳng, Ưu tiên xét tuyển & minh chứng quy đổi (IELTS/SAT)',
    actionRequired: 'Nộp hồ sơ minh chứng giải HSG quốc gia/tỉnh, chứng chỉ ngoại ngữ quốc tế hoặc chứng chỉ SAT/ACT theo thông báo từng trường.',
    whereToSubmit: 'Nộp trực tuyến hoặc trực tiếp tại trường đại học xét tuyển.',
    isCritical: true
  },
  {
    id: 'm-06',
    phase: 'SAU_CO_DIEM',
    phaseLabel: 'Sau khi có điểm thi',
    dateRange: '01/07/2026',
    title: 'Công bố điểm thi tốt nghiệp THPT 2026',
    actionRequired: 'Tra cứu điểm thi chính thức; nếu có nhu cầu phúc khảo thì nộp đơn từ 01/07 đến 05/07/2026.',
    whereToSubmit: 'Cổng tra cứu Sở GD&ĐT & Hệ thống Bộ GD&ĐT.'
  },
  {
    id: 'm-07',
    phase: 'SAU_CO_DIEM',
    phaseLabel: 'Sau khi có điểm thi',
    dateRange: '02/07 – 17h00 ngày 14/07/2026',
    deadlineNote: 'Quan trọng nhất',
    title: 'Đăng ký, điều chỉnh & bổ sung nguyện vọng xét tuyển chính thức',
    actionRequired: 'Đặt tất cả nguyện vọng (gồm cả kết quả ĐGNL/V-SAT/Học bạ/THPT) lên hệ thống chung; được sửa không giới hạn số lần trong thời gian này.',
    whereToSubmit: 'Hệ thống hỗ trợ tuyển sinh chung của Bộ GD&ĐT.',
    isCritical: true
  },
  {
    id: 'm-08',
    phase: 'SAU_CO_DIEM',
    phaseLabel: 'Sau khi có điểm thi',
    dateRange: '08/07 – 10/07/2026',
    title: 'Bộ GD&ĐT công bố điểm sàn khối Sức khỏe, Sư phạm & Luật',
    actionRequired: 'Kiểm tra lại điểm của bản thân có đạt ngưỡng đảm bảo chất lượng đầu vào trước khi chốt nguyện vọng ngày 14/07.',
    whereToSubmit: 'Thông báo chính thức từ Bộ GD&ĐT.'
  },
  {
    id: 'm-09',
    phase: 'SAU_CO_DIEM',
    phaseLabel: 'Sau khi có điểm thi',
    dateRange: '15/07 – 17h00 ngày 21/07/2026',
    deadlineNote: 'Bắt buộc',
    title: 'Nộp lệ phí xét tuyển trực tuyến theo số lượng nguyện vọng',
    actionRequired: 'Thanh toán lệ phí trực tuyến đúng hạn; nếu chưa nộp lệ phí thì các nguyện vọng đã đăng ký sẽ không hợp lệ.',
    whereToSubmit: 'Cổng thanh toán trực tuyến trên Hệ thống Bộ GD&ĐT.',
    isCritical: true
  },
  {
    id: 'm-10',
    phase: 'NHAP_HOC',
    phaseLabel: 'Lọc ảo & Nhập học',
    dateRange: 'Trước 17h00 ngày 13/08/2026',
    title: 'Các trường đại học công bố điểm chuẩn & danh sách trúng tuyển đợt 1',
    actionRequired: 'Tra cứu kết quả trúng tuyển trên website từng trường và trên hệ thống Bộ GD&ĐT (chỉ trúng tuyển tối đa 1 nguyện vọng cao nhất đủ điều kiện).',
    whereToSubmit: 'Website tuyển sinh của trường đại học & Hệ thống Bộ GD&ĐT.'
  },
  {
    id: 'm-11',
    phase: 'NHAP_HOC',
    phaseLabel: 'Lọc ảo & Nhập học',
    dateRange: 'Trước 17h00 ngày 21/08/2026',
    deadlineNote: 'Bắt buộc',
    title: 'Xác nhận nhập học trực tuyến đợt 1 & chuẩn bị hồ sơ giấy nhập học',
    actionRequired: 'Bấm xác nhận nhập học trên Hệ thống Bộ GD&ĐT (quá hạn xem như từ chối nhập học), sau đó nộp hồ sơ giấy từ 22/08/2026 theo lịch từng trường.',
    whereToSubmit: 'Hệ thống Bộ GD&ĐT (trực tuyến) → Trường đại học trúng tuyển (hồ sơ giấy).',
    isCritical: true
  }
];

export const SEPARATE_EXAMS_2026: SeparateExam2026[] = [
  {
    id: 'exam-vact',
    code: 'V-ACT (ĐHQG-HCM)',
    name: 'Kỳ thi Đánh giá năng lực ĐHQG TP.HCM',
    organizer: 'Đại học Quốc gia TP.HCM',
    regions: ['NAM', 'TRUNG'],
    regionLabel: 'Miền Nam & Miền Trung – Tây Nguyên',
    formatAndScale: '120 câu trắc nghiệm (150 phút) · Thang 1.200 điểm',
    officialPortal: 'https://thinangluc.vnuhcm.edu.vn',
    rounds: [
      {
        roundName: 'Đợt 1',
        registerWindow: '24/01/2026 – 23/02/2026',
        examDate: '05/04/2026 (Chủ Nhật)',
        resultDate: '17/04/2026',
        locations: '15 tỉnh/thành: TP.HCM, Huế, Đà Nẵng, Quảng Ngãi, Gia Lai, Đắk Lắk, Khánh Hòa, Lâm Đồng, Đồng Nai, Tây Ninh, Đồng Tháp, Vĩnh Long, An Giang, Cần Thơ, Cà Mau.'
      },
      {
        roundName: 'Đợt 2',
        registerWindow: '18/04/2026 – 25/04/2026',
        examDate: '24/05/2026 (Chủ Nhật)',
        resultDate: '06/06/2026',
        locations: '9 tỉnh/thành: TP.HCM, Huế, Gia Lai, Đắk Lắk, Khánh Hòa, Lâm Đồng, Đồng Nai, Đồng Tháp, An Giang.'
      }
    ],
    keyTips: 'Hơn 100 trường ĐH/CĐ sử dụng kết quả; thi được cả 2 đợt và lấy điểm đợt cao hơn.'
  },
  {
    id: 'exam-hsa',
    code: 'HSA (ĐHQG-HN)',
    name: 'Kỳ thi Đánh giá năng lực ĐHQG Hà Nội',
    organizer: 'Trung tâm Khảo thí ĐHQG Hà Nội',
    regions: ['BAC', 'TRUNG'],
    regionLabel: 'Miền Bắc & Bắc Trung Bộ',
    formatAndScale: 'Thi trên máy tính (195 phút) · Thang 150 điểm',
    officialPortal: 'https://khaothi.vnu.edu.vn',
    rounds: [
      {
        roundName: '6 đợt liên tiếp (tháng 3 – 5/2026)',
        registerWindow: 'Mở tài khoản & chọn ca từ tháng 01 – 02/2026',
        examDate: '07/03/2026 – 24/05/2026 (cuối tuần)',
        resultDate: 'Trả điểm ngay sau khi kết thúc bài thi (cấp giấy sau ~14 ngày)',
        locations: 'Các cụm thi tại Hà Nội, Thái Nguyên, Hải Phòng, Hưng Yên, Ninh Bình, Thanh Hóa, Nghệ An, Hà Tĩnh…'
      }
    ],
    keyTips: 'Mỗi thí sinh được dự thi tối đa 2 lần/năm, 2 lần thi cách nhau ít nhất 28 ngày.'
  },
  {
    id: 'exam-tsa',
    code: 'TSA (ĐHBK Hà Nội)',
    name: 'Kỳ thi Đánh giá tư duy ĐH Bách khoa Hà Nội',
    organizer: 'Đại học Bách khoa Hà Nội (HUST)',
    regions: ['BAC', 'TRUNG'],
    regionLabel: 'Miền Bắc & Miền Trung',
    formatAndScale: '3 phần Tư duy Toán – Đọc hiểu – Khoa học (150 phút) · Thang 100 điểm',
    officialPortal: 'https://tsa.hust.edu.vn',
    rounds: [
      {
        roundName: 'Đợt 1',
        registerWindow: '05/12/2025 – 15/12/2025',
        examDate: '24 – 25/01/2026',
        resultDate: 'Sau thi ~10 ngày',
        locations: 'Khoảng 30 điểm thi tại Hà Nội, Hải Phòng, Thái Nguyên, Hưng Yên, Quảng Ninh, Ninh Bình, Lào Cai, Thanh Hóa, Nghệ An, Hà Tĩnh, Đà Nẵng…'
      },
      {
        roundName: 'Đợt 2',
        registerWindow: '05/02/2026 – 15/02/2026',
        examDate: '14 – 15/03/2026',
        resultDate: 'Sau thi ~10 ngày',
        locations: 'Các cụm điểm thi tương tự Đợt 1 trên hệ thống đối tác HUST.'
      },
      {
        roundName: 'Đợt 3',
        registerWindow: '05/04/2026 – 15/04/2026',
        examDate: '16 – 17/05/2026',
        resultDate: 'Sau thi ~10 ngày',
        locations: 'Các cụm điểm thi tại Hà Nội và các tỉnh miền Bắc, Bắc Trung Bộ, Đà Nẵng.'
      }
    ],
    keyTips: 'Phù hợp khối Kỹ thuật, CNTT, Bán dẫn, Kinh tế kỹ thuật; chứng nhận có giá trị 2 năm.'
  },
  {
    id: 'exam-vsat',
    code: 'V-SAT',
    name: 'Kỳ thi Đánh giá đầu vào Đại học trên máy tính (V-SAT)',
    organizer: 'Trung tâm Khảo thí Quốc gia & Liên minh các trường ĐH',
    regions: ['TOAN_QUOC', 'NAM', 'BAC', 'TRUNG'],
    regionLabel: 'Toàn quốc (thi tại trường thành viên)',
    formatAndScale: 'Thi từng môn độc lập trên máy tính (Toán, Lý, Hóa, Sinh, Anh, Văn, Sử, Địa) · Thang 150đ/môn',
    officialPortal: 'Cổng tuyển sinh của trường thành viên tổ chức thi',
    rounds: [
      {
        roundName: 'Nhiều đợt linh hoạt (1–2 đợt/tháng)',
        registerWindow: 'Mở trước mỗi đợt thi khoảng 2–4 tuần theo lịch từng trường',
        examDate: 'Từ tháng 01/2026 đến tháng 07/2026',
        resultDate: 'Công bố sau 5–10 ngày theo từng trường',
        locations: 'Thi trực tiếp tại phòng máy của các trường thành viên: ĐH Cần Thơ, HV Ngân hàng, ĐH Tài chính – Marketing, ĐH Mở TP.HCM, ĐH Sài Gòn, ĐH Đồng Tháp, UEF, ĐH Ngân hàng TP.HCM…'
      }
    ],
    keyTips: 'Thí sinh có thể thi nhiều đợt, chọn môn thuộc tổ hợp xét tuyển của mình và dùng điểm cao nhất của từng môn.'
  },
  {
    id: 'exam-spt',
    code: 'SPT (ĐHSP Hà Nội)',
    name: 'Kỳ thi Đánh giá năng lực ĐH Sư phạm Hà Nội',
    organizer: 'Trường ĐH Sư phạm Hà Nội (HNUE)',
    regions: ['BAC', 'TRUNG'],
    regionLabel: 'Miền Bắc & Miền Trung',
    formatAndScale: 'Thi từng môn (11 môn, gồm cả Tin học, Công nghệ, GDKT&PL) · Thang 10đ/môn',
    officialPortal: 'https://ts.hnue.edu.vn',
    rounds: [
      {
        roundName: 'Đợt 1',
        registerWindow: '15/03/2026 – 15/04/2026',
        examDate: '23 – 24/05/2026',
        resultDate: 'Trước 15/06/2026',
        locations: 'Hà Nội (ĐHSP Hà Nội), Sơn La (ĐH Tây Bắc), Cao Bằng (THPT Chuyên Cao Bằng), Quảng Ninh (ĐH Hạ Long), Thanh Hóa (ĐH Hồng Đức).'
      },
      {
        roundName: 'Đợt 2',
        registerWindow: '15/03/2026 – 15/04/2026',
        examDate: '30 – 31/05/2026',
        resultDate: 'Trước 15/06/2026',
        locations: 'Hà Nội (ĐHSP Hà Nội), Nghệ An (ĐH Vinh), Đà Nẵng (ĐHSP – ĐH Đà Nẵng), Bình Định/Gia Lai (ĐH Quy Nhơn).'
      }
    ],
    keyTips: 'Rất quan trọng nếu nhắm các ngành Sư phạm phía Bắc & miền Trung.'
  },
  {
    id: 'exam-hsca',
    code: 'H-SCA (ĐHSP TP.HCM)',
    name: 'Kỳ thi Đánh giá năng lực chuyên biệt ĐH Sư phạm TP.HCM',
    organizer: 'Trường ĐH Sư phạm TP.HCM (HCMUE)',
    regions: ['NAM', 'TRUNG'],
    regionLabel: 'Miền Nam & Miền Trung – Tây Nguyên',
    formatAndScale: 'Thi trên máy tính 6 môn độc lập (Toán, Lý, Hóa, Sinh, Văn, Anh) · Thang 10đ/môn',
    officialPortal: 'https://hsca.edu.vn',
    rounds: [
      {
        roundName: 'Đợt 1',
        registerWindow: '25/02/2026 – 12/03/2026',
        examDate: '26 – 29/03/2026',
        resultDate: 'Sau thi ~10–14 ngày',
        locations: 'TP.HCM (ĐHSP TP.HCM, ĐH Công Thương TP.HCM), Đà Nẵng (ĐHSP Đà Nẵng), Đắk Lắk (ĐH Tây Nguyên).'
      },
      {
        roundName: 'Đợt 2',
        registerWindow: '06/04/2026 – 13/04/2026',
        examDate: '07 – 10/05/2026',
        resultDate: 'Sau thi ~10–14 ngày',
        locations: 'TP.HCM, Đà Nẵng, Đắk Lắk và cụm phối hợp khu vực phía Nam.'
      },
      {
        roundName: 'Đợt 3',
        registerWindow: '20/04/2026 – 29/04/2026',
        examDate: '29 – 31/05/2026',
        resultDate: 'Trước 15/06/2026',
        locations: 'TP.HCM và cụm phối hợp Tây Ninh / Long An.'
      }
    ],
    keyTips: 'Có thể chọn thi đúng các môn cần cho tổ hợp ngành Sư phạm/Ngôn ngữ/KHTN.'
  },
  {
    id: 'exam-bca',
    code: 'Đánh giá Bộ Công An',
    name: 'Kỳ thi Đánh giá tuyển sinh Công an nhân dân (CA1–CA4)',
    organizer: 'Bộ Công An & các Học viện/Trường CAND',
    regions: ['TOAN_QUOC', 'BAC', 'NAM'],
    regionLabel: 'Toàn quốc (chia cụm Bắc & Nam)',
    formatAndScale: '180 phút (Tự luận Văn + Trắc nghiệm Toán, Sử, Ngoại ngữ & môn chọn) · Thang 100 điểm',
    officialPortal: 'Công an xã/phường nơi sơ tuyển & cổng tuyển sinh trường CAND',
    rounds: [
      {
        roundName: 'Kỳ thi chính thức duy nhất',
        registerWindow: 'Sơ tuyển tại Công an xã/phường từ 15/03 – 15/04/2026',
        examDate: '20/06/2026 (làm thủ tục) · 21/06/2026 (thi chính thức 07h30)',
        resultDate: 'Theo lịch các trường CAND trước lọc ảo',
        locations: 'Phía Bắc (từ Huế trở ra): Hà Nội & Sóc Sơn (HV ANND, HV CSND, HV Chính trị CAND…). Phía Nam (từ Đà Nẵng trở vào): ĐH ANND (TP. Thủ Đức, TP.HCM) & CĐ CSND II.'
      }
    ],
    keyTips: 'Bắt buộc qua vòng sơ tuyển lý lịch & sức khỏe tại Công an địa phương trước ngày 15/04/2026.'
  }
];

export const DOSSIER_CHECKLIST_2026: DossierItem2026[] = [
  {
    id: 'dos-1',
    group: 'XET_TUYEN_THANG',
    groupLabel: '1. Hồ sơ Xét tuyển thẳng & Minh chứng quy đổi (trước 20/06)',
    title: 'Phiếu đăng ký xét tuyển thẳng / ưu tiên xét tuyển (theo mẫu Bộ hoặc trường)',
    requirementType: 'Bản chính',
    whoNeedsIt: 'Thí sinh đạt giải HSG Quốc gia/Quốc tế/KHKT hoặc thuộc diện ưu tiên tuyển thẳng',
    note: 'Tải đúng mẫu trên website tuyển sinh của trường nộp hồ sơ.'
  },
  {
    id: 'dos-2',
    group: 'XET_TUYEN_THANG',
    groupLabel: '1. Hồ sơ Xét tuyển thẳng & Minh chứng quy đổi (trước 20/06)',
    title: 'Chứng chỉ Ngoại ngữ quốc tế (IELTS / TOEFL / HSK / JLPT) hoặc SAT / ACT',
    requirementType: 'Bản sao công chứng',
    whoNeedsIt: 'Thí sinh dùng chứng chỉ để cộng điểm khuyến khích hoặc quy đổi điểm môn ngoại ngữ',
    note: 'Kiểm tra thời hạn còn hiệu lực 2 năm tính đến ngày xét tuyển.'
  },
  {
    id: 'dos-3',
    group: 'XET_TUYEN_THANG',
    groupLabel: '1. Hồ sơ Xét tuyển thẳng & Minh chứng quy đổi (trước 20/06)',
    title: 'Minh chứng giải Học sinh giỏi cấp Tỉnh/Thành phố hoặc giấy tờ ưu tiên khu vực/đối tượng',
    requirementType: 'Bản sao công chứng',
    whoNeedsIt: 'Thí sinh có giải HSG, con thương binh/liệt sĩ, hộ nghèo, dân tộc thiểu số…',
    note: 'Cần đồng bộ đúng đối tượng trên hệ thống Bộ GD&ĐT.'
  },
  {
    id: 'dos-4',
    group: 'THI_RIENG',
    groupLabel: '2. Hồ sơ dự thi ĐGNL / ĐGTD / V-SAT / SPT',
    title: 'CCCD / Thẻ căn cước gắn chip còn hạn',
    requirementType: 'Bản chính',
    whoNeedsIt: 'Tất cả thí sinh dự thi các kỳ thi riêng & THPT',
    note: 'Bắt buộc mang bản gốc vào phòng thi để đối chiếu sinh trắc học.'
  },
  {
    id: 'dos-5',
    group: 'THI_RIENG',
    groupLabel: '2. Hồ sơ dự thi ĐGNL / ĐGTD / V-SAT / SPT',
    title: 'Giấy báo dự thi (tải & in từ tài khoản cá nhân) + Phiếu điểm kỳ thi riêng',
    requirementType: 'Bản điện tử / Trực tuyến',
    whoNeedsIt: 'Thí sinh thi V-ACT, HSA, TSA, V-SAT, SPT, H-SCA',
    note: 'Giữ kỹ mã tra cứu / phiếu điểm điện tử để tải lên khi đăng ký xét tuyển.'
  },
  {
    id: 'dos-6',
    group: 'NHAP_HOC',
    groupLabel: '3. Hồ sơ Nhập học Đại học chính thức (sau khi trúng tuyển)',
    title: 'Xác nhận nhập học trực tuyến trên Hệ thống Bộ GD&ĐT (trước 17h00 ngày 21/08)',
    requirementType: 'Bản điện tử / Trực tuyến',
    whoNeedsIt: 'Bắt buộc với 100% thí sinh trúng tuyển đợt 1',
    note: 'Làm bước này trước khi nộp hồ sơ giấy; quá hạn coi như từ chối trúng tuyển.'
  },
  {
    id: 'dos-7',
    group: 'NHAP_HOC',
    groupLabel: '3. Hồ sơ Nhập học Đại học chính thức (sau khi trúng tuyển)',
    title: 'Giấy báo trúng tuyển đại học',
    requirementType: 'Bản chính',
    whoNeedsIt: '100% tân sinh viên',
    note: 'Nhận bản giấy qua bưu điện hoặc in bản điện tử có mã xác thực từ cổng trường.'
  },
  {
    id: 'dos-8',
    group: 'NHAP_HOC',
    groupLabel: '3. Hồ sơ Nhập học Đại học chính thức (sau khi trúng tuyển)',
    title: 'Học bạ THPT đầy đủ cả 3 năm (Lớp 10, 11, 12)',
    requirementType: 'Bản sao công chứng',
    whoNeedsIt: '100% tân sinh viên',
    note: 'Mang kèm bản chính để trường đối chiếu nếu được yêu cầu.'
  },
  {
    id: 'dos-9',
    group: 'NHAP_HOC',
    groupLabel: '3. Hồ sơ Nhập học Đại học chính thức (sau khi trúng tuyển)',
    title: 'Giấy chứng nhận tốt nghiệp THPT tạm thời (năm 2026) hoặc Bằng tốt nghiệp THPT (năm cũ)',
    requirementType: 'Bản chính',
    whoNeedsIt: '100% tân sinh viên',
    note: 'Thí sinh tốt nghiệp năm trước nộp bản sao công chứng Bằng TN THPT.'
  },
  {
    id: 'dos-10',
    group: 'NHAP_HOC',
    groupLabel: '3. Hồ sơ Nhập học Đại học chính thức (sau khi trúng tuyển)',
    title: 'Giấy chứng nhận kết quả thi tốt nghiệp THPT 2026',
    requirementType: 'Bản chính',
    whoNeedsIt: 'Thí sinh trúng tuyển bằng điểm thi THPT (hoặc theo yêu cầu của trường)',
    note: 'Nhận tại trường THPT nơi dự thi ngay sau khi có kết quả.'
  },
  {
    id: 'dos-11',
    group: 'NHAP_HOC',
    groupLabel: '3. Hồ sơ Nhập học Đại học chính thức (sau khi trúng tuyển)',
    title: 'CCCD/Thẻ căn cước & Giấy khai sinh',
    requirementType: 'Bản sao công chứng',
    whoNeedsIt: '100% tân sinh viên',
    note: 'Nên chuẩn bị sẵn 2–3 bản công chứng mỗi loại để dự phòng làm thẻ ngân hàng/KTX.'
  },
  {
    id: 'dos-12',
    group: 'NHAP_HOC',
    groupLabel: '3. Hồ sơ Nhập học Đại học chính thức (sau khi trúng tuyển)',
    title: 'Sơ yếu lý lịch học sinh – sinh viên (có dán ảnh, đóng dấu giáp lai xã/phường)',
    requirementType: 'Bản chính',
    whoNeedsIt: '100% tân sinh viên',
    note: 'Kiểm tra xem trường trúng tuyển có dùng mẫu Sơ yếu lý lịch riêng hay mẫu chung.'
  },
  {
    id: 'dos-13',
    group: 'NHAP_HOC',
    groupLabel: '3. Hồ sơ Nhập học Đại học chính thức (sau khi trúng tuyển)',
    title: 'Giấy khám sức khỏe (bệnh viện/TTYT cấp huyện trở lên) & 5–10 ảnh thẻ 3x4, 4x6',
    requirementType: 'Bản chính',
    whoNeedsIt: '100% tân sinh viên',
    note: 'Ghi rõ họ tên, ngày sinh phía sau ảnh thẻ; giấy khám sức khỏe còn hạn 6 tháng.'
  },
  {
    id: 'dos-14',
    group: 'NHAP_HOC',
    groupLabel: '3. Hồ sơ Nhập học Đại học chính thức (sau khi trúng tuyển)',
    title: 'Giấy chứng nhận đăng ký Nghĩa vụ quân sự & Giấy giới thiệu di chuyển NVQS',
    requirementType: 'Bản chính',
    whoNeedsIt: 'Nam sinh viên trúng tuyển đại học chính quy',
    note: 'Xin tại Ban Chỉ huy Quân sự xã/phường nơi cư trú để làm thủ tục tạm hoãn NVQS.'
  },
  {
    id: 'dos-15',
    group: 'NHAP_HOC',
    groupLabel: '3. Hồ sơ Nhập học Đại học chính thức (sau khi trúng tuyển)',
    title: 'Sổ Đoàn viên / Giấy chuyển sinh hoạt Đoàn hoặc Đảng',
    requirementType: 'Tùy trường / Nếu có',
    whoNeedsIt: 'Đoàn viên / Đảng viên đang sinh hoạt tại trường THPT',
    note: 'Nộp về Đoàn Thanh niên / Đảng ủy trường đại học sau khi nhập học.'
  }
];
