// Structured content for the SEO / conversion pages (EN + VI).

export const IMPACT_FACTS = {
  en: [
    { value: '7+', label: 'years experience' },
    { value: '50k+', label: 'daily transactions' },
    { value: '99.8%', label: 'payment success rate' },
    { value: '<200ms', label: 'API response time' },
  ],
  vi: [
    { value: '7+', label: 'năm kinh nghiệm' },
    { value: '50k+', label: 'giao dịch mỗi ngày' },
    { value: '99.8%', label: 'tỷ lệ thanh toán thành công' },
    { value: '<200ms', label: 'thời gian phản hồi API' },
  ],
}

export const SERVICES_PAGE = {
  en: {
    metaTitle: 'Services — Laravel, Vue & AWS engineering | Tung Nguyen',
    metaDescription:
      'Productized engineering services by Tung Nguyen: Laravel/PHP APIs, Vue interfaces, AI integrations and AWS cost & performance reviews. Fixed scope, clear handover.',
    eyebrow: 'Work with me',
    title: 'Senior engineering, packaged for outcomes',
    intro:
      'I help teams ship reliable web platforms faster — from Laravel APIs and Vue interfaces to AI-augmented delivery and lean AWS infrastructure. Fixed scope, clear milestones, production-ready handover.',
    ctaCall: 'Book a 15-min intro call',
    ctaProposal: 'Request a proposal',
    packagesTitle: 'Ways I can help',
    packages: [
      {
        slug: 'laravel-api',
        icon: 'fab fa-laravel',
        title: 'Laravel API & backend build',
        tagline: 'Design and ship a clean, tested REST API or microservice platform.',
        features: [
          'Domain model, schema design and Laravel 10/11 implementation',
          'Auth (JWT/Sanctum), admin CRUD, file storage (S3/MinIO) and queues',
          'API docs, automated tests and deploy scripts',
        ],
        bestFor: 'Startups and teams launching a new product or rescuing a legacy API.',
        engagement: 'Fixed-scope project or weekly sprint',
        cta: 'Scope my API',
      },
      {
        slug: 'vue-frontend',
        icon: 'fab fa-vuejs',
        title: 'Vue 3 interface & design-system build',
        tagline: 'Fast, accessible, themeable interfaces that make your product feel premium.',
        features: [
          'Vue 3 + Vite architecture, reusable components and theming',
          'Data tables, charts, dashboards, forms with validation and states',
          'Responsive, accessible, i18n and performance tuning',
        ],
        bestFor: 'Products that need a polished front end or a modern rebuild of an old UI.',
        engagement: 'Fixed-scope UI sprint or ongoing retainer',
        cta: 'Plan my UI',
      },
      {
        slug: 'ai-integration',
        icon: 'fas fa-robot',
        title: 'AI integration & workflow automation',
        tagline: 'Practical AI features and internal tools — not demos that die in production.',
        features: [
          'LLM API integration with provider fallback, caching and rate limits',
          'Prompt workflows and custom tools for coding, content and ops teams',
          'AI-augmented delivery playbook for your engineering team',
        ],
        bestFor: 'Teams that want measurable productivity gains from AI.',
        engagement: '2–4 week pilot, then optional retainer',
        cta: 'Explore AI integration',
      },
      {
        slug: 'aws-review',
        icon: 'fab fa-aws',
        title: 'AWS cost & performance review',
        tagline: 'Cut spend and latency without adding operational pain.',
        features: [
          'Architecture review: S3 + CloudFront + Lambda + DynamoDB patterns',
          'Cost audit with concrete right-sizing and caching wins',
          'CI/CD, security headers, monitoring and handover notes',
        ],
        bestFor: 'Teams with a growing AWS bill or sluggish static/platform delivery.',
        engagement: 'Fixed-fee audit with optional implementation',
        cta: 'Book an AWS review',
      },
    ],
    processTitle: 'How an engagement runs',
    process: [
      { step: '01', title: 'Intro call', desc: '15 minutes to understand the product, constraints and timeline.' },
      { step: '02', title: 'Scope & quote', desc: 'A short proposal with deliverables, milestones and a fixed price.' },
      { step: '03', title: 'Build in iterations', desc: 'Weekly demos, visible progress and tests as we go.' },
      { step: '04', title: 'Handover', desc: 'Docs, deploy scripts, walkthrough and optional support.' },
    ],
    faqTitle: 'Common questions',
    faq: [
      { q: 'How do we communicate?', a: 'Async by default (email + Loom/Notion), with weekly check-ins in English or Vietnamese.' },
      { q: 'Do you work with existing teams?', a: 'Yes — I can embed with your engineers, review PRs and pair on architecture.' },
      { q: 'What happens after handover?', a: 'You get docs, deploy scripts and a walkthrough. Optional retainer keeps me available for iterations and support.' },
    ],
    ctaTitle: 'Ready to turn an idea into a shipped product?',
    ctaText: 'Tell me about your project, timeline and what success looks like. I reply within one business day.',
  },
  vi: {
    metaTitle: 'Dịch vụ — Laravel, Vue & AWS | Tung Nguyen',
    metaDescription:
      'Dịch vụ kỹ thuật của Tung Nguyen: phát triển API Laravel/PHP, giao diện Vue, tích hợp AI và đánh giá hiệu năng/chi phí AWS. Phạm vi rõ ràng, bàn giao gọn gàng.',
    eyebrow: 'Hợp tác cùng tôi',
    title: 'Kỹ thuật cấp cao, đóng gói theo kết quả',
    intro:
      'Tôi giúp đội ngũ đưa nền tảng web lên production nhanh và ổn định hơn — từ API Laravel, giao diện Vue đến tích hợp AI và hạ tầng AWS tinh gọn. Phạm vi rõ ràng, mốc bàn giao rõ ràng, sẵn sàng chạy thật.',
    ctaCall: 'Đặt lịch trao đổi 15 phút',
    ctaProposal: 'Nhận đề xuất',
    packagesTitle: 'Tôi có thể hỗ trợ gì',
    packages: [
      {
        slug: 'laravel-api',
        icon: 'fab fa-laravel',
        title: 'Xây dựng API & backend Laravel',
        tagline: 'Thiết kế và triển khai REST API hoặc nền tảng microservice sạch, có test.',
        features: [
          'Mô hình miền, thiết kế schema và triển khai Laravel 10/11',
          'Auth (JWT/Sanctum), admin CRUD, lưu file (S3/MinIO) và queue',
          'Tài liệu API, test tự động và script deploy',
        ],
        bestFor: 'Startup hoặc đội ngũ ra mắt sản phẩm mới, hoặc cần cứu API cũ.',
        engagement: 'Dự án trọn gói hoặc sprint theo tuần',
        cta: 'Trao đổi về API',
      },
      {
        slug: 'vue-frontend',
        icon: 'fab fa-vuejs',
        title: 'Giao diện Vue 3 & design system',
        tagline: 'Giao diện nhanh, dễ tiếp cận, đổi theme linh hoạt, khiến sản phẩm trông cao cấp.',
        features: [
          'Kiến trúc Vue 3 + Vite, component tái sử dụng và hệ thống theme',
          'Bảng dữ liệu, biểu đồ, dashboard, form validation và trạng thái',
          'Responsive, accessibility, đa ngôn ngữ và tối ưu hiệu năng',
        ],
        bestFor: 'Sản phẩm cần giao diện chỉn chu hoặc làm mới UI cũ.',
        engagement: 'Sprint giao diện trọn gói hoặc retainer dài hạn',
        cta: 'Lên kế hoạch UI',
      },
      {
        slug: 'ai-integration',
        icon: 'fas fa-robot',
        title: 'Tích hợp AI & tự động hoá quy trình',
        tagline: 'Tính năng AI thực dụng và công cụ nội bộ — không phải demo chết trong production.',
        features: [
          'Tích hợp LLM API với fallback đa nhà cung cấp, cache và rate limit',
          'Prompt workflow và công cụ tự xây cho đội coding, content, vận hành',
          'Playbook đưa AI vào quy trình phát triển của đội ngũ',
        ],
        bestFor: 'Đội ngũ muốn tăng năng suất thực chất bằng AI.',
        engagement: 'Pilot 2–4 tuần, sau đó retainer tuỳ chọn',
        cta: 'Tìm hiểu tích hợp AI',
      },
      {
        slug: 'aws-review',
        icon: 'fab fa-aws',
        title: 'Đánh giá chi phí & hiệu năng AWS',
        tagline: 'Giảm chi phí và độ trễ mà không thêm gánh nặng vận hành.',
        features: [
          'Rà soát kiến trúc: S3 + CloudFront + Lambda + DynamoDB',
          'Audit chi phí với các phương án tối ưu cụ thể',
          'CI/CD, security headers, monitoring và tài liệu bàn giao',
        ],
        bestFor: 'Đội ngũ có hoá đơn AWS tăng hoặc hệ thống phân phối chậm.',
        engagement: 'Audit trọn gói, tuỳ chọn triển khai tiếp',
        cta: 'Đặt lịch đánh giá AWS',
      },
    ],
    processTitle: 'Một dự án diễn ra thế nào',
    process: [
      { step: '01', title: 'Trao đổi nhanh', desc: '15 phút để hiểu sản phẩm, ràng buộc và thời gian.' },
      { step: '02', title: 'Phạm vi & báo giá', desc: 'Đề xuất ngắn gọn với hạng mục, mốc và giá cố định.' },
      { step: '03', title: 'Triển khai theo vòng lặp', desc: 'Demo hằng tuần, tiến độ rõ ràng và test trong quá trình làm.' },
      { step: '04', title: 'Bàn giao', desc: 'Tài liệu, script deploy, hướng dẫn và hỗ trợ nếu cần.' },
    ],
    faqTitle: 'Câu hỏi thường gặp',
    faq: [
      { q: 'Chúng ta trao đổi thế nào?', a: 'Bất đồng bộ là mặc định (email + Loom/Notion), họp tiến độ mỗi tuần bằng tiếng Anh hoặc tiếng Việt.' },
      { q: 'Bạn có làm việc cùng đội ngũ sẵn có không?', a: 'Có — tôi có thể hoà nhập vào đội kỹ thuật, review PR và cùng thiết kế kiến trúc.' },
      { q: 'Sau bàn giao thì thế nào?', a: 'Bạn nhận tài liệu, script deploy và buổi hướng dẫn. Retainer tuỳ chọn giúp tôi đồng hành tiếp khi cần.' },
    ],
    ctaTitle: 'Sẵn sàng biến ý tưởng thành sản phẩm?',
    ctaText: 'Kể cho tôi về dự án, thời gian và kỳ vọng của bạn. Tôi phản hồi trong vòng một ngày làm việc.',
  },
}

