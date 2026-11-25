/**
 * NEXORA STRUCTURED ADMISSIONS & 360° FUTURE PANORAMA CATALOG (2026-2027)
 *
 * Tổ chức lại dữ liệu chuẩn hóa phục vụ Động cơ Phân loại AI DeepSeek & Báo cáo Bức tranh Toàn cảnh:
 * 1. Từ điển 16 nhóm tính cách MBTI & Ma trận giao thoa MBTI × Holland (RIASEC) -> Vai trò nghề nghiệp cụ thể.
 * 2. Mô hình Bảng điểm học bạ 6 học kỳ (Lớp 10, 11, 12) + 2 môn tự chọn Tốt nghiệp THPT (Chương trình GDPT 2018).
 * 3. Kho dữ liệu Chương trình Đào tạo – Trường – Điểm chuẩn (Thang 30 & Thang 100 ĐGNL) – Học phí thực tế theo từng khu vực (TP.HCM, Cần Thơ, Hà Nội, Đà Nẵng, Huế).
 * 4. Bộ khung Hướng dẫn Chuyên gia (System Instruction) gửi kèm Bảng Hồ sơ Học sinh cho DeepSeek API để phân loại Ngành – Tổ hợp – Trường (4 tầng: An toàn, Vừa sức, Thử sức, Cảnh báo tránh) & Lộ trình Tương lai.
 */

export type SemesterKey = 'hk1_10' | 'hk2_10' | 'hk1_11' | 'hk2_11' | 'hk1_12' | 'hk2_12';

export const SEMESTER_LABELS: Array<{ key: SemesterKey; shortLabel: string; fullLabel: string }> = [
  { key: 'hk1_10', shortLabel: 'HK1-L10', fullLabel: 'Học kì 1 Lớp 10' },
  { key: 'hk2_10', shortLabel: 'HK2-L10', fullLabel: 'Học kì 2 Lớp 10' },
  { key: 'hk1_11', shortLabel: 'HK1-L11', fullLabel: 'Học kì 1 Lớp 11' },
  { key: 'hk2_11', shortLabel: 'HK2-L11', fullLabel: 'Học kì 2 Lớp 11' },
  { key: 'hk1_12', shortLabel: 'HK1-L12', fullLabel: 'Học kì 1 Lớp 12' },
  { key: 'hk2_12', shortLabel: 'HK2-L12', fullLabel: 'Học kì 2 Lớp 12' }
];

export interface SubjectSemesterRecord {
  notStudied?: boolean;
  hk1_10: number | '';
  hk2_10: number | '';
  hk1_11: number | '';
  hk2_11: number | '';
  hk1_12: number | '';
  hk2_12: number | '';
}

export type SemesterGradebook = Record<string, SubjectSemesterRecord>;

export const CULTURAL_SUBJECTS_META: Array<{
  key: string;
  label: string;
  isMandatoryGraduation?: boolean;
}> = [
  { key: 'math', label: 'Toán', isMandatoryGraduation: true },
  { key: 'literature', label: 'Ngữ văn', isMandatoryGraduation: true },
  { key: 'english', label: 'Tiếng Anh' },
  { key: 'physics', label: 'Vật lý' },
  { key: 'chemistry', label: 'Hóa học' },
  { key: 'biology', label: 'Sinh học' },
  { key: 'history', label: 'Lịch sử' },
  { key: 'geography', label: 'Địa lý' },
  { key: 'informatics', label: 'Tin học' },
  { key: 'economicLegal', label: 'GDKT & PL' }
];

export interface MBTIProfileMeta {
  code: string;
  title: string;
  archetype: string;
  summary: string;
  coreTraits: string[];
  workplaceStrengths: string[];
  blindspots: string;
  generalFitCareers: string[];
  techHybridRoles: string[];
  businessHybridRoles: string[];
  communicationAdvice: string;
}