export const HIRE_ROLES = [
  {
    slug: 'laravel-developer-vietnam',
    en: {
      metaTitle: 'Hire a Senior Laravel Developer in Vietnam (Remote/Hybrid) | Tung Nguyen',
      metaDescription: 'Hire Tung Nguyen — Senior Laravel / PHP developer and solution architect in Vietnam with 7+ years, fintech & enterprise experience. Remote or hybrid, English & Vietnamese.',
      eyebrow: 'Hiring?',
      title: 'Hire a Senior Laravel Developer in Vietnam',
      intro: 'I help teams build secure, scalable Laravel platforms — from payment gateways processing 50,000+ daily transactions to enterprise OMS and marketplace systems. Remote-friendly from Ho Chi Minh City.',
      bullets: [
        '7+ years with PHP, Laravel and MySQL, including fintech payment gateways and multi-bank integrations.',
        'Solution Architect / Technical Leader experience: microservices, 10+ external vendors, 30% fewer forecast man-hours.',
        'Currently AI-augmented daily with GitHub Copilot, Cursor and Claude Code — shipping faster with strong review discipline.',
      ],
    },
    vi: {
      metaTitle: 'Tuyển Senior Laravel Developer tại Việt Nam (Remote/Hybrid) | Tung Nguyen',
      metaDescription: 'Tuyển Tung Nguyen — Senior Laravel/PHP developer & kiến trúc sư giải pháp tại Việt Nam, hơn 7 năm kinh nghiệm fintech và enterprise. Remote hoặc hybrid, tiếng Anh & Việt.',
      eyebrow: 'Đang tuyển dụng?',
      title: 'Tuyển Senior Laravel Developer tại Việt Nam',
      intro: 'Tôi giúp đội ngũ xây nền tảng Laravel bảo mật, dễ mở rộng — từ cổng thanh toán 50.000+ giao dịch/ngày đến hệ thống OMS và sàn TMĐT doanh nghiệp. Sẵn sàng remote từ TP. Hồ Chí Minh.',
      bullets: [
        'Hơn 7 năm PHP, Laravel và MySQL, gồm cổng thanh toán fintech và tích hợp đa ngân hàng.',
        'Kinh nghiệm Solution Architect / Technical Leader: microservice, điều phối 10+ đối tác, giảm 30% giờ công dự kiến.',
        'Sử dụng AI mỗi ngày với GitHub Copilot, Cursor và Claude Code — ship nhanh hơn nhưng vẫn review kỹ.',
      ],
    },
  },
  {
    slug: 'php-solution-architect',
    en: {
      metaTitle: 'Hire a PHP Solution Architect & Technical Leader in Vietnam | Tung Nguyen',
      metaDescription: 'Hire a hands-on PHP solution architect in Vietnam: microservice platforms, OMS, marketplace and payment systems, vendor leadership and AI-augmented delivery.',
      eyebrow: 'Hiring?',
      title: 'Hire a PHP Solution Architect & Technical Leader',
      intro: 'I bridge business goals and engineering execution: designing service boundaries, guiding teams and vendors, and staying hands-on to make sure architecture survives production.',
      bullets: [
        'Led a microservice platform as Solution Architect / Technical Leader at Mitsui & Co., cutting forecast man-hours by 30%.',
        'Built social network, marketplace and OMS platforms; reduced repetitive task time and cost by 70%.',
        'Comfortable owning architecture, delivery, code review and AI-augmented engineering practices.',
      ],
    },
    vi: {
      metaTitle: 'Tuyển PHP Solution Architect & Technical Leader tại Việt Nam | Tung Nguyen',
      metaDescription: 'Tuyển kiến trúc sư giải pháp PHP thực chiến tại Việt Nam: nền tảng microservice, OMS, sàn TMĐT, thanh toán, điều phối vendor và phát triển cùng AI.',
      eyebrow: 'Đang tuyển dụng?',
      title: 'Tuyển PHP Solution Architect & Technical Leader',
      intro: 'Tôi kết nối mục tiêu kinh doanh với triển khai kỹ thuật: thiết kế ranh giới dịch vụ, dẫn dắt đội ngũ và vendor, đồng thời trực tiếp viết code để kiến trúc chạy được trong production.',
      bullets: [
        'Dẫn dắt nền tảng microservice với vai trò Solution Architect / Technical Leader tại Mitsui & Co., tiết kiệm 30% giờ công dự kiến.',
        'Xây dựng nền tảng mạng xã hội, sàn TMĐT và OMS; giảm hơn 70% thời gian và chi phí tác vụ lặp.',
        'Đảm nhiệm kiến trúc, triển khai, code review và thực hành phát triển tăng tốc cùng AI.',
      ],
    },
  },
  {
    slug: 'ai-augmented-developer',
    en: {
      metaTitle: 'Hire an AI-Augmented Full-Stack Developer in Vietnam | Tung Nguyen',
      metaDescription: 'Hire an AI-augmented full-stack developer who ships faster with Copilot, Cursor and Claude Code — custom AI tools, prompt workflows and production-ready PHP/Vue/AWS systems.',
      eyebrow: 'Hiring?',
      title: 'Hire an AI-Augmented Full-Stack Developer',
      intro: 'I combine 7+ years of production engineering with an AI-first workflow: faster discovery, implementation and documentation without sacrificing architecture or code quality.',
      bullets: [
        'Daily hands-on use of GitHub Copilot, Cursor and Claude Code across code, tests and reviews.',
        'Builds custom AI tools and prompt-optimised pipelines to remove repetitive delivery work.',
        'AI-assisted reviews validated against tests and real runtime behaviour — not blind copy-paste.',
      ],
    },
    vi: {
      metaTitle: 'Tuyển AI-Augmented Full-Stack Developer tại Việt Nam | Tung Nguyen',
      metaDescription: 'Tuyển full-stack developer tăng tốc cùng AI, thành thạo Copilot, Cursor, Claude Code — tự xây công cụ AI, prompt workflow và hệ thống PHP/Vue/AWS sẵn sàng production.',
      eyebrow: 'Đang tuyển dụng?',
      title: 'Tuyển AI-Augmented Full-Stack Developer',
      intro: 'Tôi kết hợp hơn 7 năm kinh nghiệm production với quy trình AI-first: khám phá nhanh hơn, triển khai và tài liệu hoá nhanh hơn mà không đánh đổi kiến trúc hay chất lượng code.',
      bullets: [
        'Sử dụng GitHub Copilot, Cursor và Claude Code hằng ngày cho code, test và review.',
        'Tự xây công cụ AI và pipeline tối ưu prompt để loại bỏ công việc lặp trong quy trình.',
        'Review có AI hỗ trợ nhưng luôn kiểm chứng bằng test và hành vi runtime thực tế.',
      ],
    },
  },
]