export const MBTI_PROFILES_CATALOG: Record<string, MBTIProfileMeta> = {
  ESFJ: {
    code: 'ESFJ',
    title: 'Người Quan Tâm & Kết Nối Tập Thể (The Consul)',
    archetype: 'Hướng ngoại · Thực tế · Cảm xúc · Nguyên tắc',
    summary:
      'ESFJ là người hướng ngoại, ấm áp, chu đáo, có trách nhiệm và thích môi trường ổn định, rõ vai trò. Người ESFJ coi trọng sự hòa hợp trong tập thể, làm việc nhóm tốt, có tổ chức và thường là "chất keo" gắn kết mọi người.',
    coreTraits: [
      'Ấm áp, có trách nhiệm cao, luôn quan tâm hỗ trợ đồng đội',
      'Làm việc có tổ chức, tôn trọng quy trình và cam kết tiến độ',
      'Giỏi phối hợp nhóm, điều phối nguồn lực và lắng nghe nhu cầu người dùng'
    ],
    workplaceStrengths: ['Kết nối con người với kỹ thuật', 'Quản lý tiến độ & phối hợp đội nhóm', 'Thấu hiểu khách hàng/người dùng cuối'],
    blindspots: 'Đôi khi ngại xung đột, dễ tự tạo áp lực khi bị phê bình hoặc khi phải làm việc cô lập một mình quá lâu.',
    generalFitCareers: ['Giáo dục & Đào tạo', 'Y tế & Chăm sóc sức khỏe', 'Quản trị Nhân sự', 'Quản lý Dự án', 'Tổ chức Sự kiện & Chăm sóc khách hàng'],
    techHybridRoles: [
      'Business Analyst (BA - Phân tích nghiệp vụ phần mềm)',
      'Quản lý dự án CNTT (IT Project Manager / Scrum Master)',
      'Kỹ sư Giải pháp & Tư vấn Kỹ thuật (Solution Engineer / Pre-sales)',
      'Kỹ sư Đảm bảo Chất lượng & Kiểm thử (QA / QC Lead)'
    ],
    businessHybridRoles: ['Customer Success Manager', 'Project Coordinator', 'HR Tech Specialist', 'Operations Manager'],
    communicationAdvice:
      'Người có nền tảng ESFJ vốn có sự chân thành và tinh thần trách nhiệm rất cao. Nếu hiện tại em còn ngại giao tiếp, đó chỉ là thiếu môi trường cọ xát chứ không phải rào cản bẩm sinh — em sẽ tiến bộ rất nhanh thông qua đồ án nhóm, câu lạc bộ học thuật và thuyết trình chuyên đề.'
  },
  ENFJ: {
    code: 'ENFJ',
    title: 'Người Truyền Cảm Hứng & Dẫn Dắt (The Protagonist)',
    archetype: 'Hướng ngoại · Trực giác · Cảm xúc · Nguyên tắc',
    summary: 'ENFJ có tầm nhìn xa, khả năng thấu cảm mạnh mẽ và năng lượng dẫn dắt đội nhóm hướng tới mục tiêu chung.',
    coreTraits: ['Truyền cảm hứng và dẫn dắt tự nhiên', 'Nhạy bén với tiềm năng của người khác', 'Tư duy chiến lược gắn với giá trị con người'],
    workplaceStrengths: ['Lãnh đạo đội nhóm', 'Đào tạo & phát triển sản phẩm hướng người dùng', 'Đàm phán đối tác'],
    blindspots: 'Dễ ôm đồm quá nhiều trách nhiệm của tập thể và nhạy cảm với sự bất hòa.',
    generalFitCareers: ['Quản trị & Lãnh đạo', 'Truyền thông & PR', 'Giáo dục', 'Tư vấn Chiến lược'],
    techHybridRoles: ['Product Manager (PM)', 'Engineering Manager', 'AI Ethics & Product Strategist', 'Business Analyst'],
    businessHybridRoles: ['Brand Manager', 'Corporate Communications Lead', 'Management Consultant'],
    communicationAdvice: 'Hãy kết hợp khả năng truyền đạt tự nhiên với số liệu logic để thuyết phục các bên liên quan hiệu quả nhất.'
  },
  ESTJ: {
    code: 'ESTJ',
    title: 'Nhà Quản Lý Thực Thi (The Executive)',
    archetype: 'Hướng ngoại · Thực tế · Lý trí · Nguyên tắc',
    summary: 'ESTJ quyết đoán, thực tế, yêu thích trật tự, quy chuẩn rõ ràng và luôn hướng tới hiệu suất thực thi cao nhất.',
    coreTraits: ['Tổ chức hệ thống chặt chẽ', 'Quyết đoán, rõ ràng, trọng kết quả', 'Kỷ luật và đáng tin cậy'],
    workplaceStrengths: ['Quản trị vận hành', 'Kiểm soát chất lượng & rủi ro', 'Điều hành dự án quy mô lớn'],
    blindspots: 'Đôi khi hơi cứng nhắc với quy trình cũ và thiếu kiên nhẫn với những ý tưởng trừu tượng.',
    generalFitCareers: ['Quản trị Kinh doanh', 'Tài chính - Ngân hàng', 'Logistics & Chuỗi cung ứng', 'Kỹ thuật Hệ thống'],
    techHybridRoles: ['Technical Project Manager', 'DevOps / SRE Lead', 'System Architect', 'IT Operations Director'],
    businessHybridRoles: ['Supply Chain Manager', 'Financial Controller', 'Operations Director'],
    communicationAdvice: 'Rèn luyện kỹ năng lắng nghe chủ động để kết hợp sự quyết đoán với sự linh hoạt trong làm việc nhóm.'
  },
  ENTJ: {
    code: 'ENTJ',
    title: 'Nhà Chỉ Huy Chiến Lược (The Commander)',
    archetype: 'Hướng ngoại · Trực giác · Lý trí · Nguyên tắc',
    summary: 'ENTJ có tư duy hệ thống sắc bén, tầm nhìn dài hạn và khát vọng giải quyết các bài toán quy mô lớn.',
    coreTraits: ['Tư duy chiến lược và tối ưu hóa hệ thống', 'Quyết đoán, tự tin trước thử thách khó', 'Khả năng tổ chức nguồn lực xuất sắc'],
    workplaceStrengths: ['Kiến trúc hệ thống lớn', 'Chiến lược sản phẩm công nghệ', 'Khởi nghiệp & Quản trị'],
    blindspots: 'Có thể đặt tiêu chuẩn quá cao và vô tình gây áp lực cho đồng đội.',
    generalFitCareers: ['Giám đốc Công nghệ (CTO)', 'Quản trị Chiến lược', 'Đầu tư & Tài chính', 'Kỹ sư Hệ thống AI'],
    techHybridRoles: ['AI/System Architect', 'Technical Product Director', 'Data Science Lead', 'Tech Founder'],
    businessHybridRoles: ['Strategy Consultant', 'Investment Analyst', 'Product Director'],
    communicationAdvice: 'Lắng nghe phản hồi từ các thành viên thực thi sẽ giúp chiến lược của bạn bền vững và gắn kết hơn.'
  },
  INTJ: {
    code: 'INTJ',
    title: 'Kiến Trúc Sư Tư Duy (The Architect)',
    archetype: 'Hướng nội · Trực giác · Lý trí · Nguyên tắc',
    summary: 'INTJ độc lập, sâu sắc, yêu thích phân tích bản chất nguyên lý và thiết kế các hệ thống phức tạp tối ưu.',
    coreTraits: ['Tư duy logic trừu tượng và chiều sâu học thuật', 'Làm việc độc lập với độ tập trung cực cao', 'Luôn tìm cách cải tiến và tự động hóa'],
    workplaceStrengths: ['Nghiên cứu thuật toán & AI', 'Thiết kế kiến trúc phần mềm/vi mạch', 'Phân tích dữ liệu chuyên sâu'],
    blindspots: 'Không thích các hoạt động xã giao bề nổi, dễ khép mình khi làm việc nhóm đông người.',
    generalFitCareers: ['Khoa học Máy tính & AI', 'Khoa học Dữ liệu', 'Thiết kế Vi mạch', 'Nghiên cứu Khoa học'],
    techHybridRoles: ['AI Research Engineer', 'Backend / Distributed Systems Architect', 'Data Scientist', 'Security Architect'],
    businessHybridRoles: ['Quantitative Analyst (Quant)', 'Business Intelligence Architect', 'Strategic Planner'],
    communicationAdvice: 'Tập thói quen viết tài liệu kỹ thuật rõ ràng và chia sẻ ý tưởng theo cấu trúc ngắn gọn trong các buổi họp nhóm.'
  },
  INTP: {
    code: 'INTP',
    title: 'Nhà Tư Duy Logic (The Logician)',
    archetype: 'Hướng nội · Trực giác · Lý trí · Linh hoạt',
    summary: 'INTP đam mê khám phá lý thuyết, thuật toán, giải mã các bài toán hóc búa bằng tư duy phân tích độc창.',
    coreTraits: ['Tò mò tri thức và khả năng tự học vượt trội', 'Phân tích logic khách quan', 'Sáng tạo giải pháp kỹ thuật đột phá'],
    workplaceStrengths: ['Nghiên cứu R&D', 'Lập trình thuật toán & AI/ML', 'An toàn thông tin'],
    blindspots: 'Dễ mải mê nghiên cứu ý tưởng mới mà xao nhãng việc hoàn thiện chi tiết hành chính.',
    generalFitCareers: ['Khoa học Máy tính', 'Trí tuệ Nhân tạo', 'Kỹ thuật Phần mềm', 'Toán Ứng dụng'],
    techHybridRoles: ['Machine Learning Engineer', 'Core Algorithm Developer', 'Cybersecurity Researcher', 'R&D Engineer'],
    businessHybridRoles: ['Data Analyst', 'Fintech Quant Researcher', 'Market Systems Analyst'],
    communicationAdvice: 'Luyện kỹ năng trình bày giải pháp kỹ thuật bằng ngôn ngữ đơn giản thông qua các buổi seminar và đồ án nhóm.'
  },
  ISTJ: {
    code: 'ISTJ',
    title: 'Chuyên Gia Chuẩn Mực & Tin Cậy (The Logistician)',
    archetype: 'Hướng nội · Thực tế · Lý trí · Nguyên tắc',
    summary: 'ISTJ cẩn trọng, chính xác, làm việc có quy trình rõ ràng và cực kỳ đáng tin cậy trong các hệ thống đòi hỏi độ chuẩn xác cao.',
    coreTraits: ['Tỉ mỉ, chính xác đến từng chi tiết', 'Kiên trì, có kỷ luật tự giác cao', 'Tôn trọng dữ liệu thực chứng'],
    workplaceStrengths: ['Phát triển hệ thống lõi ổn định', 'Kiểm thử & Bảo mật hệ thống', 'Quản trị cơ sở dữ liệu'],
    blindspots: 'Cần thời gian để thích nghi khi yêu cầu thay đổi đột ngột.',
    generalFitCareers: ['Kỹ thuật Phần mềm', 'An toàn Thông tin', 'Kiểm toán & Tài chính', 'Kỹ thuật Điện - Vi mạch'],
    techHybridRoles: ['Database / Cloud Engineer', 'Cybersecurity Specialist', 'Embedded / IC Verification Engineer', 'QA Automation Engineer'],
    businessHybridRoles: ['Auditor', 'Risk Compliance Specialist', 'Supply Chain Analyst'],
    communicationAdvice: 'Giao tiếp qua báo cáo số liệu, checklist và quy trình rõ ràng chính là thế mạnh lớn nhất của bạn.'
  },
  ISFJ: {
    code: 'ISFJ',
    title: 'Người Bảo Vệ Tận Tâm (The Defender)',
    archetype: 'Hướng nội · Thực tế · Cảm xúc · Nguyên tắc',
    summary: 'ISFJ chu đáo, kiên nhẫn, tỉ mỉ và luôn âm thầm đảm bảo mọi khâu trong dự án vận hành trơn tru, hỗ trợ tốt nhất cho người dùng.',
    coreTraits: ['Chu đáo, cẩn thận và đáng tin cậy', 'Lắng nghe sâu và thấu hiểu người khác', 'Làm việc bền bỉ, có trách nhiệm'],
    workplaceStrengths: ['Đảm bảo chất lượng sản phẩm (QA)', 'Phân tích trải nghiệm & hỗ trợ người dùng', 'Quản lý tài liệu & quy trình'],
    blindspots: 'Hay ngại từ chối và ít khi chủ động thể hiện công sức của bản thân trước đám đông.',
    generalFitCareers: ['Y Dược & Chăm sóc sức khỏe', 'Giáo dục', 'Hệ thống Thông tin', 'Đảm bảo Chất lượng Phần mềm'],
    techHybridRoles: ['Business Analyst (BA)', 'UX Researcher / UI Designer', 'QA / Test Engineer', 'Customer Solutions Specialist'],
    businessHybridRoles: ['HR Specialist', 'Healthcare Administrator', 'Operations Coordinator'],
    communicationAdvice: 'Tham gia các nhóm đồ án nhỏ 3–5 người sẽ giúp bạn tự tin phát biểu và phát huy sự sâu sắc của mình.'
  },
  ENTP: {
    code: 'ENTP',
    title: 'Nhà Cách Tân Sáng Tạo (The Debater)',
    archetype: 'Hướng ngoại · Trực giác · Lý trí · Linh hoạt',
    summary: 'ENTP nhạy bén, giàu ý tưởng đột phá, thích thử thách các giới hạn cũ và kết nối đa lĩnh vực.',
    coreTraits: ['Tư duy phản biện và sáng tạo nhanh', 'Thích nghi linh hoạt với công nghệ mới', 'Khả năng thuyết trình, tranh biện tốt'],
    workplaceStrengths: ['Khởi nghiệp công nghệ', 'Thiết kế giải pháp mới', 'Tư vấn chuyển đổi số'],
    blindspots: 'Dễ chán các công việc lặp đi lặp lại hoặc bảo trì hệ thống cũ.',
    generalFitCareers: ['Khởi nghiệp Công nghệ', 'Trí tuệ Nhân tạo Ứng dụng', 'Marketing Số', 'Kinh doanh Quốc tế'],
    techHybridRoles: ['AI Solutions Architect', 'Product Owner / Growth PM', 'Full-stack Prototyping Engineer', 'Tech Evangelist'],
    businessHybridRoles: ['Growth Hacker', 'Venture Capital Analyst', 'Digital Transformation Consultant'],
    communicationAdvice: 'Kết hợp khả năng nói lưu loát với kỷ luật theo đuổi dự án đến đích cuối cùng.'
  },
  ENFP: {
    code: 'ENFP',
    title: 'Người Truyền Lửa Sáng Tạo (The Campaigner)',
    archetype: 'Hướng ngoại · Trực giác · Cảm xúc · Linh hoạt',
    summary: 'ENFP nhiệt huyết, giàu trí tưởng tượng, kết nối con người xuất sắc và luôn mang lại năng lượng tích cực cho đội nhóm.',
    coreTraits: ['Sáng tạo và giàu cảm xúc', 'Kết nối giao tiếp tự nhiên', 'Nhạy bén với xu hướng xã hội'],
    workplaceStrengths: ['Thiết kế trải nghiệm người dùng', 'Sáng tạo sản phẩm số', 'Truyền thông công nghệ'],
    blindspots: 'Dễ phân tán sự tập trung khi có quá nhiều ý tưởng cùng lúc.',
    generalFitCareers: ['Truyền thông Đa phương tiện', 'Thiết kế UI/UX', 'Marketing', 'Quản lý Sản phẩm'],
    techHybridRoles: ['UI/UX Product Designer', 'Creative Technologist', 'Product Marketing Manager', 'Agile Coach / Scrum Master'],
    businessHybridRoles: ['Creative Director', 'Community & Brand Manager', 'Digital Marketer'],
    communicationAdvice: 'Sử dụng công cụ quản lý tiến độ để biến sự nhiệt huyết thành kết quả cụ thể.'
  },
  INFJ: {
    code: 'INFJ',
    title: 'Người Cố Vấn Sâu Sắc (The Advocate)',
    archetype: 'Hướng nội · Trực giác · Cảm xúc · Nguyên tắc',
    summary: 'INFJ có chiều sâu nội tâm, tầm nhìn nhân văn và mong muốn dùng tri thức/công nghệ để tạo ra giá trị ý nghĩa cho xã hội.',
    coreTraits: ['Tư duy sâu sắc và thấu cảm cao', 'Làm việc có mục đích và lý tưởng rõ ràng', 'Kết hợp trực giác với sự chuẩn bị kỹ lưỡng'],
    workplaceStrengths: ['Nghiên cứu hành vi người dùng', 'Thiết kế sản phẩm giáo dục/y tế số', 'Phân tích dữ liệu xã hội'],
    blindspots: 'Cầu toàn và dễ kiệt sức nếu môi trường làm việc quá cạnh tranh gay gắt.',
    generalFitCareers: ['Tâm lý học', 'Công nghệ Giáo dục (EdTech)', 'Khoa học Dữ liệu Nhân văn', 'Thiết kế Sản phẩm'],
    techHybridRoles: ['UX Researcher', 'Human-Centered AI Designer', 'Business Analyst', 'Data Storyteller'],
    businessHybridRoles: ['CSR & Sustainability Specialist', 'Organizational Development', 'Content Strategist'],
    communicationAdvice: 'Bạn giao tiếp cực tốt trong các cuộc trao đổi 1-1 hoặc nhóm nhỏ chuyên sâu; hãy phát huy thế mạnh đó.'
  },
  INFP: {
    code: 'INFP',
    title: 'Người Kiến Tạo Giá Trị (The Mediator)',
    archetype: 'Hướng nội · Trực giác · Cảm xúc · Linh hoạt',
    summary: 'INFP giàu trí tưởng tượng, tinh tế, yêu thích sự sáng tạo độc lập và những công việc mang đậm dấu ấn cá nhân.',
    coreTraits: ['Sáng tạo nội dung và thẩm mỹ tinh tế', 'Thấu cảm với trải nghiệm con người', 'Trung thành với giá trị cốt lõi'],
    workplaceStrengths: ['Thiết kế giao diện & đồ họa', 'Phát triển game & nội dung số', 'Nghiên cứu trải nghiệm'],
    blindspots: 'Ngại môi trường hành chính cứng nhắc hoặc áp lực doanh số thuần túy.',
    generalFitCareers: ['Thiết kế Đồ họa & Mỹ thuật số', 'Phát triển Game', 'Truyền thông', 'Tâm lý & Giáo dục'],
    techHybridRoles: ['Game Developer / Technical Artist', 'Frontend & UI/UX Engineer', 'Creative AI Specialist', 'Technical Writer'],
    businessHybridRoles: ['Content Creator', 'Brand Storyteller', 'User Community Specialist'],
    communicationAdvice: 'Thể hiện ý tưởng qua sản phẩm demo trực quan hoặc bài viết sẽ giúp bạn tự tin hơn khi thuyết trình.'
  },
  ISTP: {
    code: 'ISTP',
    title: 'Kỹ Sư Thực Chiến (The Virtuoso)',
    archetype: 'Hướng nội · Thực tế · Lý trí · Linh hoạt',
    summary: 'ISTP thực tế, bình tĩnh, cực giỏi tìm hiểu cơ chế vận hành của máy móc, phần cứng, mã nguồn và xử lý sự cố tức thời.',
    coreTraits: ['Tư duy kỹ thuật thực hành sắc bén', 'Giải quyết sự cố nhanh gọn, thực tế', 'Thích làm việc với công cụ, phần cứng, code'],
    workplaceStrengths: ['Kỹ thuật phần cứng, IoT & Vi mạch', 'An ninh mạng & Pentest', 'Tối ưu hóa hiệu năng hệ thống'],
    blindspots: 'Ít nói và không thích các cuộc họp dài dòng nhiều thủ tục.',
    generalFitCareers: ['Kỹ thuật Máy tính & Vi mạch', 'An toàn Thông tin', 'Tự động hóa & Robot', 'Kỹ thuật Phần mềm'],
    techHybridRoles: ['Embedded & IoT Engineer', 'Cybersecurity / Penetration Tester', 'DevOps & Infrastructure Engineer', 'IC Design Engineer'],
    businessHybridRoles: ['Technical Support Lead', 'Logistics Operations Engineer', ' Quantitative Trader'],
    communicationAdvice: 'Rèn kỹ năng báo cáo ngắn gọn tiến độ dự án để đồng đội dễ dàng phối hợp cùng bạn.'
  },
  ISFP: {
    code: 'ISFP',
    title: 'Nghệ Sĩ Thực Hành (The Adventurer)',
    archetype: 'Hướng nội · Thực tế · Cảm xúc · Linh hoạt',
    summary: 'ISFP có gu thẩm mỹ thực tế, khéo léo, thích tạo ra những sản phẩm trực quan sinh động và trải nghiệm tinh tế.',
    coreTraits: ['Thẩm mỹ thị giác và thực hành tốt', 'Linh hoạt, cởi mở với trải nghiệm mới', 'Khiêm tốn, hòa đồng'],
    workplaceStrengths: ['Thiết kế giao diện Web/Mobile', 'Đồ họa 3D & Đa phương tiện', 'Thiết kế sản phẩm công nghiệp'],
    blindspots: 'Không thích bị bó buộc trong các lý thuyết khô khan thiếu tính ứng dụng.',
    generalFitCareers: ['Thiết kế Đồ họa', 'Kiến trúc', 'Công nghệ Đa phương tiện', 'Frontend Development'],
    techHybridRoles: ['Frontend / Creative Developer', 'UI/UX & Motion Designer', '3D / AR-VR Developer', 'Product Tester'],
    businessHybridRoles: ['Visual Merchandiser', 'Digital Media Producer', 'Event Experience Designer'],
    communicationAdvice: 'Dùng portfolio sản phẩm thực tế làm cầu nối giao tiếp với giảng viên và nhà tuyển dụng.'
  },
  ESTP: {
    code: 'ESTP',
    title: 'Người Tiên Phong Hành Động (The Entrepreneur)',
    archetype: 'Hướng ngoại · Thực tế · Lý trí · Linh hoạt',
    summary: 'ESTP năng động, quyết đoán, nhạy bén với cơ hội thực tế và cực giỏi ứng biến trong môi trường tốc độ cao.',
    coreTraits: ['Hành động nhanh, thực tế', 'Giao tiếp trực diện, thuyết phục', 'Bình tĩnh xử lý khủng hoảng'],
    workplaceStrengths: ['Phát triển kinh doanh công nghệ', 'Triển khai giải pháp hiện trường', 'Quản lý vận hành nhanh'],
    blindspots: 'Đôi khi thiếu kiên nhẫn với các giai đoạn nghiên cứu lý thuyết kéo dài.',
    generalFitCareers: ['Thương mại Điện tử', 'Fintech', 'Kỹ sư Giải pháp (Sales Engineer)', 'Logistics'],
    techHybridRoles: ['Sales / Solution Engineer', 'Product Launch Manager', 'Technical Account Manager', 'Field Application Engineer'],
    businessHybridRoles: ['Business Development Manager', 'E-commerce Operations Lead', 'Startup Founder'],
    communicationAdvice: 'Kết hợp sự nhạy bén thực chiến với việc phân tích dữ liệu sâu sẽ tạo nên lợi thế cạnh tranh vượt trội.'
  },
  ESFP: {
    code: 'ESFP',
    title: 'Người Kết Nối Năng Động (The Entertainer)',
    archetype: 'Hướng ngoại · Thực tế · Cảm xúc · Linh hoạt',
    summary: 'ESFP cởi mở, thân thiện, thực tế và luôn tạo bầu không khí hào hứng, gắn kết mọi người trong tập thể.',
    coreTraits: ['Giao tiếp tự nhiên, giàu năng lượng', 'Thực tế và nhạy bén với cảm xúc người đối diện', 'Hợp tác nhóm tích cực'],
    workplaceStrengths: ['Trải nghiệm khách hàng', 'Tổ chức sự kiện & truyền thông sản phẩm', 'Điều phối đội nhóm'],
    blindspots: 'Dễ giảm hứng thú nếu phải ngồi làm việc độc lập với dữ liệu khô khan nhiều giờ liền.',
    generalFitCareers: ['Truyền thông & Sự kiện', 'Marketing', 'Thương mại Điện tử', 'Tư vấn Giải pháp'],
    techHybridRoles: ['IT Business Analyst', 'Customer Success & Onboarding Lead', 'Scrum Master', 'Digital Product Coordinator'],
    businessHybridRoles: ['PR & Event Manager', 'Account Executive', 'Hospitality & Service Manager'],
    communicationAdvice: 'Phát huy sự nhiệt tình của bạn trong các buổi thuyết trình nhóm, đồng thời rèn thêm tính kỷ luật với số liệu.'
  }
};

export interface GradebookAnalysisSummary {
  subjectRows: Array<{
    key: string;
    label: string;
    notStudied: boolean;
    isElective: boolean;
    semesters: Record<SemesterKey, number | null>;
    avg6Semesters: number | null;
    avgGrade12: number | null;
    trendLabel: string;
  }>;
  electiveSubjects: [string, string];
  primaryComboCode: string;
  primaryComboName: string;
  grade12ComboScore: number;
  avg6SemComboScore: number;
  estimatedExamRange: [number, number];
  estimatedExamMidpoint: number;
  strongestSubjects: string[];
  seniorGrowthNote: string;
  weakestMandatoryNote: string;
}

const ELECTIVE_COMBO_MAPPING: Array<{
  code: string;
  name: string;
  subjects: [string, string, string];
}> = [
  { code: 'A01', name: 'Toán – Vật lý – Tiếng Anh', subjects: ['math', 'physics', 'english'] },
  { code: 'A00', name: 'Toán – Vật lý – Hóa học', subjects: ['math', 'physics', 'chemistry'] },
  { code: 'D01', name: 'Toán – Ngữ văn – Tiếng Anh', subjects: ['math', 'literature', 'english'] },
  { code: 'D07', name: 'Toán – Hóa học – Tiếng Anh', subjects: ['math', 'chemistry', 'english'] },
  { code: 'X06', name: 'Toán – Vật lý – Tin học', subjects: ['math', 'physics', 'informatics'] },
  { code: 'X26', name: 'Toán – Tin học – Tiếng Anh', subjects: ['math', 'informatics', 'english'] },
  { code: 'B00', name: 'Toán – Hóa học – Sinh học', subjects: ['math', 'chemistry', 'biology'] },
  { code: 'B08', name: 'Toán – Sinh học – Tiếng Anh', subjects: ['math', 'biology', 'english'] },
  { code: 'C01', name: 'Ngữ văn – Toán – Vật lý', subjects: ['literature', 'math', 'physics'] },
  { code: 'C02', name: 'Ngữ văn – Toán – Hóa học', subjects: ['literature', 'math', 'chemistry'] },
  { code: 'C03', name: 'Ngữ văn – Toán – Lịch sử', subjects: ['literature', 'math', 'history'] },
  { code: 'C04', name: 'Ngữ văn – Toán – Địa lý', subjects: ['literature', 'math', 'geography'] },
  { code: 'D09', name: 'Toán – Lịch sử – Tiếng Anh', subjects: ['math', 'history', 'english'] },
  { code: 'D10', name: 'Toán – Địa lý – Tiếng Anh', subjects: ['math', 'geography', 'english'] },
  { code: 'D14', name: 'Ngữ văn – Lịch sử – Tiếng Anh', subjects: ['literature', 'history', 'english'] },
  { code: 'D15', name: 'Ngữ văn – Địa lý – Tiếng Anh', subjects: ['literature', 'geography', 'english'] },
  { code: 'D66', name: 'Ngữ văn – GDKT&PL – Tiếng Anh', subjects: ['literature', 'economicLegal', 'english'] },
  { code: 'D84', name: 'Toán – GDKT&PL – Tiếng Anh', subjects: ['math', 'economicLegal', 'english'] },
  { code: 'C00', name: 'Ngữ văn – Lịch sử – Địa lý', subjects: ['literature', 'history', 'geography'] }
];

export function createEmptySemesterGradebook(): SemesterGradebook {
  const book: SemesterGradebook = {};
  for (const subj of CULTURAL_SUBJECTS_META) {
    book[subj.key] = {
      notStudied: false,
      hk1_10: '',
      hk2_10: '',
      hk1_11: '',
      hk2_11: '',
      hk1_12: '',
      hk2_12: ''
    };
  }
  return book;
}

/**
 * Hồ sơ mẫu thực tế từ buổi thuyết trình: Học sinh Diệp Trọng Khang
 * (ESFJ | Holland R:86 I:82 A:19 S:31 E:50 C:25 | KHMT | Tư duy logic | Giao tiếp | 400 triệu/năm | Cần Thơ hoặc TP.HCM)
 */
export const SAMPLE_DIEP_TRONG_KHANG_PROFILE = {
  studentName: 'Diệp Trọng Khang',
  mbtiType: 'ESFJ',
  riasecScores: { R: 86, I: 82, A: 19, S: 31, E: 50, C: 25 },
  careerInterests: 'Khoa học máy tính',
  careerStrengths: 'Tư duy logic',
  careerWeaknesses: 'Khả năng giao tiếp',
  electiveSubjects: ['english', 'physics'] as [string, string],
  maxTuition: 400,
  selectedLocations: ['NAM', 'DBSCL'] as Array<'BAC' | 'TRUNG' | 'NAM' | 'DBSCL'>,
  gradebook: {
    math: { notStudied: false, hk1_10: 8.5, hk2_10: 8.7, hk1_11: 9.0, hk2_11: 8.5, hk1_12: 9.5, hk2_12: 9.5 },
    literature: { notStudied: false, hk1_10: 8.0, hk2_10: 8.1, hk1_11: 7.5, hk2_11: 8.5, hk1_12: 7.5, hk2_12: 8.5 },
    english: { notStudied: false, hk1_10: 9.5, hk2_10: 8.7, hk1_11: 9.0, hk2_11: 8.5, hk1_12: 9.2, hk2_12: 9.5 },
    physics: { notStudied: false, hk1_10: 7.5, hk2_10: 8.7, hk1_11: 7.0, hk2_11: 8.5, hk1_12: 9.0, hk2_12: 9.5 },
    chemistry: { notStudied: false, hk1_10: 8.5, hk2_10: 8.7, hk1_11: 7.0, hk2_11: 8.5, hk1_12: 9.5, hk2_12: 9.5 },
    biology: { notStudied: false, hk1_10: 7.5, hk2_10: 7.7, hk1_11: 8.0, hk2_11: 8.5, hk1_12: 7.5, hk2_12: 7.5 },
    history: { notStudied: false, hk1_10: 6.5, hk2_10: 7.7, hk1_11: 9.0, hk2_11: 8.5, hk1_12: 8.5, hk2_12: 8.5 },
    geography: { notStudied: true, hk1_10: '', hk2_10: '', hk1_11: '', hk2_11: '', hk1_12: '', hk2_12: '' },
    informatics: { notStudied: false, hk1_10: 9.5, hk2_10: 9.7, hk1_11: 9.0, hk2_11: 9.5, hk1_12: 9.2, hk2_12: 9.5 },
    economicLegal: { notStudied: true, hk1_10: '', hk2_10: '', hk1_11: '', hk2_11: '', hk1_12: '', hk2_12: '' }
  } as SemesterGradebook
};

export function analyzeSemesterGradebook(
  gradebook: SemesterGradebook,
  singleScoresFallback: Record<string, number | ''>,
  electiveSubjects: [string, string]
): GradebookAnalysisSummary {
  const rows: GradebookAnalysisSummary['subjectRows'] = [];
  const grade12Map: Record<string, number> = {};
  const avg6Map: Record<string, number> = {};

  for (const meta of CULTURAL_SUBJECTS_META) {
    const rec = gradebook[meta.key];
    const notStudied = Boolean(rec?.notStudied);
    const semesters: Record<SemesterKey, number | null> = {
      hk1_10: null,
      hk2_10: null,
      hk1_11: null,
      hk2_11: null,
      hk1_12: null,
      hk2_12: null
    };

    const validAll: number[] = [];
    const valid10_11: number[] = [];
    const valid12: number[] = [];

    if (!notStudied && rec) {
      for (const sem of SEMESTER_LABELS) {
        const v = rec[sem.key];
        if (typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 10) {
          semesters[sem.key] = Number(v.toFixed(2));
          validAll.push(v);
          if (sem.key === 'hk1_12' || sem.key === 'hk2_12') {
            valid12.push(v);
          } else {
            valid10_11.push(v);
          }
        }
      }
    }

    // Fallback to single score input if 6-semester cells were not filled
    const fallbackSingle = singleScoresFallback[meta.key];
    if (!notStudied && validAll.length === 0 && typeof fallbackSingle === 'number' && Number.isFinite(fallbackSingle) && fallbackSingle > 0) {
      validAll.push(fallbackSingle);
      valid12.push(fallbackSingle);
      semesters.hk1_12 = fallbackSingle;
      semesters.hk2_12 = fallbackSingle;
    }

    const avg6 = validAll.length > 0 ? Number((validAll.reduce((a, b) => a + b, 0) / validAll.length).toFixed(2)) : null;
    const avg12 = valid12.length > 0 ? Number((valid12.reduce((a, b) => a + b, 0) / valid12.length).toFixed(2)) : avg6;
    const avg10_11 = valid10_11.length > 0 ? valid10_11.reduce((a, b) => a + b, 0) / valid10_11.length : null;

    if (avg12 !== null) grade12Map[meta.key] = avg12;
    if (avg6 !== null) avg6Map[meta.key] = avg6;

    let trendLabel = 'Ổn định';
    if (notStudied) {
      trendLabel = 'Không học';
    } else if (avg12 !== null && avg10_11 !== null) {
      const diff = avg12 - avg10_11;
      if (diff >= 0.45) trendLabel = 'Tăng mạnh ở lớp 12 (+' + diff.toFixed(2) + ')';
      else if (diff >= 0.15) trendLabel = 'Tiến bộ ở lớp 12';
      else if (diff <= -0.4) trendLabel = 'Giảm nhẹ ở lớp 12';
    }

    rows.push({
      key: meta.key,
      label: meta.label,
      notStudied,
      isElective: electiveSubjects.includes(meta.key),
      semesters,
      avg6Semesters: avg6,
      avgGrade12: avg12,
      trendLabel
    });
  }

  // Determine optimal combo formed by Math + Literature + 2 Electives
  const graduationPool = new Set(['math', 'literature', electiveSubjects[0], electiveSubjects[1]].filter(Boolean));
  const candidateCombos = ELECTIVE_COMBO_MAPPING.filter(c =>
    c.subjects.every(s => graduationPool.has(s) && typeof grade12Map[s] === 'number')
  );

  // If math + 2 electives forms a combo (like A01 = math + physics + english), prioritize it first when its score is highest
  let chosenCombo = candidateCombos[0] || ELECTIVE_COMBO_MAPPING[0];
  let best12Score = -1;
  for (const combo of (candidateCombos.length > 0 ? candidateCombos : ELECTIVE_COMBO_MAPPING)) {
    const [s1, s2, s3] = combo.subjects;
    if (typeof grade12Map[s1] === 'number' && typeof grade12Map[s2] === 'number' && typeof grade12Map[s3] === 'number') {
      const sum12 = Number((grade12Map[s1] + grade12Map[s2] + grade12Map[s3]).toFixed(2));
      if (sum12 > best12Score) {
        best12Score = sum12;
        chosenCombo = combo;
      }
    }
  }

  const [c1, c2, c3] = chosenCombo.subjects;
  const grade12ComboScore = best12Score > 0
    ? best12Score
    : Number(((grade12Map[c1] || 8.5) + (grade12Map[c2] || 8.5) + (grade12Map[c3] || 8.5)).toFixed(2));
  const avg6SemComboScore = Number(((avg6Map[c1] || grade12Map[c1] || 8.3) + (avg6Map[c2] || grade12Map[c2] || 8.3) + (avg6Map[c3] || grade12Map[c3] || 8.3)).toFixed(2));

  // Realistic National Graduation Exam estimation from transcript score:
  // Transcript 28.1/30 -> Real exam typically 25.5 - 27.5/30 (deflation of ~0.6 to 2.6 pts due to exam differentiation)
  const estLow = Number(Math.max(15, Math.min(29.0, grade12ComboScore - 2.6)).toFixed(2));
  const estHigh = Number(Math.max(estLow + 0.5, Math.min(29.5, grade12ComboScore - 0.6)).toFixed(2));
  const estMid = Number(((estLow + estHigh) / 2).toFixed(2));

  const strongestSubjects = [...rows]
    .filter(r => !r.notStudied && r.avgGrade12 !== null)
    .sort((a, b) => (b.avgGrade12 || 0) - (a.avgGrade12 || 0))
    .slice(0, 4)
    .map(r => `${r.label} (${r.avgGrade12})`);

  const risingSubjects = rows.filter(r => r.trendLabel.startsWith('Tăng mạnh')).map(r => r.label);
  const seniorGrowthNote = risingSubjects.length > 0
    ? `Điểm các môn ${risingSubjects.join(', ')} tăng rõ rệt ở lớp 12, cho thấy đà bứt phá rất tốt trước kỳ thi.`
    : 'Phong độ học tập duy trì ổn định qua cả 3 năm THPT.';

  const litRow = rows.find(r => r.key === 'literature');
  const mathRow = rows.find(r => r.key === 'math');
  const weakestMandatoryNote = (litRow?.avgGrade12 ?? 8) < (mathRow?.avgGrade12 ?? 8.5)
    ? `Ngữ văn (TB lớp 12: ${litRow?.avgGrade12 ?? 8.0}) thấp hơn nhóm môn tự nhiên; vì Văn là môn thi bắt buộc của kỳ thi tốt nghiệp THPT nên em cần giữ mức ổn định từ 7.5–8.0 trở lên.`
    : 'Các môn bắt buộc (Toán, Ngữ văn) đều đạt nền tảng an toàn cao.';

  return {
    subjectRows: rows,
    electiveSubjects,
    primaryComboCode: chosenCombo.code,
    primaryComboName: chosenCombo.name,
    grade12ComboScore,
    avg6SemComboScore,
    estimatedExamRange: [estLow, estHigh],
    estimatedExamMidpoint: estMid,
    strongestSubjects,
    seniorGrowthNote,
    weakestMandatoryNote
  };
}

// ============================================================================
// 3. KHO DỮ LIỆU CHƯƠNG TRÌNH ĐÀO TẠO & TRƯỜNG ĐẠI HỌC ĐÃ TỔ CHỨC LẠI (2026)
// ============================================================================

export interface CuratedUniversityProgram {
  id: string;
  schoolCode: string;
  schoolName: string;
  city: string;
  region: 'BAC' | 'TRUNG' | 'NAM' | 'DBSCL';
  domain: 'IT_CS_AI' | 'ENGINEERING_SEMI' | 'BUSINESS_ECONOMICS' | 'MEDICAL_PHARMA' | 'LAW_SOCIAL_MEDIA' | 'PEDAGOGY' | 'ARTS_ARCHITECTURE';
  programName: string;
  programType: 'CHUAN' | 'CLC_TIEN_TIEN' | 'QUOC_TE_LIEN_KET';
  benchmarkDisplay: string;
  benchmarkScale30Equiv: number;
  tuitionPerYearMln: number;
  tuitionDisplay: string;
  admissionMethodNote: string;
  strategicNote: string;
  isExtremeCutoffWarning?: boolean;
}