export const HIRE_SHARED = {
  en: {
    quickFactsTitle: 'Quick facts',
    facts: [
      { label: 'Location', value: 'Ho Chi Minh City, Vietnam (UTC+7)' },
      { label: 'Work mode', value: 'Remote / hybrid — open to relocation' },
      { label: 'Languages', value: 'Vietnamese (native), English (TOEIC 804)' },
      { label: 'Availability', value: 'Open to senior roles & freelance' },
    ],
    whyTitle: 'Why teams hire me',
    experienceTitle: 'Experience snapshot',
    rolesTitle: 'More hiring pages',
    ctaCall: 'Book a 15-min call',
    ctaCv: 'Download CV (PDF)',
    ctaResume: 'View ATS resume',
    ctaTitle: 'Let’s talk about the role',
    ctaText: 'Send a quick brief or pick a date/time for a 15-minute intro call — I reply within one business day.',
  },
  vi: {
    quickFactsTitle: 'Thông tin nhanh',
    facts: [
      { label: 'Địa điểm', value: 'TP. Hồ Chí Minh, Việt Nam (UTC+7)' },
      { label: 'Hình thức', value: 'Remote / hybrid — sẵn sàng chuyển chỗ ở' },
      { label: 'Ngôn ngữ', value: 'Tiếng Việt (bản ngữ), Tiếng Anh (TOEIC 804)' },
      { label: 'Trạng thái', value: 'Sẵn sàng cho vị trí cấp cao & freelance' },
    ],
    whyTitle: 'Vì sao đội ngũ chọn tôi',
    experienceTitle: 'Kinh nghiệm nổi bật',
    rolesTitle: 'Trang tuyển dụng khác',
    ctaCall: 'Đặt lịch trao đổi 15 phút',
    ctaCv: 'Tải CV (PDF)',
    ctaResume: 'Xem CV ATS',
    ctaTitle: 'Cùng trao đổi về vị trí này',
    ctaText: 'Gửi yêu cầu nhanh hoặc chọn ngày/giờ cho buổi trao đổi 15 phút — tôi phản hồi trong một ngày làm việc.',
  },
}