export const CURATED_UNIVERSITY_PROGRAMS_2026: CuratedUniversityProgram[] = [
  // --- ĐẠI HỌC CẦN THƠ (CẦN THƠ - ĐBSCL) ---
  {
    id: 'ctu_cntt_chuan',
    schoolCode: 'TCT',
    schoolName: 'ĐH Cần Thơ',
    city: 'Cần Thơ',
    region: 'DBSCL',
    domain: 'IT_CS_AI',
    programName: 'Công nghệ thông tin (Chương trình chuẩn)',
    programType: 'CHUAN',
    benchmarkDisplay: '24.78 / 30 (2025)',
    benchmarkScale30Equiv: 24.78,
    tuitionPerYearMln: 37,
    tuitionDisplay: 'Khóa 52 khoảng 966.000đ/tín chỉ (~150 triệu cả khóa, khoảng 37 triệu/năm)',
    admissionMethodNote: 'Xét điểm thi THPT & Học bạ (A00, A01)',
    strategicNote: 'Trường trọng điểm quốc gia số 1 vùng ĐBSCL, nguyện vọng an toàn rất vững chắc.'
  },
  {
    id: 'ctu_khmt_chuan',
    schoolCode: 'TCT',
    schoolName: 'ĐH Cần Thơ',
    city: 'Cần Thơ',
    region: 'DBSCL',
    domain: 'IT_CS_AI',
    programName: 'Khoa học máy tính',
    programType: 'CHUAN',
    benchmarkDisplay: '23.07 / 30 (2025)',
    benchmarkScale30Equiv: 23.07,
    tuitionPerYearMln: 37,
    tuitionDisplay: 'Khoảng 37 triệu/năm (~150 triệu cả khóa)',
    admissionMethodNote: 'Xét điểm thi THPT (A00, A01)',
    strategicNote: 'Đúng đam mê Khoa học máy tính, khả năng đậu rất cao với học lực khá giỏi.'
  },
  {
    id: 'ctu_ai_chuan',
    schoolCode: 'TCT',
    schoolName: 'ĐH Cần Thơ',
    city: 'Cần Thơ',
    region: 'DBSCL',
    domain: 'IT_CS_AI',
    programName: 'Trí tuệ nhân tạo',
    programType: 'CHUAN',
    benchmarkDisplay: '23.04 / 30 (2025)',
    benchmarkScale30Equiv: 23.04,
    tuitionPerYearMln: 37,
    tuitionDisplay: 'Khoảng 37 triệu/năm (~150 triệu cả khóa)',
    admissionMethodNote: 'Xét điểm thi THPT (A00, A01)',
    strategicNote: 'Ngành mũi nhọn hợp nhóm Holland I (Nghiên cứu), điểm chuẩn rất an toàn tại Cần Thơ.'
  },
  {
    id: 'ctu_cntt_clc',
    schoolCode: 'TCT',
    schoolName: 'ĐH Cần Thơ',
    city: 'Cần Thơ',
    region: 'DBSCL',
    domain: 'IT_CS_AI',
    programName: 'Công nghệ thông tin (Chương trình Chất lượng cao)',
    programType: 'CLC_TIEN_TIEN',
    benchmarkDisplay: '20.25 / 30',
    benchmarkScale30Equiv: 20.25,
    tuitionPerYearMln: 45,
    tuitionDisplay: 'Khoảng 42 – 48 triệu/năm (cao hơn chương trình chuẩn)',
    admissionMethodNote: 'Xét điểm thi THPT & V-SAT',
    strategicNote: 'Điểm chuẩn rất mềm (20.25đ), môi trường tiếng Anh tăng cường, hoàn toàn nằm trong ngân sách.'
  },

  // --- ĐH CÔNG NGHỆ KỸ THUẬT / SƯ PHẠM KỸ THUẬT TP.HCM (HCMUTE - TP.HCM) ---
  {
    id: 'hcmute_attt',
    schoolCode: 'SPK',
    schoolName: 'ĐH Sư phạm Kỹ thuật / Công nghệ Kỹ thuật TP.HCM',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'An toàn thông tin',
    programType: 'CHUAN',
    benchmarkDisplay: '24.20 / 30 (2026)',
    benchmarkScale30Equiv: 24.2,
    tuitionPerYearMln: 42,
    tuitionDisplay: 'Khoảng 32,6 – 58 triệu/năm tùy chương trình',
    admissionMethodNote: 'Điểm thi THPT, ĐGNL ĐHQG-HCM, Học bạ',
    strategicNote: 'Trường kỹ thuật thực hành hàng đầu tại TP.HCM, điểm chuẩn vừa tầm an toàn.'
  },
  {
    id: 'hcmute_ktdl',
    schoolCode: 'SPK',
    schoolName: 'ĐH Sư phạm Kỹ thuật / Công nghệ Kỹ thuật TP.HCM',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Kỹ thuật dữ liệu',
    programType: 'CHUAN',
    benchmarkDisplay: '24.75 / 30 (2026)',
    benchmarkScale30Equiv: 24.75,
    tuitionPerYearMln: 42,
    tuitionDisplay: 'Khoảng 32,6 – 58 triệu/năm tùy chương trình',
    admissionMethodNote: 'Điểm thi THPT, ĐGNL ĐHQG-HCM',
    strategicNote: 'Cực hợp tư duy logic và mật mã Holland R-I, cơ hội thực tập doanh nghiệp rộng mở tại TP.HCM.'
  },
  {
    id: 'hcmute_cntt',
    schoolCode: 'SPK',
    schoolName: 'ĐH Sư phạm Kỹ thuật / Công nghệ Kỹ thuật TP.HCM',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Công nghệ thông tin',
    programType: 'CHUAN',
    benchmarkDisplay: '26.40 / 30 (2026)',
    benchmarkScale30Equiv: 26.4,
    tuitionPerYearMln: 42,
    tuitionDisplay: 'Khoảng 32,6 – 58 triệu/năm tùy chương trình',
    admissionMethodNote: 'Điểm thi THPT (A00, A01) & ĐGNL',
    strategicNote: 'Ngành mũi nhọn của trường, nằm đúng vùng điểm dự kiến 25.5–27.5 của học sinh giỏi.'
  },

  // --- ĐH CÔNG NGHIỆP TP.HCM (IUH - TP.HCM) ---
  {
    id: 'iuh_cntt_khmt',
    schoolCode: 'IUH',
    schoolName: 'ĐH Công nghiệp TP.HCM (IUH)',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Nhóm ngành CNTT, Khoa học máy tính, Kỹ thuật phần mềm',
    programType: 'CHUAN',
    benchmarkDisplay: '23.50 – 25.80 / 30 (Toàn trường 17–26đ)',
    benchmarkScale30Equiv: 24.5,
    tuitionPerYearMln: 34,
    tuitionDisplay: 'Khoảng 32 – 36 triệu/năm',
    admissionMethodNote: 'Điểm thi THPT, ĐGNL ĐHQG-HCM, Học bạ',
    strategicNote: 'Nguyện vọng giữa/an toàn rất tốt tại trung tâm TP.HCM, đào tạo gắn liền thực tiễn doanh nghiệp.'
  },

  // --- ĐH CÔNG NGHỆ THÔNG TIN - ĐHQG TP.HCM (UIT - TP.HCM) ---
  {
    id: 'uit_ktpm',
    schoolCode: 'QSC',
    schoolName: 'ĐH Công nghệ Thông tin – ĐHQG TP.HCM (UIT)',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Kỹ thuật phần mềm',
    programType: 'CHUAN',
    benchmarkDisplay: '76.0 / 100 (Xét tổng hợp, ~22.8–25.0/30)',
    benchmarkScale30Equiv: 25.2,
    tuitionPerYearMln: 37,
    tuitionDisplay: 'Khoảng 37 triệu/năm',
    admissionMethodNote: 'Phương thức xét tuyển tổng hợp Thang 100 (THPT + ĐGNL + Học bạ + Điểm cộng)',
    strategicNote: 'Trường chuyên CNTT hàng đầu ĐHQG-HCM; cần thi ĐGNL ĐHQG-HCM để tối ưu điểm xét tuyển tổng hợp.'
  },
  {
    id: 'uit_cntt',
    schoolCode: 'QSC',
    schoolName: 'ĐH Công nghệ Thông tin – ĐHQG TP.HCM (UIT)',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Công nghệ thông tin',
    programType: 'CHUAN',
    benchmarkDisplay: '84.2 / 100 (Xét tổng hợp, ~25.26/30)',
    benchmarkScale30Equiv: 25.8,
    tuitionPerYearMln: 37,
    tuitionDisplay: 'Khoảng 37 triệu/năm',
    admissionMethodNote: 'Phương thức tổng hợp Thang 100 (ĐGNL ĐHQG-HCM + THPT + IELTS)',
    strategicNote: 'Nhóm vừa sức trọng tâm nếu chuẩn bị tốt kỳ thi ĐGNL ĐHQG-HCM và chứng chỉ IELTS.'
  },
  {
    id: 'uit_ktmt',
    schoolCode: 'QSC',
    schoolName: 'ĐH Công nghệ Thông tin – ĐHQG TP.HCM (UIT)',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Kỹ thuật máy tính & Thiết kế Vi mạch',
    programType: 'CHUAN',
    benchmarkDisplay: '84.0 / 100 (Xét tổng hợp, ~25.20/30)',
    benchmarkScale30Equiv: 25.7,
    tuitionPerYearMln: 37,
    tuitionDisplay: 'Khoảng 37 triệu/năm',
    admissionMethodNote: 'Phương thức tổng hợp Thang 100',
    strategicNote: 'Rất hợp học sinh có điểm Vật lý, Toán, Hóa cao và nhóm Holland R (Kỹ thuật) nổi bật.'
  },
  {
    id: 'uit_khmt',
    schoolCode: 'QSC',
    schoolName: 'ĐH Công nghệ Thông tin – ĐHQG TP.HCM (UIT)',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Khoa học máy tính',
    programType: 'CHUAN',
    benchmarkDisplay: '88.5 / 100 (Xét tổng hợp, ~26.55/30)',
    benchmarkScale30Equiv: 26.7,
    tuitionPerYearMln: 37,
    tuitionDisplay: 'Khoảng 37 triệu/năm',
    admissionMethodNote: 'Phương thức tổng hợp Thang 100',
    strategicNote: 'Ngành mũi nhọn của UIT, khớp trực tiếp đam mê Khoa học máy tính.'
  },
  {
    id: 'uit_attt',
    schoolCode: 'QSC',
    schoolName: 'ĐH Công nghệ Thông tin – ĐHQG TP.HCM (UIT)',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'An toàn thông tin',
    programType: 'CHUAN',
    benchmarkDisplay: '88.7 / 100 (Xét tổng hợp, ~26.61/30)',
    benchmarkScale30Equiv: 26.75,
    tuitionPerYearMln: 37,
    tuitionDisplay: 'Khoảng 37 triệu/năm',
    admissionMethodNote: 'Phương thức tổng hợp Thang 100',
    strategicNote: 'Đào tạo chuyên gia bảo mật, kiểm thử xâm nhập và an ninh hệ thống hàng đầu miền Nam.'
  },
  {
    id: 'uit_khdl',
    schoolCode: 'QSC',
    schoolName: 'ĐH Công nghệ Thông tin – ĐHQG TP.HCM (UIT)',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Khoa học dữ liệu',
    programType: 'CHUAN',
    benchmarkDisplay: '91.7 / 100 (Mục tiêu cao, ~27.5/30)',
    benchmarkScale30Equiv: 27.6,
    tuitionPerYearMln: 37,
    tuitionDisplay: 'Khoảng 37 triệu/năm',
    admissionMethodNote: 'Phương thức tổng hợp Thang 100',
    strategicNote: 'Nhóm thử sức mục tiêu cao cho học sinh có điểm Toán, Tin, Anh xuất sắc.'
  },

  // --- ĐH BÁCH KHOA - ĐHQG TP.HCM (HCMUT / QSB - TP.HCM) ---
  {
    id: 'hcmut_khmt_chuan',
    schoolCode: 'QSB',
    schoolName: 'ĐH Bách khoa – ĐHQG TP.HCM',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Khoa học máy tính (Chương trình chuẩn)',
    programType: 'CHUAN',
    benchmarkDisplay: '84.23 – 85.45 / 100 (Thang tổng hợp Bách khoa)',
    benchmarkScale30Equiv: 27.5,
    tuitionPerYearMln: 33,
    tuitionDisplay: 'Khoảng 31,5 – 35 triệu/năm',
    admissionMethodNote: 'Xét tuyển tổng hợp ĐHBK (ĐGNL + THPT + Học bạ)',
    strategicNote: 'Mục tiêu thử sức danh giá nhất khối kỹ thuật miền Nam.'
  },
  {
    id: 'hcmut_khmt_nhat',
    schoolCode: 'QSB',
    schoolName: 'ĐH Bách khoa – ĐHQG TP.HCM',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Khoa học máy tính (Chương trình Định hướng Nhật Bản)',
    programType: 'CLC_TIEN_TIEN',
    benchmarkDisplay: '78.69 / 100 (Mềm hơn hệ chuẩn ~6 điểm)',
    benchmarkScale30Equiv: 26.2,
    tuitionPerYearMln: 65,
    tuitionDisplay: 'Khoảng 60 – 80 triệu/năm (Rất phù hợp ngân sách rộng)',
    admissionMethodNote: 'Xét tuyển tổng hợp ĐHBK',
    strategicNote: 'Cánh cửa chiến lược cực kỳ khôn ngoan để vào thẳng Khoa học máy tính Bách khoa với điểm chuẩn mềm hơn hệ chuẩn.'
  },
  {
    id: 'hcmut_khmt_qt',
    schoolCode: 'QSB',
    schoolName: 'ĐH Bách khoa – ĐHQG TP.HCM',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Khoa học máy tính (Chuyển tiếp Quốc tế Úc / New Zealand)',
    programType: 'QUOC_TE_LIEN_KET',
    benchmarkDisplay: '70.84 / 100 (Điểm chuẩn dễ thở nhất tại Bách khoa)',
    benchmarkScale30Equiv: 24.8,
    tuitionPerYearMln: 85,
    tuitionDisplay: 'Khoảng 80 – 90 triệu/năm tại VN (Du học chuyển tiếp 2 năm cuối)',
    admissionMethodNote: 'Xét tuyển tổng hợp + Tiếng Anh',
    strategicNote: 'Đặc biệt đáng cân nhắc khi gia đình có ngân sách lớn (như 400 triệu/năm) và học sinh giỏi Tiếng Anh (9.2–9.5).'
  },

  // --- ĐH FPT (TP.HCM & CẦN THƠ) ---
  {
    id: 'fpt_cntt_ai',
    schoolCode: 'FPT',
    schoolName: 'ĐH FPT (Cơ sở TP.HCM & Cần Thơ)',
    city: 'TP.HCM / Cần Thơ',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Kỹ thuật phần mềm, Trí tuệ nhân tạo & Hệ thống thông tin',
    programType: 'CLC_TIEN_TIEN',
    benchmarkDisplay: '21.00 / 30 (hoặc Top 50 SchoolRank)',
    benchmarkScale30Equiv: 21.5,
    tuitionPerYearMln: 57.4,
    tuitionDisplay: 'Khoảng 57,4 triệu/năm (chỉ chiếm ~14% ngân sách 400 triệu)',
    admissionMethodNote: 'Học bạ SchoolRank, Điểm thi THPT, Học bổng tài năng',
    strategicNote: 'Môi trường giàu hoạt động CLB, thuyết trình và thực tập doanh nghiệp OJT — giúp cải thiện giao tiếp rất nhanh.'
  },

  // --- CÁC CHƯƠNG TRÌNH ĐIỂM KỊCH TRẦN (CẢNH BÁO TRÁNH NẾU ĐIỂM DỰ KIẾN < 28.5) ---
  {
    id: 'uit_ai_extreme',
    schoolCode: 'QSC',
    schoolName: 'ĐH Công nghệ Thông tin – ĐHQG TP.HCM (UIT)',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Trí tuệ nhân tạo (UIT)',
    programType: 'CHUAN',
    benchmarkDisplay: '100 / 100 (Tương đương 30.0 / 30 tuyệt đối)',
    benchmarkScale30Equiv: 30.0,
    tuitionPerYearMln: 37,
    tuitionDisplay: 'Khoảng 37 triệu/năm',
    admissionMethodNote: 'Đòi hỏi giải Quốc gia / Điểm tuyệt đối',
    strategicNote: 'Điểm chuẩn kịch trần 30/30, vượt xa khả năng thi thông thường — nên tránh đặt làm nguyện vọng chính để không lãng phí cơ hội.',
    isExtremeCutoffWarning: true
  },
  {
    id: 'hcmus_khmt_tt_extreme',
    schoolCode: 'QST',
    schoolName: 'ĐH Khoa học Tự nhiên – ĐHQG TP.HCM (HCMUS)',
    city: 'TP.HCM',
    region: 'NAM',
    domain: 'IT_CS_AI',
    programName: 'Khoa học máy tính (Chương trình Tiên tiến) & Trí tuệ nhân tạo',
    programType: 'CLC_TIEN_TIEN',
    benchmarkDisplay: '29.32 / 30 (KHMT Tiên tiến) · 28.68 / 30 (AI)',
    benchmarkScale30Equiv: 29.32,
    tuitionPerYearMln: 55,
    tuitionDisplay: 'Khoảng 45 – 65 triệu/năm',
    admissionMethodNote: 'Điểm thi THPT & Ưu tiên xét tuyển ĐHQG',
    strategicNote: 'Mức điểm 28.68 – 29.32/30 quá rủi ro so với mức dự kiến 25.5–27.5/30; chỉ nên tham khảo, không nên dồn rủi ro vào đây.',
    isExtremeCutoffWarning: true
  },

  // --- MIỀN BẮC & MIỀN TRUNG (BỔ SUNG CHO HỆ THỐNG TOÀN QUỐC) ---
  {
    id: 'hust_it1',
    schoolCode: 'BKA',
    schoolName: 'ĐH Bách khoa Hà Nội',
    city: 'Hà Nội',
    region: 'BAC',
    domain: 'IT_CS_AI',
    programName: 'Khoa học máy tính (IT1) & Kỹ thuật máy tính (IT2)',
    programType: 'CHUAN',
    benchmarkDisplay: '28.50 – 29.27 / 30 (TSA: 83–85/100)',
    benchmarkScale30Equiv: 28.8,
    tuitionPerYearMln: 34,
    tuitionDisplay: 'Khoảng 30 – 38 triệu/năm',
    admissionMethodNote: 'Đánh giá tư duy TSA + Điểm thi THPT + Xét tuyển tài năng',
    strategicNote: 'Trường đầu tàu kỹ thuật miền Bắc; nếu điểm dự kiến < 27.5 nên chọn chương trình Việt-Nhật (IT-E6) hoặc Điện tử Viễn thông.'
  },
  {
    id: 'uet_cntt',
    schoolCode: 'QHI',
    schoolName: 'ĐH Công nghệ – ĐHQG Hà Nội (UET)',
    city: 'Hà Nội',
    region: 'BAC',
    domain: 'IT_CS_AI',
    programName: 'Công nghệ thông tin & Khoa học máy tính',
    programType: 'CHUAN',
    benchmarkDisplay: '26.80 – 27.80 / 30',
    benchmarkScale30Equiv: 27.1,
    tuitionPerYearMln: 38,
    tuitionDisplay: 'Khoảng 35 – 40 triệu/năm',
    admissionMethodNote: 'Điểm thi THPT, ĐGNL HSA, Chứng chỉ IELTS + Điểm thi',
    strategicNote: 'Trường trọng điểm CNTT của ĐHQGHN, ưu thế lớn nếu có IELTS từ 6.5 trở lên.'
  },
  {
    id: 'ptit_cntt',
    schoolCode: 'BVH',
    schoolName: 'Học viện Công nghệ Bưu chính Viễn thông (PTIT)',
    city: 'Hà Nội / TP.HCM',
    region: 'BAC',
    domain: 'IT_CS_AI',
    programName: 'Công nghệ thông tin & An toàn thông tin',
    programType: 'CHUAN',
    benchmarkDisplay: '25.40 – 26.40 / 30 (Cơ sở TP.HCM: 23.50 – 24.80)',
    benchmarkScale30Equiv: 25.6,
    tuitionPerYearMln: 35,
    tuitionDisplay: 'Khoảng 32 – 39 triệu/năm',
    admissionMethodNote: 'Điểm thi THPT, ĐGNL, Xét tuyển kết hợp IELTS',
    strategicNote: 'Nguyện vọng vừa sức và an toàn rất uy tín cho cả miền Bắc và miền Nam.'
  },
  {
    id: 'dut_cntt',
    schoolCode: 'DDK',
    schoolName: 'ĐH Bách khoa – ĐH Đà Nẵng',
    city: 'Đà Nẵng',
    region: 'TRUNG',
    domain: 'IT_CS_AI',
    programName: 'Công nghệ thông tin (Đặc thù & CLC Nhật)',
    programType: 'CHUAN',
    benchmarkDisplay: '26.20 – 27.10 / 30 (Hệ Nhật: 24.50/30)',
    benchmarkScale30Equiv: 26.2,
    tuitionPerYearMln: 30,
    tuitionDisplay: 'Khoảng 28 – 32 triệu/năm',
    admissionMethodNote: 'Điểm thi THPT, ĐGNL, Học bạ',
    strategicNote: 'Trường kỹ thuật số 1 miền Trung với mạng lưới doanh nghiệp công nghệ Nhật Bản rộng lớn.'
  },
  {
    id: 'vku_cntt',
    schoolCode: 'VKU',
    schoolName: 'ĐH CNTT & Truyền thông Việt - Hàn (ĐH Đà Nẵng)',
    city: 'Đà Nẵng',
    region: 'TRUNG',
    domain: 'IT_CS_AI',
    programName: 'Công nghệ thông tin, Trí tuệ nhân tạo & Thiết kế Vi mạch',
    programType: 'CHUAN',
    benchmarkDisplay: '23.00 – 24.50 / 30',
    benchmarkScale30Equiv: 23.8,
    tuitionPerYearMln: 18,
    tuitionDisplay: 'Khoảng 16 – 20 triệu/năm (Trường công lập ưu đãi)',
    admissionMethodNote: 'Điểm thi THPT & Học bạ',
    strategicNote: 'Nguyện vọng an toàn chất lượng cao tại miền Trung với học phí cực kỳ tiết kiệm.'
  }
];

// ============================================================================
// 4. CẤU TRÚC BỨC TRANH TOÀN CẢNH TƯƠNG LAI (360° FUTURE PANORAMA CONTRACT)
// ============================================================================

export interface MajorPriorityGroup {
  priorityLabel: string;
  badgeColor: 'blue' | 'emerald' | 'amber' | 'purple';
  majors: string[];
  whyFit: string;
}

export interface StratifiedProgramRecommendation {
  schoolName: string;
  schoolCode: string;
  city: string;
  programName: string;
  benchmarkDisplay: string;
  tuitionDisplay: string;
  whyFit: string;
}

export interface FuturePanoramaReport {
  generatedBy: string;
  studentName: string;
  reportDate: string;
  // 1. Em là ai?
  identitySection: {
    mbtiCode: string;
    mbtiTitle: string;
    mbtiExplanation: string;
    hollandCode: string;
    hollandBreakdown: Array<{ code: string; name: string; score: number; comment: string }>;
    hollandSummary: string;
    selfAssessment: {
      passion: string;
      strength: string;
      barrier: string;
    };
    synthesisInsight: string; // Nhận định giao thoa MBTI vs Holland + cách vượt qua rào cản
  };
  // 2. Nhóm ngành & Vai trò nghề nghiệp
  majorGroups: MajorPriorityGroup[];
  recommendedCareerRoles: Array<{
    roleTitle: string;
    whyMatchesPersonality: string;
    dailyWorkSnapshot: string;
    salaryProgression: string;
  }>;
  // 3. Phân tích Bảng điểm 6 học kỳ + 2 môn tự chọn
  academicSection: {
    comboCode: string;
    comboName: string;
    grade12ComboScore: number;
    estimatedExamRange: [number, number];
    strongestSubjectsNote: string;
    growthTrendNote: string;
    mandatorySubjectNote: string;
    examMethodAdvice: string;
  };
  // 4. Ngân sách & Địa điểm
  budgetLocationSection: {
    annualBudgetMln: number;
    locationNames: string;
    budgetEvaluation: string;
    locationComparison: string;
  };
  // 5. Phân tầng Trường, Ngành, Điểm chuẩn, Học phí (4 nhóm)
  universityTiers: {
    safeGroup: StratifiedProgramRecommendation[];
    targetGroup: StratifiedProgramRecommendation[];
    reachGroup: StratifiedProgramRecommendation[];
    avoidWarnings: Array<{ schoolAndProgram: string; benchmarkDisplay: string; reason: string }>;
  };
  // 6. Lộ trình xếp Nguyện vọng (NV1 -> NV4)
  preferenceRoadmap: Array<{
    order: number;
    targetProgram: string;
    tierLabel: string;
    rationale: string;
  }>;
  // 7. Bức tranh tương lai 5-10 năm & Việc cần làm ngay
  futureTimeline: Array<{
    phase: string;
    title: string;
    actions: string[];
    expectedOutcome: string;
  }>;
  immediateActions: string[];
}

/**
 * Xây dựng Bức tranh Toàn cảnh 360° (Deterministic + Enriched từ dữ liệu thật của học sinh),
 * đồng thời dùng làm baseline/fallback chuẩn xác 100% khi kết hợp với DeepSeek API.
 */