export const NOTES = [
  {
    slug: 'aws-full-stack-on-pennies',
    date: '2026-12-31',
    readTime: '5 min',
    tags: ['AWS', 'Architecture', 'Static site'],
    en: {
      title: 'Running a full-stack platform — and a portfolio — on AWS for pennies',
      excerpt: 'How the old tungnd.tech full-stack app was Dockerised on EC2, and why the new portfolio runs on S3 + CloudFront + Lambda for roughly the price of a coffee per month.',
      body: [
        { type: 'p', text: 'The earlier version of tungnd.tech was not a static site. It was a full-stack platform: Vue 3 SPA, Laravel 10 API, Go AI service with multi-provider failover, queue worker, seven-language performance lab, MySQL, Redis and MinIO — seventeen Docker services across five isolated networks, fronted by Nginx and Certbot.' },
        { type: 'h2', text: 'What changed, and why' },
        { type: 'p', text: 'Most of that platform existed to explore features (games, chat, media gallery). For a portfolio, cost and speed matter more than running a database just to render a CV. The new site keeps the interactive showcase — charts, tables, lazy media, six themes — but ships as static HTML, CSS and JS on S3 + CloudFront.' },
        { type: 'h2', text: 'The serverless parts are almost free' },
        { type: 'ul', items: ['CloudFront + S3: a few MB of assets and a handful of requests per month — cents.', 'Lambda Function URL: 1M requests and 400,000 GB-seconds free every month; no API Gateway needed.', 'DynamoDB on-demand: ~$1.25 per million writes; a contact form uses a few hundred bytes per message.', 'SES: about $0.10 per 1,000 notification emails, sent from a DKIM-verified custom domain.'] },
        { type: 'p', text: 'The practical result: a contact form that stores securely in DynamoDB and emails a styled HTML notification, with zero credentials in the browser — for under $0.10 a month at typical portfolio traffic.' },
        { type: 'p', text: 'The lesson: pick the simplest architecture that still tells the story you need. When the full-stack complexity earns its keep, Docker Compose on one box is remarkable value; when it does not, edge caching beats servers.' },
      ],
    },
    vi: {
      title: 'Chạy nền tảng full-stack — và portfolio — trên AWS với chi phí như ly cà phê',
      excerpt: 'Phiên bản tungnd.tech cũ là web app full-stack chạy Docker trên EC2; bản portfolio mới chạy bằng S3 + CloudFront + Lambda với chi phí gần như bằng 0.',
      body: [
        { type: 'p', text: 'Phiên bản tungnd.tech trước đây không phải site tĩnh. Đó là nền tảng full-stack: Vue 3 SPA, Laravel 10 API, dịch vụ AI Go với failover đa nhà cung cấp, queue worker, phòng thí nghiệm hiệu năng 7 ngôn ngữ, MySQL, Redis và MinIO — 17 dịch vụ Docker trên 5 mạng cô lập, phía trước là Nginx và Certbot.' },
        { type: 'h2', text: 'Điều gì đã thay đổi' },
        { type: 'p', text: 'Phần lớn nền tảng cũ phục vụ các tính năng khám phá (game, chat, thư viện media). Với portfolio, chi phí và tốc độ quan trọng hơn việc chạy database chỉ để hiển thị CV. Site mới vẫn có phần trình diễn tương tác — biểu đồ, bảng, lazy media, 6 theme — nhưng là HTML/CSS/JS tĩnh trên S3 + CloudFront.' },
        { type: 'h2', text: 'Phần serverless gần như miễn phí' },
        { type: 'ul', items: ['CloudFront + S3: vài MB tài nguyên và vài trăm request mỗi tháng — vài cent.', 'Lambda Function URL: miễn phí 1 triệu request và 400.000 GB-giây mỗi tháng; không cần API Gateway.', 'DynamoDB on-demand: ~$1,25 mỗi triệu lệnh ghi; form liên hệ chỉ tốn vài trăm byte mỗi tin.', 'SES: khoảng $0,10 cho 1.000 email, gửi từ domain đã xác thực DKIM.'] },
        { type: 'p', text: 'Kết quả thực tế: form liên hệ lưu an toàn vào DynamoDB và gửi email HTML được định dạng, cho visitor — dưới $0,10/tháng với lưu lượng portfolio điển hình.' },
        { type: 'p', text: 'Bài học: chọn kiến trúc đơn giản nhất vẫn kể được câu chuyện bạn cần. Khi độ phức tạp full-stack thực sự đáng giá, Docker Compose trên một máy là lựa chọn cực kỳ hiệu quả; khi không, cache ở edge tốt hơn là chạy server.' },
      ],
    },
  },
  {
    slug: 'ai-augmented-delivery',
    date: '2026-12-31',
    readTime: '4 min',
    tags: ['AI', 'Workflow', 'Engineering'],
    en: {
      title: 'AI-augmented delivery: how I actually work with Copilot, Cursor and Claude Code',
      excerpt: 'AI does not replace architecture review — it compresses the slow parts. Here is the loop I use to ship features faster without shipping regrets.',
      body: [
        { type: 'p', text: 'When people say “AI wrote my app”, it usually means one big prompt and a lot of hope. My workflow is more boring and more reliable: use AI to compress the slow parts of engineering, while keeping architecture and verification in human hands.' },
        { type: 'h2', text: 'The loop' },
        { type: 'ul', items: ['Understand: I frame the problem, constraints and acceptance criteria before asking the model anything.', 'Generate: Copilot, Cursor and Claude Code accelerate scaffolding, refactors, tests and docs — in small diffs.', 'Verify: tests, real runtime checks and a review pass decide what actually stays.', 'Package: prompt workflows and tiny custom tools turn repeated steps into a repeatable pipeline.'] },
        { type: 'h2', text: 'What works well' },
        { type: 'p', text: 'Boilerplate, test cases, migration scripts, documentation and “second opinion” code reviews are where AI shines. I also use AI to explore unfamiliar APIs faster and to generate realistic edge cases before writing tests.' },
        { type: 'h2', text: 'Where humans still win' },
        { type: 'p', text: 'AI is optimistic. It will happily invent a field, miss a transaction boundary or assume a browser behaves like Chromium. That is why every AI change goes through tests and a runtime check — especially for payment and multi-tenant systems.' },
        { type: 'p', text: 'Used this way, AI compresses delivery time without eroding trust. That is the real metric I care about: faster shipping with fewer 2 a.m. surprises.' },
      ],
    },
    vi: {
      title: 'Triển khai cùng AI: tôi thực sự làm việc với Copilot, Cursor và Claude Code thế nào',
      excerpt: 'AI không thay thế review kiến trúc — nó rút ngắn những phần chậm. Đây là vòng lặp tôi dùng để ship tính năng nhanh hơn mà ít hối hận hơn.',
      body: [
        { type: 'p', text: 'Khi người ta nói “AI viết cả app”, thường là một prompt lớn và nhiều hy vọng. Quy trình của tôi nhàm chán và đáng tin hơn: dùng AI để rút ngắn những phần chậm của kỹ thuật, còn kiến trúc và kiểm chứng vẫn nằm trong tay con người.' },
        { type: 'h2', text: 'Vòng lặp làm việc' },
        { type: 'ul', items: ['Hiểu vấn đề: đặt bài toán, ràng buộc và tiêu chí hoàn thành trước khi hỏi mô hình.', 'Sinh mã: Copilot, Cursor và Claude Code tăng tốc scaffold, refactor, test và tài liệu — từng diff nhỏ.', 'Kiểm chứng: test, runtime thực tế và vòng review quyết định cái gì thực sự được giữ lại.', 'Đóng gói: prompt workflow và công cụ nhỏ tự xây biến bước lặp thành pipeline tái sử dụng.'] },
        { type: 'h2', text: 'AI làm tốt điều gì' },
        { type: 'p', text: 'Boilerplate, test case, migration script, tài liệu và “ý kiến thứ hai” khi review là thế mạnh của AI. Tôi cũng dùng AI để tìm hiểu API mới nhanh hơn và nghĩ ra các edge case trước khi viết test.' },
        { type: 'h2', text: 'Chỗ con người vẫn thắng' },
        { type: 'p', text: 'AI rất lạc quan. Nó có thể bịa ra một field, bỏ qua ranh giới transaction hoặc giả định trình duyệt nào cũng giống Chromium. Vì vậy mọi thay đổi do AI tạo ra đều phải qua test và kiểm tra runtime — đặc biệt với hệ thống thanh toán và multi-tenant.' },
        { type: 'p', text: 'Dùng đúng cách, AI rút ngắn thời gian triển khai mà không làm mất niềm tin. Đó là chỉ số thực sự tôi quan tâm: ship nhanh hơn với ít bất ngờ lúc 2 giờ sáng.' },
      ],
    },
  },
]