export function buildStructuredFuturePanorama(params: {
  studentName?: string;
  mbtiType?: string;
  riasecScores: Record<'R' | 'I' | 'A' | 'S' | 'E' | 'C', number | ''>;
  careerInterests: string;
  careerStrengths: string;
  careerWeaknesses: string;
  gradebookSummary: GradebookAnalysisSummary;
  maxTuitionMln: number;
  selectedRegions: Array<'BAC' | 'TRUNG' | 'NAM' | 'DBSCL'>;
  chosenMajorName?: string;
}): FuturePanoramaReport {
  const name = (params.studentName || '').trim() || 'Học sinh NEXORA';
  const mbtiKey = (params.mbtiType || 'ESFJ').toUpperCase();
  const mbti = MBTI_PROFILES_CATALOG[mbtiKey] || MBTI_PROFILES_CATALOG.ESFJ;

  const rScore = typeof params.riasecScores.R === 'number' ? params.riasecScores.R : 86;
  const iScore = typeof params.riasecScores.I === 'number' ? params.riasecScores.I : 82;
  const aScore = typeof params.riasecScores.A === 'number' ? params.riasecScores.A : 19;
  const sScore = typeof params.riasecScores.S === 'number' ? params.riasecScores.S : 31;
  const eScore = typeof params.riasecScores.E === 'number' ? params.riasecScores.E : 50;
  const cScore = typeof params.riasecScores.C === 'number' ? params.riasecScores.C : 25;

  const hollandItems = [
    { code: 'R', name: 'Kỹ thuật (Realistic)', score: rScore },
    { code: 'I', name: 'Nghiên cứu (Investigative)', score: iScore },
    { code: 'E', name: 'Quản lý (Enterprising)', score: eScore },
    { code: 'S', name: 'Xã hội (Social)', score: sScore },
    { code: 'C', name: 'Nghiệp vụ (Conventional)', score: cScore },
    { code: 'A', name: 'Nghệ thuật (Artistic)', score: aScore }
  ].sort((a, b) => b.score - a.score);

  const top2Holland = hollandItems.slice(0, 2).map(x => x.code).join('–');
  const hollandBreakdown = hollandItems.map(item => {
    let comment = 'Thấp: ít hứng thú với nhóm công việc này';
    if (item.score >= 75) {
      comment = item.code === 'R'
        ? 'Rất cao: thích làm việc với máy móc, hệ thống kỹ thuật, công cụ thực tế'
        : item.code === 'I'
          ? 'Rất cao: thích phân tích logic, thuật toán, tìm hiểu bản chất và giải quyết vấn đề'
          : 'Rất cao: thiên hướng cốt lõi nổi bật';
    } else if (item.score >= 45) {
      comment = item.code === 'E'
        ? 'Trung bình khá: có tiềm năng đảm nhận vai trò điều phối, quản lý dự án nhóm'
        : 'Trung bình: có thể kết hợp bổ trợ trong công việc';
    } else if (item.code === 'C') {
      comment = 'Thấp: không thích công việc hành chính văn thư lặp lại máy móc';
    }
    return { ...item, comment };
  });

  const passion = params.careerInterests.trim() || 'Khoa học máy tính & Công nghệ';
  const strength = params.careerStrengths.trim() || 'Tư duy logic & Phân tích';
  const barrier = params.careerWeaknesses.trim() || 'Khả năng giao tiếp';

  const isTechOriented =
    (rScore >= 60 || iScore >= 60) ||
    /(máy tính|cntt|công nghệ|it|phần mềm|ai|dữ liệu|vi mạch|kỹ thuật|logic)/i.test(`${passion} ${strength} ${params.chosenMajorName || ''}`);

  const synthesisInsight = isTechOriented
    ? `Ba nguồn dữ liệu cốt lõi (Mật mã Holland ${top2Holland} đỉnh cao, đam mê "${passion}" và thế mạnh "${strength}" cùng điểm Toán/Tin/Lý/Anh vượt trội) đều chỉ rõ hướng đi chuẩn xác nhất là khối ngành Khoa học máy tính & Công nghệ thông tin. Điểm thú vị là tính cách ${mbti.code} (${mbti.title}) thiên về sự gắn kết con người, trong khi Holland ${top2Holland} lại thiên về kỹ thuật. Hai kết quả này KHÔNG hề mâu thuẫn: Holland quyết định LĨNH VỰC em học (Công nghệ), còn ${mbti.code} định hình VAI TRÒ của em trong ngành đó — em sẽ tỏa sáng ở các vị trí công nghệ có yếu tố phối hợp đội nhóm và kết nối khách hàng (như Business Analyst, Quản lý dự án IT / Scrum Master, Kỹ sư Giải pháp) hơn là chỉ ngồi lập trình cô lập một mình. Về rào cản "${barrier}", ${mbti.communicationAdvice}`
    : `Sự kết hợp giữa tính cách ${mbti.code} (${mbti.title}), mật mã Holland ${top2Holland} và đam mê "${passion}" tạo nên lợi thế rõ rệt trong các ngành đòi hỏi cả tư duy chuyên môn lẫn khả năng phối hợp tổ chức. Về rào cản "${barrier}", ${mbti.communicationAdvice}`;

  const majorGroups: MajorPriorityGroup[] = [
    {
      priorityLabel: 'Ưu tiên 1 (Khớp đam mê & học lực nhất)',
      badgeColor: 'blue',
      majors: ['Khoa học máy tính', 'Công nghệ thông tin', 'Kỹ thuật phần mềm'],
      whyFit: `Khớp trực tiếp đam mê "${passion}", mật mã ${top2Holland} và điểm Toán, Tin, Tiếng Anh đạt mức xuất sắc.`
    },
    {
      priorityLabel: 'Ưu tiên 2 (Mũi nhọn nghiên cứu & logic)',
      badgeColor: 'emerald',
      majors: ['Khoa học dữ liệu', 'Trí tuệ nhân tạo (AI)', 'An toàn thông tin'],
      whyFit: `Phát huy tối đa chỉ số Nghiên cứu (I = ${iScore}) và thế mạnh "${strength}".`
    },
    {
      priorityLabel: 'Ưu tiên 3 (Kỹ thuật hệ thống & Phần cứng)',
      badgeColor: 'amber',
      majors: ['Hệ thống thông tin', 'Kỹ thuật máy tính', 'Thiết kế vi mạch bán dẫn'],
      whyFit: `Phù hợp chỉ số Kỹ thuật (R = ${rScore}) cùng nền tảng Vật lý và Hóa học vững chắc.`
    },
    {
      priorityLabel: `Giao thoa tính cách ${mbti.code} × Công nghệ`,
      badgeColor: 'purple',
      majors: ['Hệ thống thông tin quản lý (MIS / Phân tích nghiệp vụ)', 'Thương mại điện tử & Công nghệ số'],
      whyFit: `Cầu nối lý tưởng giữa nền tảng kỹ thuật máy tính với con người, quy trình và doanh nghiệp theo đúng thế mạnh ${mbti.code}.`
    }
  ];

  const recommendedCareerRoles = [
    {
      roleTitle: 'Kỹ sư Phần mềm / Kỹ sư Hệ thống AI (Software & AI Engineer)',
      whyMatchesPersonality: `Ứng dụng trực tiếp tư duy logic, thuật toán và điểm Tin/Toán 9.5 cùng mật mã ${top2Holland}.`,
      dailyWorkSnapshot: 'Thiết kế kiến trúc phần mềm, phát triển tính năng sản phẩm, làm việc theo mô hình Agile/Scrum cùng đội dự án.',
      salaryProgression: 'Khởi điểm (Fresher): 15 – 22 triệu/tháng ➔ 2–4 năm: 30 – 55 triệu/tháng ➔ Senior/Lead: 65 – 100+ triệu/tháng'
    },
    {
      roleTitle: 'Chuyên viên Phân tích Nghiệp vụ Phần mềm (IT Business Analyst - BA)',
      whyMatchesPersonality: `Vai trò "đo ni đóng giày" cho người có Holland R–I kết hợp tính cách ${mbti.code}: dùng tư duy logic để phân tích hệ thống và dùng sự chu đáo của ${mbti.code} để kết nối đội ngũ kỹ sư với khách hàng.`,
      dailyWorkSnapshot: 'Khảo sát bài toán doanh nghiệp, thiết kế luồng dữ liệu/tính năng, viết tài liệu đặc tả kỹ thuật và điều phối team dev - test.',
      salaryProgression: 'Khởi điểm: 14 – 20 triệu/tháng ➔ 2–4 năm: 28 – 50 triệu/tháng ➔ Lead BA / Product Owner: 60 – 90+ triệu/tháng'
    },
    {
      roleTitle: 'Quản lý Dự án CNTT / Scrum Master (IT Project Manager)',
      whyMatchesPersonality: `Kết hợp chỉ số Quản lý (E = ${eScore}), nền tảng kỹ thuật vững và bản năng tổ chức, gắn kết tập thể của ${mbti.code}.`,
      dailyWorkSnapshot: 'Lập kế hoạch sprint, phân bổ nguồn lực kỹ thuật, tháo gỡ điểm nghẽn cho nhóm lập trình và đảm bảo dự án về đích đúng hạn.',
      salaryProgression: 'Giai đoạn Coordinator: 15 – 22 triệu/tháng ➔ PM/Scrum Master (3–5 năm): 35 – 65 triệu/tháng ➔ Program Director: 80 – 120+ triệu/tháng'
    },
    {
      roleTitle: 'Kỹ sư Giải pháp / Đảm bảo Chất lượng & Dữ liệu (Solution / QA / Data Engineer)',
      whyMatchesPersonality: 'Đòi hỏi sự tỉ mỉ, có trách nhiệm cao, tư duy hệ thống chặt chẽ và phối hợp liên phòng ban.',
      dailyWorkSnapshot: 'Kiểm định chất lượng kiến trúc phần mềm, xây dựng đường ống dữ liệu (Data Pipeline) và tư vấn giải pháp kỹ thuật tối ưu.',
      salaryProgression: 'Khởi điểm: 14 – 20 triệu/tháng ➔ 2–5 năm: 28 – 52 triệu/tháng ➔ Chuyên gia: 65+ triệu/tháng'
    }
  ];

  // Filter programs by selected regions (default to NAM + DBSCL if none or matching user locations)
  const activeRegions: Array<'BAC' | 'TRUNG' | 'NAM' | 'DBSCL'> =
    params.selectedRegions && params.selectedRegions.length > 0
      ? params.selectedRegions
      : ['NAM', 'DBSCL'];

  const regionPrograms = CURATED_UNIVERSITY_PROGRAMS_2026.filter(p =>
    activeRegions.includes(p.region)
  );
  const pool = regionPrograms.length >= 4 ? regionPrograms : CURATED_UNIVERSITY_PROGRAMS_2026;

  const estMid = params.gradebookSummary.estimatedExamMidpoint;
  const budget = params.maxTuitionMln || 400;

  const safeGroup: StratifiedProgramRecommendation[] = [];
  const targetGroup: StratifiedProgramRecommendation[] = [];
  const reachGroup: StratifiedProgramRecommendation[] = [];
  const avoidWarnings: Array<{ schoolAndProgram: string; benchmarkDisplay: string; reason: string }> = [];

  for (const prog of pool) {
    if (prog.isExtremeCutoffWarning || prog.benchmarkScale30Equiv >= 28.6) {
      avoidWarnings.push({
        schoolAndProgram: `${prog.schoolName} — ${prog.programName}`,
        benchmarkDisplay: prog.benchmarkDisplay,
        reason: prog.strategicNote
      });
      continue;
    }

    const item: StratifiedProgramRecommendation = {
      schoolName: prog.schoolName,
      schoolCode: prog.schoolCode,
      city: prog.city,
      programName: prog.programName,
      benchmarkDisplay: prog.benchmarkDisplay,
      tuitionDisplay: prog.tuitionDisplay,
      whyFit: prog.strategicNote
    };

    // Stratify into Safe / Target / Reach based on realistic estimated exam score and program type
    if (prog.schoolCode === 'QSB' || prog.id === 'uit_khdl') {
      reachGroup.push(item);
    } else if (prog.schoolCode === 'QSC' || prog.benchmarkScale30Equiv >= estMid - 0.6) {
      if (prog.schoolCode === 'SPK' && prog.benchmarkScale30Equiv <= 25.0) {
        safeGroup.push(item);
      } else {
        targetGroup.push(item);
      }
    } else {
      safeGroup.push(item);
    }
  }

  const locationNames = activeRegions
    .map(r => (r === 'NAM' ? 'TP.HCM (Miền Nam)' : r === 'DBSCL' ? 'Cần Thơ (ĐBSCL)' : r === 'BAC' ? 'Hà Nội (Miền Bắc)' : 'Đà Nẵng / Huế (Miền Trung)'))
    .join(' hoặc ');

  const budgetEvaluation =
    budget >= 150
      ? `Ngân sách ${budget} triệu đồng/năm của gia đình là cực kỳ dồi dào. Học phí các trường công lập trọng điểm trong danh sách (ĐH Cần Thơ, UIT, Bách khoa, ĐH Công nghệ Kỹ thuật TP.HCM, IUH) chỉ khoảng 32 – 60 triệu/năm (tức chưa đến 15% ngân sách). Điều này giúp em hoàn toàn tự do chọn trường theo chất lượng đào tạo và định hướng nghề nghiệp mà không bị áp lực tài chính, đồng thời mở khóa các chương trình Định hướng Nhật Bản, Chất lượng cao, Chuyển tiếp Quốc tế hoặc ĐH FPT (~57,4 triệu/năm). Phần ngân sách còn lại có thể đầu tư cho chỗ ở tốt, thiết bị máy tính cấu hình cao, khóa luyện IELTS và chứng chỉ công nghệ quốc tế.`
      : budget >= 50
        ? `Ngân sách ${budget} triệu đồng/năm đáp ứng thoải mái toàn bộ các chương trình Chuẩn và phần lớn chương trình Chất lượng cao của các trường đại học công lập trọng điểm (trung bình 32 – 45 triệu/năm).`
        : `Với ngân sách ${budget} triệu đồng/năm, em nên ưu tiên các chương trình Chuẩn của trường đại học công lập (như ĐH Cần Thơ, ĐH Công nghệ Kỹ thuật TP.HCM, UIT, VKU) để tối ưu chi phí học tập.`;

  const locationComparison =
    activeRegions.includes('NAM') && activeRegions.includes('DBSCL')
      ? 'So sánh TP.HCM và Cần Thơ: Học tại TP.HCM mang lại lợi thế vượt trội về hệ sinh thái các tập đoàn công nghệ, cơ hội thực tập sớm từ năm 2–3 và các cộng đồng học thuật sôi động (rất tốt để rèn kỹ năng giao tiếp). Trong khi đó, ĐH Cần Thơ là phương án an toàn số 1 tại miền Tây với chi phí sinh hoạt dễ chịu và bằng cấp đại học trọng điểm quốc gia.'
      : `Khu vực ${locationNames} tập trung nhiều trường đại học trọng điểm với mạng lưới doanh nghiệp công nghệ và cơ hội thực tập đa dạng.`;

  const preferenceRoadmap = [
    {
      order: 1,
      targetProgram: 'ĐH Bách khoa – ĐHQG TP.HCM: Khoa học máy tính (Hệ chuẩn / Định hướng Nhật Bản / Chuyển tiếp Quốc tế)',
      tierLabel: 'Nguyện vọng 1 (Thử sức / Mục tiêu cao)',
      rationale: 'Trường kỹ thuật top 1 miền Nam, khớp tuyệt đối mật mã R–I. Hai chương trình Định hướng Nhật (78,69/100) và Chuyển tiếp Quốc tế (70,84/100) có điểm chuẩn mềm hơn hệ chuẩn và tận dụng tối đa lợi thế ngân sách.'
    },
    {
      order: 2,
      targetProgram: 'ĐH Công nghệ Thông tin – ĐHQG TP.HCM (UIT): Khoa học máy tính, Công nghệ thông tin hoặc Kỹ thuật máy tính',
      tierLabel: 'Nguyện vọng 2 (Vừa sức trọng tâm)',
      rationale: 'Trường chuyên sâu CNTT hàng đầu ĐHQG-HCM, điểm chuẩn quy đổi tương đương 25,2 – 26,6/30, rất sát với năng lực học tập khi kết hợp điểm thi ĐGNL.'
    },
    {
      order: 3,
      targetProgram: 'ĐH Công nghệ Kỹ thuật TP.HCM (HCMUTE) hoặc ĐH Công nghiệp TP.HCM (IUH): CNTT / Kỹ thuật dữ liệu / ATTT',
      tierLabel: 'Nguyện vọng 3 (Điểm tựa an toàn tại TP.HCM)',
      rationale: 'Điểm chuẩn 24,20 – 26,40/30, đào tạo thực hành cực tốt ngay tại TP.HCM, đảm bảo cơ hội học tập tại trung tâm công nghệ lớn.'
    },
    {
      order: 4,
      targetProgram: 'ĐH Cần Thơ (CTU): Công nghệ thông tin (24,78), Khoa học máy tính (23,07) hoặc Trí tuệ nhân tạo (23,04)',
      tierLabel: 'Nguyện vọng 4 (Chốt chặn chắc đậu 100%)',
      rationale: 'Điểm chuẩn thấp hơn năng lực dự kiến từ 2–4 điểm, bảo đảm chắc chắn trúng tuyển ngành yêu thích tại đại học trọng điểm quốc gia.'
    }
  ];

  const futureTimeline = [
    {
      phase: 'Giai đoạn 1: Từ nay đến kỳ thi THPT',
      title: 'Tối ưu điểm xét tuyển đa phương thức',
      actions: [
        `Giữ vững phong độ 3 môn tổ hợp mũi nhọn ${params.gradebookSummary.primaryComboCode} (${params.gradebookSummary.primaryComboName}) và giữ môn Ngữ văn ổn định trên 8.0.`,
        'Đăng ký thi Đánh giá năng lực (ĐGNL ĐHQG-HCM) từ đợt 1 và thi lấy chứng chỉ IELTS (mục tiêu 6.5+) để hưởng điểm cộng quy đổi trong phương thức xét tuyển tổng hợp Thang 100 của Bách khoa & UIT.',
        'Chốt danh sách nguyện vọng theo đúng cấu trúc 4 tầng: Thử sức (Bách khoa) ➔ Vừa sức (UIT) ➔ An toàn TP.HCM (HCMUTE/IUH) ➔ Chắc chắn (ĐH Cần Thơ).'
      ],
      expectedOutcome: `Đạt điểm thi THPT thực tế ${params.gradebookSummary.estimatedExamRange[0]} – ${params.gradebookSummary.estimatedExamRange[1]}/30 và điểm ĐGNL 850–950+/1200.`
    },
    {
      phase: 'Giai đoạn 2: Năm 1 – Năm 2 Đại học',
      title: 'Xây nền tảng Thuật toán & Mở khóa giao tiếp ESFJ',
      actions: [
        'Làm chủ cấu trúc dữ liệu, giải thuật, lập trình hướng đối tượng (C++/Python/Java) và cơ sở dữ liệu.',
        `Khắc phục điểm yếu "${barrier}": Tham gia 1 Câu lạc bộ học thuật CNTT và chủ động nhận vai trò điều phối/thuyết trình trong các đồ án môn học nhóm 3–5 người.`
      ],
      expectedOutcome: 'Vừa vững nền tảng code, vừa tự tin giao tiếp kỹ thuật và làm việc nhóm.'
    },
    {
      phase: 'Giai đoạn 3: Năm 3 – Năm 4 Đại học',
      title: 'Thực tập doanh nghiệp & Định hình vai trò chuyên môn',
      actions: [
        'Đi thực tập (Internship / OJT) tại các công ty công nghệ ở TP.HCM ở cả 2 vai trò: Kỹ sư phát triển phần mềm/dữ liệu và Business Analyst / Quản lý dự án.',
        'Hoàn thành khóa luận tốt nghiệp hoặc đồ án thực tế giải quyết bài toán doanh nghiệp, tích lũy chứng chỉ Cloud (AWS/GCP) hoặc Agile/Scrum.'
      ],
      expectedOutcome: 'Xác định rõ ngách sự nghiệp phù hợp nhất giữa Kỹ thuật chuyên sâu và Quản trị/Phân tích sản phẩm công nghệ.'
    },
    {
      phase: 'Giai đoạn 4: Sau tốt nghiệp (1 – 5 năm)',
      title: 'Tăng tốc sự nghiệp & Làm chủ vị trí kết nối Công nghệ - Con người',
      actions: [
        'Năm 1–2 sau ra trường: Làm Software Engineer, Data Engineer hoặc IT Business Analyst tại các tập đoàn công nghệ.',
        `Năm 3–5: Phát huy trọn vẹn ưu thế kép (Tư duy logic R–I + Tính cách gắn kết ${mbti.code}) để thăng tiến lên Senior BA, Product Manager, Scrum Master hoặc Solution Architect.`
      ],
      expectedOutcome: 'Mức thu nhập tăng trưởng từ 15–22 triệu/tháng (Fresher) lên 45–80+ triệu/tháng (Senior/Lead), công việc bền vững và không lo bị AI thay thế.'
    }
  ];

  const immediateActions = [
    'Đăng ký ôn và thi thử ĐGNL ĐHQG-HCM + Luyện thi IELTS sớm vì Bách khoa và UIT đều xét tuyển tổng hợp (THPT + ĐGNL + Học bạ + Điểm cộng ngoại ngữ).',
    `Rèn kỹ năng mềm từ bây giờ: Tập thuyết trình ngắn 3–5 phút trên lớp, tham gia hoạt động nhóm. Với nền tảng ${mbti.code}, giao tiếp sẽ nhanh chóng chuyển từ điểm yếu thành lợi thế cạnh tranh lớn nhất của em.`,
    'Đối chiếu lại mã ngành và đề án tuyển sinh chính thức trên website của ĐH Bách khoa TP.HCM, UIT, ĐH Công nghệ Kỹ thuật TP.HCM, IUH và ĐH Cần Thơ khi mở cổng đăng ký.'
  ];

  return {
    generatedBy: 'NEXORA 360° Career & Admissions Intelligence',
    studentName: name,
    reportDate: new Date().toLocaleDateString('vi-VN'),
    identitySection: {
      mbtiCode: mbti.code,
      mbtiTitle: mbti.title,
      mbtiExplanation: mbti.summary,
      hollandCode: top2Holland,
      hollandBreakdown,
      hollandSummary: `Mật mã nổi bật của em là ${top2Holland} (Kỹ thuật ${rScore}đ – Nghiên cứu ${iScore}đ). Nhóm này đặc biệt phù hợp với Khoa học máy tính, Kỹ thuật phần mềm, Khoa học dữ liệu, Trí tuệ nhân tạo, An toàn thông tin, Thiết kế vi mạch. Nên tránh các công việc hành chính văn thư lặp lại thuần túy.`,
      selfAssessment: {
        passion,
        strength,
        barrier
      },
      synthesisInsight
    },
    majorGroups,
    recommendedCareerRoles,
    academicSection: {
      comboCode: params.gradebookSummary.primaryComboCode,
      comboName: params.gradebookSummary.primaryComboName,
      grade12ComboScore: params.gradebookSummary.grade12ComboScore,
      estimatedExamRange: params.gradebookSummary.estimatedExamRange,
      strongestSubjectsNote: `Em mạnh nhất ở các môn: ${params.gradebookSummary.strongestSubjects.join(', ')} — đúng các môn nền tảng cốt lõi cho khối ngành Công nghệ & Máy tính.`,
      growthTrendNote: params.gradebookSummary.seniorGrowthNote,
      mandatorySubjectNote: params.gradebookSummary.weakestMandatoryNote,
      examMethodAdvice: `Hai môn tự chọn kết hợp với Toán tạo thành tổ hợp ${params.gradebookSummary.primaryComboCode} (${params.gradebookSummary.primaryComboName}) với trung bình lớp 12 đạt ${params.gradebookSummary.grade12ComboScore}/30. Vì điểm thi THPT thực tế thường thấp hơn học bạ một chút, mức điểm thi ước tính sát thực tế của em là khoảng ${params.gradebookSummary.estimatedExamRange[0]} – ${params.gradebookSummary.estimatedExamRange[1]}/30.`
    },
    budgetLocationSection: {
      annualBudgetMln: budget,
      locationNames,
      budgetEvaluation,
      locationComparison
    },
    universityTiers: {
      safeGroup,
      targetGroup,
      reachGroup,
      avoidWarnings
    },
    preferenceRoadmap,
    futureTimeline,
    immediateActions
  };
}

/**
 * Tạo Bảng Dữ Liệu Hồ Sơ Học Sinh + Bộ Hướng Dẫn Chuyên Gia Tuyển Sinh (Prompt)
 * để gửi cho DeepSeek API thực hiện phân loại & cá nhân hóa Bức tranh Toàn cảnh.
 */
export function buildDeepSeekClassificationPrompt(params: {
  studentName?: string;
  mbtiType?: string;
  riasecScores: Record<'R' | 'I' | 'A' | 'S' | 'E' | 'C', number | ''>;
  careerInterests: string;
  careerStrengths: string;
  careerWeaknesses: string;
  gradebookSummary: GradebookAnalysisSummary;
  maxTuitionMln: number;
  selectedRegions: Array<'BAC' | 'TRUNG' | 'NAM' | 'DBSCL'>;
}): { systemInstruction: string; userDossierPrompt: string } {
  const gradeTableLines = params.gradebookSummary.subjectRows
    .map(r => {
      if (r.notStudied) return `- ${r.label}: Không học`;
      const s = r.semesters;
      const vals = [s.hk1_10, s.hk2_10, s.hk1_11, s.hk2_11, s.hk1_12, s.hk2_12].map(v => (v !== null ? v : '--')).join(' | ');
      return `- ${r.label}${r.isElective ? ' (Môn tự chọn)' : ''}: [${vals}] -> TB 6 kỳ: ${r.avg6Semesters ?? '--'} | TB Lớp 12: ${r.avgGrade12 ?? '--'} (${r.trendLabel})`;
    })
    .join('\n');

  const regionText = params.selectedRegions
    .map(r => (r === 'NAM' ? 'TP.HCM' : r === 'DBSCL' ? 'Cần Thơ (ĐBSCL)' : r === 'BAC' ? 'Hà Nội' : 'Đà Nẵng / Huế'))
    .join(' hoặc ');

  const systemInstruction = `Bạn là Hệ thống AI Chuyên gia Phân loại Hướng nghiệp & Chiến lược Tuyển sinh Đại học Việt Nam (NEXORA 2026-2027).
NHIỆM VỤ CỦA BẠN:
Nhận Bảng Hồ sơ Toàn diện của học sinh và thực hiện phân loại, đối chiếu theo 5 nguyên tắc khoa học nghiêm ngặt:
1. GIAO THOA TÍNH CÁCH (MBTI × HOLLAND RIASEC):
   - Giải thích rõ đặc điểm nhóm MBTI của học sinh.
   - Nếu MBTI thiên về con người/làm việc nhóm (như ESFJ, ENFJ...) mà Holland lại cao ở Kỹ thuật - Nghiên cứu (R - I), hãy ưu tiên chọn NGÀNH theo Holland + Đam mê + Điểm số (ví dụ: Khoa học máy tính, CNTT), rồi dùng MBTI để định vị VAI TRÒ trong ngành (ví dụ: Business Analyst, IT Project Manager/Scrum Master, Solution Engineer, QA/Tester) thay vì chỉ ngồi code cô lập một mình.
   - Phân tích điểm yếu (như giao tiếp) không phải rào cản cố định và chỉ rõ cách rèn luyện qua CLB, đồ án nhóm.
2. QUY ĐỔI ĐIỂM HỌC BẠ 6 HỌC KỲ SANG ĐIỂM THI THỰC TẾ:
   - Từ điểm TB lớp 12 của tổ hợp chính (ghép từ Toán/Văn + 2 môn tự chọn), hãy ước tính điểm thi tốt nghiệp THPT thực tế thấp hơn học bạ khoảng 0.6 – 2.5 điểm (ví dụ học bạ 28.1/30 -> điểm thi thực tế khoảng 25.5 – 27.5/30).
   - Khuyên học sinh kết hợp thi ĐGNL (ĐHQG-HCM / ĐHQG-HN) và chứng chỉ IELTS vì nhiều trường xét tuyển tổng hợp Thang 100.
3. PHÂN TẦNG TRƯỜNG & CHƯƠNG TRÌNH ĐÀO TẠO THÀNH 4 NHÓM RÕ RÀNG:
   - Nhóm An toàn (khả năng đậu rất cao): ví dụ ĐH Cần Thơ (CNTT 24.78, KHMT 23.07, AI 23.04, CNTT CLC 20.25), ĐH Công nghệ Kỹ thuật TP.HCM (ATTT 24.20, Kỹ thuật dữ liệu 24.75, CNTT 26.40), ĐH Công nghiệp TP.HCM (IUH 17-26đ).
   - Nhóm Vừa sức (cần cố gắng & có điểm ĐGNL tốt): ví dụ ĐH CNTT - ĐHQG TP.HCM (UIT: Kỹ thuật phần mềm 76/100 ~22.8/30, CNTT 84.2/100 ~25.26/30, Kỹ thuật máy tính 84/100 ~25.2/30, KHMT 88.5/100, ATTT 88.7/100).
   - Nhóm Thử sức (mục tiêu cao & chương trình ngách chiến lược): ví dụ ĐH Bách khoa ĐHQG-HCM (KHMT chuẩn 84.23/100, KHMT Định hướng Nhật Bản 78.69/100, KHMT Chuyển tiếp Quốc tế Úc/NZ 70.84/100) và UIT Khoa học dữ liệu (91.7/100).
   - Nhóm Nên tránh / Vượt quá khả năng thông thường: cảnh báo các ngành 29-30/30 tuyệt đối (như Trí tuệ nhân tạo UIT 100/100 tức 30/30, hoặc KHMT Tiên tiến ĐH KHTN 29.32/30, AI ĐH KHTN 28.68/30).
4. PHÂN TÍCH NGÂN SÁCH & ĐỊA ĐIỂM:
   - Đối chiếu học phí thực tế (trường công 32-60 triệu/năm, ĐH FPT ~57.4 triệu/năm) với ngân sách gia đình và so sánh ưu thế từng địa điểm (ví dụ TP.HCM nhiều công ty công nghệ & cơ hội thực tập vs Cần Thơ chi phí thấp, gần nhà).
5. TRẢ VỀ JSON HỢP LỆ để hệ thống hiển thị Bức tranh Toàn cảnh cho học sinh và phụ huynh.`;

  const userDossierPrompt = `BẢNG DỮ LIỆU HỒ SƠ HỌC SINH CẦN PHÂN LOẠI & LẬP BÁO CÁO BỨC TRANH TOÀN CẢNH:
- Họ và tên học sinh: ${params.studentName || 'Diệp Trọng Khang'}
- Kết quả trắc nghiệm tính cách MBTI: ${params.mbtiType || 'ESFJ'}
- I. Kết quả Mô hình mật mã Holland (RIASEC):
  + Kỹ thuật – Realistic (R): ${params.riasecScores.R || 0}
  + Nghiên cứu – Investigative (I): ${params.riasecScores.I || 0}
  + Nghệ thuật – Artistic (A): ${params.riasecScores.A || 0}
  + Xã hội – Social (S): ${params.riasecScores.S || 0}
  + Quản lý – Enterprising (E): ${params.riasecScores.E || 0}
  + Nghiệp vụ – Conventional (C): ${params.riasecScores.C || 0}
- II. Đánh giá về bản thân:
  1. Sở thích & Đam mê: ${params.careerInterests || 'Khoa học máy tính'}
  2. Năng lực & Thế mạnh: ${params.careerStrengths || 'Tư duy logic'}
  3. Điểm yếu & Rào cản: ${params.careerWeaknesses || 'Khả năng giao tiếp'}
- III. Bảng điểm 6 học kỳ (HK1-L10 | HK2-L10 | HK1-L11 | HK2-L11 | HK1-L12 | HK2-L12):
${gradeTableLines}
  + Tổ hợp mũi nhọn từ 2 môn tự chọn: ${params.gradebookSummary.primaryComboCode} (${params.gradebookSummary.primaryComboName})
  + Điểm TB lớp 12 tổ hợp ${params.gradebookSummary.primaryComboCode}: ${params.gradebookSummary.grade12ComboScore}/30
  + Ước tính điểm thi THPT thực tế: ${params.gradebookSummary.estimatedExamRange[0]} – ${params.gradebookSummary.estimatedExamRange[1]}/30
- IV. Ngân sách 1 năm học: ${params.maxTuitionMln} triệu VNĐ/năm
- V. Địa điểm học dự kiến: ${regionText}

Hãy phân tích sâu sắc và trả về JSON theo cấu trúc:
{
  "synthesisInsight": "Nhận định giao thoa giữa MBTI, Holland, đam mê, điểm yếu và định hướng vai trò trong ngành (3-5 câu sâu sắc)",
  "budgetEvaluation": "Đánh giá ngân sách ${params.maxTuitionMln} triệu/năm so với học phí các trường công lập và chương trình CLC/Quốc tế",
  "locationComparison": "So sánh lợi thế môi trường học tập và thực tập tại ${regionText}",
  "examMethodAdvice": "Nhận xét điểm học bạ lớp 12, điểm thi ước tính thực tế và lời khuyên thi ĐGNL + IELTS",
  "immediateActions": ["Việc cần làm ngay 1", "Việc cần làm ngay 2", "Việc cần làm ngay 3"]
}`;

  return { systemInstruction, userDossierPrompt };
}

// ============================================================================
// 5. BÀI KIỂM TRA ĐO LƯỜNG & PHÂN BIỆT 4 TRỤC TÍNH CÁCH MBTI (12 CÂU HỎI CHUẨN)
// ============================================================================

export interface MbtiDichotomyAxis {
  axisId: 'EI' | 'SN' | 'TF' | 'JP';
  axisTitle: string;
  questionFocus: string;
  poleA: { code: 'E' | 'S' | 'T' | 'J'; name: string; desc: string };
  poleB: { code: 'I' | 'N' | 'F' | 'P'; name: string; desc: string };
}

export const MBTI_DICHOTOMY_AXES: MbtiDichotomyAxis[] = [
  {
    axisId: 'EI',
    axisTitle: 'Trục 1: Xu hướng Năng lượng (E ⟷ I)',
    questionFocus: 'Em nạp năng lượng và tương tác với thế giới xung quanh như thế nào?',
    poleA: {
      code: 'E',
      name: 'E – Hướng ngoại (Extraversion)',
      desc: 'Hào hứng khi trao đổi nhóm, thích môi trường sôi nổi, dễ bắt chuyện và nạp năng lượng từ tương tác với mọi người.'
    },
    poleB: {
      code: 'I',
      name: 'I – Hướng nội (Introversion)',
      desc: 'Tập trung sâu nhất khi làm việc độc lập, suy nghĩ kỹ trước khi nói, nạp năng lượng từ không gian yên tĩnh riêng tư.'
    }
  },
  {
    axisId: 'SN',
    axisTitle: 'Trục 2: Cách Tiếp nhận Thông tin (S ⟷ N)',
    questionFocus: 'Khi học một kiến thức mới, em chú ý vào điều gì trước tiên?',
    poleA: {
      code: 'S',
      name: 'S – Thực tế / Giác quan (Sensing)',
      desc: 'Tin vào dữ kiện cụ thể, ví dụ thực hành rõ ràng, làm từng bước chắc chắn và áp dụng được ngay vào thực tế.'
    },
    poleB: {
      code: 'N',
      name: 'N – Trực giác / Tổng thể (iNtuition)',
      desc: 'Thích nhìn bức tranh toàn cảnh, quy luật ngầm, các ý tưởng sáng tạo mới lạ và xu hướng tương lai.'
    }
  },
  {
    axisId: 'TF',
    axisTitle: 'Trục 3: Cách Ra Quyết định (T ⟷ F)',
    questionFocus: 'Khi phải đưa ra lựa chọn hoặc giải quyết bất đồng trong nhóm, em ưu tiên điều gì?',
    poleA: {
      code: 'T',
      name: 'T – Lý trí / Logic (Thinking)',
      desc: 'Đặt tính khách quan, đúng-sai, hiệu quả công việc và lập luận logic lên trên hết.'
    },
    poleB: {
      code: 'F',
      name: 'F – Cảm xúc / Con người (Feeling)',
      desc: 'Coi trọng sự hòa hợp của tập thể, cảm nhận của đồng đội, sự thấu cảm và giá trị nhân văn.'
    }
  },
  {
    axisId: 'JP',
    axisTitle: 'Trục 4: Phong cách Hành động & Tổ chức (J ⟷ P)',
    questionFocus: 'Em tổ chức việc học tập và đối diện với thời hạn (deadline) như thế nào?',
    poleA: {
      code: 'J',
      name: 'J – Nguyên tắc / Kế hoạch (Judging)',
      desc: 'Thích lập thời gian biểu rõ ràng, chốt kế hoạch sớm, hoàn thành từng mục có trật tự để không bị bị động.'
    },
    poleB: {
      code: 'P',
      name: 'P – Linh hoạt / Tự do (Perceiving)',
      desc: 'Thích để mở nhiều phương án, ứng biến linh hoạt theo tình huống và thường bùng nổ ý tưởng khi sát hạn.'
    }
  }
];

export interface MbtiAssessmentQuestion {
  id: number;
  axisId: 'EI' | 'SN' | 'TF' | 'JP';
  scenario: string;
  optionA: { pole: 'E' | 'S' | 'T' | 'J'; text: string };
  optionB: { pole: 'I' | 'N' | 'F' | 'P'; text: string };
}

export const MBTI_ASSESSMENT_QUESTIONS_12: MbtiAssessmentQuestion[] = [
  // Trục 1: E vs I (3 câu)
  {
    id: 1,
    axisId: 'EI',
    scenario: 'Câu 1/12 (Năng lượng): Khi bắt đầu một dự án hoặc bài tập lớn ở trường, em thường thích cách nào hơn?',
    optionA: { pole: 'E', text: 'Thảo luận ngay với nhóm bạn để cùng lên ý tưởng và chia việc sôi nổi.' },
    optionB: { pole: 'I', text: 'Tự đọc tài liệu và suy nghĩ độc lập một mình trước rồi mới trao đổi.' }
  },
  {
    id: 2,
    axisId: 'EI',
    scenario: 'Câu 2/12 (Năng lượng): Sau một tuần học tập và thi cử căng thẳng, cách nào giúp em hồi phục năng lượng tốt nhất?',
    optionA: { pole: 'E', text: 'Đi chơi, gặp gỡ bạn bè, tham gia câu lạc bộ hoặc hoạt động tập thể đông vui.' },
    optionB: { pole: 'I', text: 'Ở trong không gian riêng yên tĩnh để chơi game, đọc sách, nghe nhạc hoặccode một mình.' }
  },
  {
    id: 3,
    axisId: 'EI',
    scenario: 'Câu 3/12 (Năng lượng): Trong một lớp học hoặc câu lạc bộ mới, em thường là người:',
    optionA: { pole: 'E', text: 'Dễ dàng làm quen, kết nối mọi người và tạo không khí gắn kết trong nhóm.' },
    optionB: { pole: 'I', text: 'Quan sát kỹ, chỉ trò chuyện sâu với một vài người bạn thực sự hợp gu.' }
  },

  // Trục 2: S vs N (3 câu)
  {
    id: 4,
    axisId: 'SN',
    scenario: 'Câu 4/12 (Tiếp nhận thông tin): Khi thầy cô giảng một kiến thức mới (như lập trình hoặc vật lý), em dễ hiểu nhất khi:',
    optionA: { pole: 'S', text: 'Có hướng dẫn từng bước rõ ràng, ví dụ thực tế cụ thể và bài tập áp dụng ngay.' },
    optionB: { pole: 'N', text: 'Hiểu được nguyên lý tổng quát, ý tưởng đột phá và khả năng mở rộng trong tương lai.' }
  },
  {
    id: 5,
    axisId: 'SN',
    scenario: 'Câu 5/12 (Tiếp nhận thông tin): Khi làm việc với dữ liệu hoặc bài tập, điểm mạnh tự nhiên của em là:',
    optionA: { pole: 'S', text: 'Chú ý tới các chi tiết thực tế, số liệu cụ thể và kinh nghiệm đã được kiểm chứng.' },
    optionB: { pole: 'N', text: 'Liên tưởng nhanh giữa các khái niệm trừu tượng và nghĩ ra cách giải mới lạ.' }
  },
  {
    id: 6,
    axisId: 'SN',
    scenario: 'Câu 6/12 (Tiếp nhận thông tin): Khi hình dung về công việc tương lai, điều gì hấp dẫn em hơn?',
    optionA: { pole: 'S', text: 'Một công việc rõ ràng về quy trình, tạo ra sản phẩm hữu hình phục vụ đời sống thực tế.' },
    optionB: { pole: 'N', text: 'Một công việc nghiên cứu xu hướng mới, sáng tạo mô hình hoặc công nghệ chưa từng có.' }
  },

  // Trục 3: T vs F (3 câu)
  {
    id: 7,
    axisId: 'TF',
    scenario: 'Câu 7/12 (Ra quyết định): Khi hai thành viên trong nhóm làm đồ án có ý kiến trái ngược nhau, em thường:',
    optionA: { pole: 'T', text: 'Phân tích thẳng thắn xem phương án nào đúng logic và hiệu quả kỹ thuật cao hơn.' },
    optionB: { pole: 'F', text: 'Tìm cách dung hòa để cả hai đều thoải mái, giữ sự đoàn kết và không ai bị tổn thương.' }
  },
  {
    id: 8,
    axisId: 'TF',
    scenario: 'Câu 8/12 (Ra quyết định): Khi một người bạn gặp khó khăn trong học tập và tâm sự với em, phản ứng đầu tiên của em là:',
    optionA: { pole: 'T', text: 'Chỉ ngay nguyên nhân sai ở đâu và vạch ra các bước logic để sửa lỗi đó.' },
    optionB: { pole: 'F', text: 'Lắng nghe, động viên và chia sẻ cảm xúc để bạn yên tâm trước rồi mới cùng tìm cách.' }
  },
  {
    id: 9,
    axisId: 'TF',
    scenario: 'Câu 9/12 (Ra quyết định): Em cảm thấy tự hào nhất khi mọi người nhận xét mình là người:',
    optionA: { pole: 'T', text: 'Sắc bén, khách quan, tư duy logic chặt chẽ và giải quyết bài toán khó rất giỏi.' },
    optionB: { pole: 'F', text: 'Chu đáo, ấm áp, luôn quan tâm hỗ trợ đồng đội và là chỗ dựa tin cậy của tập thể.' }
  },

  // Trục 4: J vs P (3 câu)
  {
    id: 10,
    axisId: 'JP',
    scenario: 'Câu 10/12 (Phong cách tổ chức): Khi có kỳ thi quan trọng hoặc hạn nộp đồ án sau 3 tuần nữa, em thường:',
    optionA: { pole: 'J', text: 'Lên lịch chia nhỏ từng tuần, làm xong sớm để kiểm tra lại cho thật yên tâm.' },
    optionB: { pole: 'P', text: 'Tìm hiểu linh hoạt theo hứng thú và thường tập trung cao độ nhất ở giai đoạn nước rút.' }
  },
  {
    id: 11,
    axisId: 'JP',
    scenario: 'Câu 11/12 (Phong cách tổ chức): Trong môi trường học tập và làm việc nhóm, em thích nhất khi:',
    optionA: { pole: 'J', text: 'Mọi người được phân công vai trò rõ ràng, có quy định và kế hoạch ổn định ngay từ đầu.' },
    optionB: { pole: 'P', text: 'Không bị gò bó quy trình cố định, tự do thay đổi cách làm miễn là đạt kết quả.' }
  },
  {
    id: 12,
    axisId: 'JP',
    scenario: 'Câu 12/12 (Phong cách tổ chức): Bàn học hoặc thư mục máy tính của em thường ở trạng thái nào?',
    optionA: { pole: 'J', text: 'Được phân loại theo thứ tự rõ ràng, cái gì ra cái đó để cần là lấy được ngay.' },
    optionB: { pole: 'P', text: 'Để linh hoạt theo tiện ích cá nhân, đôi khi hơi ngẫu hứng nhưng mình vẫn biết đồ ở đâu.' }
  }
];

export function evaluateMbtiAssessment(answers: Record<number, 'A' | 'B'>): {
  code: string;
  axesSummary: Array<{
    axisId: 'EI' | 'SN' | 'TF' | 'JP';
    winnerCode: string;
    percentA: number;
    percentB: number;
  }>;
} {
  const counts: Record<'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P', number> = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0
  };

  for (const q of MBTI_ASSESSMENT_QUESTIONS_12) {
    const ans = answers[q.id];
    if (ans === 'A') counts[q.optionA.pole]++;
    else if (ans === 'B') counts[q.optionB.pole]++;
  }

  const computeAxis = (
    axisId: 'EI' | 'SN' | 'TF' | 'JP',
    cA: 'E' | 'S' | 'T' | 'J',
    cB: 'I' | 'N' | 'F' | 'P'
  ) => {
    const a = counts[cA];
    const b = counts[cB];
    const total = a + b || 1;
    const pA = Math.round((a / total) * 100);
    const pB = 100 - pA;
    const winnerCode = a >= b ? cA : cB;
    return { axisId, winnerCode, percentA: pA, percentB: pB };
  };

  const ei = computeAxis('EI', 'E', 'I');
  const sn = computeAxis('SN', 'S', 'N');
  const tf = computeAxis('TF', 'T', 'F');
  const jp = computeAxis('JP', 'J', 'P');

  return {
    code: `${ei.winnerCode}${sn.winnerCode}${tf.winnerCode}${jp.winnerCode}`,
    axesSummary: [ei, sn, tf, jp]
  };
}

