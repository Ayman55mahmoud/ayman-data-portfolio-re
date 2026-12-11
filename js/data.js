/* Edit this file to add or update portfolio projects. Keep findings factual; replace demo content with your own results. */ window.portfolioProjects = [

{
  id: 'consulting-revenue-analytics',

  title: {
    en: 'Consulting Firm Revenue & Client Analytics',
    ar: 'تحليل إيرادات وعملاء شركة استشارات'
  },

  description: {
    en: 'A six-page Power BI report built on 48,000 billed services at a consulting firm in 2023. It answers four questions: how revenue moved, whether the movement came from price or from volume, how much revenue depends on a small group of clients, and what a rate increase leaves behind when clients buy less.',
    ar: 'تقرير من ست صفحات في Power BI مبني على 48,000 خدمة مفوترة في شركة استشارات خلال 2023. يجيب عن أربعة أسئلة: كيف تحرك الإيراد، وهل جاء التحرك من السعر أم من الحجم، وما مقدار الإيراد المعتمد على مجموعة صغيرة من العملاء، وماذا يتبقى من الإيراد بعد رفع الأسعار إذا قلّ شراء العملاء.'
  },

  tools: [
    'Microsoft Power BI',
    'Power Query',
    'DAX',
    'Data Modeling',
    'Data Cleaning',
    'Data Visualization',
    'Dashboard Design',
    'What-If Analysis'
  ],

  categories: [
    'analysis',
    'powerbi',
    'dashboards',
    'sql'
  ],

  status: 'completed',

  type: {
    en: 'Revenue & Client Analytics',
    ar: 'تحليل الإيرادات وتركز العملاء'
  },

  businessProblem: {
    en: 'A consulting firm bills by the hour, so its revenue moves with three things: how many services it sells, the rate each service is billed at, and which clients come back. Management can see the monthly total but not which of the three moved it, how exposed the total is to a few large clients, or what a rate increase would leave behind after clients react. This report gives each question its own page, so a reader can move from the headline number to the reason behind it.',
    ar: 'تعمل شركة الاستشارات بنظام الفاتورة بالساعة، لذا يتحرك إيرادها مع ثلاثة عوامل: عدد الخدمات المبيعة، والسعر الذي تُفوتر به كل خدمة، والعملاء الذين يعودون للشراء. يستطيع الإداري رؤية إجمالي الشهر، لكنه لا يعرف أي العوامل الثلاثة حرّكه، ولا مدى اعتماد الإجمالي على عدد قليل من العملاء الكبار، ولا ما يتبقى من الإيراد بعد رفع السعر إذا قلّ شراء العملاء. يخصص هذا التقرير صفحة لكل سؤال لينتقل القارئ من الرقم الرئيسي إلى سببه.'
  },

  questions: {
    en: [
      'What were total revenue, hours billed, services delivered and active clients in 2023?',
      'How did revenue move month by month?',
      'Did each monthly change come from selling more services, or from a higher value per service?',
      'Which branches and departments produce the revenue, and is any of them underperforming?',
      'How concentrated is revenue across 4,368 clients, and how much comes from the top 10%?',
      'How does revenue per client change with how often a client buys?',
      'Which clients are the largest, and what share of revenue do they hold?',
      'How much revenue comes from each hourly-rate tier?',
      'What happens to revenue if rates rise and clients buy fewer services?',
      'At what elasticity does a rate increase stop adding revenue?'
    ],

    ar: [
      'ما إجمالي الإيراد وعدد الساعات المفوترة والخدمات والعملاء النشطين في 2023؟',
      'كيف تحرك الإيراد شهرًا بعد شهر؟',
      'هل جاء التغير الشهري من بيع خدمات أكثر أم من قيمة أعلى للخدمة الواحدة؟',
      'أي الفروع والأقسام ينتج الإيراد، وهل يوجد فرع أو قسم ضعيف الأداء؟',
      'ما مدى تركز الإيراد بين 4,368 عميلًا، وما نصيب أعلى 10% من العملاء؟',
      'كيف يتغير إيراد العميل الواحد مع تكرار شرائه؟',
      'من أكبر العملاء، وما نصيبهم من الإيراد؟',
      'ما نصيب كل فئة سعرية بالساعة من الإيراد؟',
      'ماذا يحدث للإيراد إذا ارتفعت الأسعار وقلّ شراء العملاء؟',
      'عند أي مرونة سعرية يتوقف رفع السعر عن زيادة الإيراد؟'
    ]
  },

  dataset: {
    en: 'Source: a practice dataset supplied with a Power BI course. The data is synthetic and does not describe a real firm; the analysis, the measures and the findings are my own. 48,000 service records covering 2023-01-01 to 2023-12-30, one row per billed service. Fields: service date and time, client name, branch, country and region, department, service type and description, hourly rate, hours and revenue. 4,368 distinct clients; four branches, shown in the report as EM, AM, AP and EA, where each code covers one country in the data (EM the United Kingdom, AM the United States, AP China, EA Nigeria); five departments (Advisory, Audit, Legal, Management, Tax); five hourly-rate tiers from $300 to $1,500; revenue equals hours multiplied by hourly rate on every row. A second table holds one row per client with its service count and total revenue, which is what the client pages use.',
    ar: 'المصدر: بيانات تدريبية مرفقة بكورس Power BI. البيانات مولّدة ولا تصف شركة حقيقية، والتحليل والمقاييس والنتائج من عملي. 48,000 سجل خدمة خلال الفترة من 1 يناير إلى 30 ديسمبر 2023، سجل واحد لكل خدمة مفوترة. الحقول: تاريخ ووقت الخدمة، واسم العميل، والفرع، والدولة والمنطقة، والقسم، ونوع الخدمة ووصفها، وسعر الساعة، وعدد الساعات، والإيراد. 4,368 عميلًا مختلفًا، وأربعة فروع تظهر في التقرير بالرموز EM وAM وAP وEA، وكل رمز يغطي دولة واحدة في البيانات (EM المملكة المتحدة، وAM الولايات المتحدة، وAP الصين، وEA نيجيريا)، وخمسة أقسام (الاستشارات والمراجعة والقانون والإدارة والضرائب)، وخمس فئات سعرية بالساعة من 300 إلى 1,500 دولار، والإيراد يساوي الساعات مضروبة في سعر الساعة في كل سجل. ويوجد جدول ثانٍ بسجل لكل عميل يحتوي عدد خدماته وإجمالي إيراده، وهو المصدر الذي تعتمد عليه صفحات العملاء.'
  },

  methodology: {
    en: [
      'Loaded the service-level table (48,000 rows) from SQL Server into Power BI with Power Query.',
      'Built a calendar table from the service date range and used it for all month-level time intelligence.',
      'Wrote DAX measures for revenue, hours, services, active clients, revenue per service, realized hourly rate, hours per service and month-on-month change.',
      'Split every month-on-month revenue change into a volume effect (the change in services sold, valued at last month rate per service) and a mix/value effect (the change in value per service, applied to this month volume).',
      'Built a client table with one row per client, grouped clients into purchase-frequency segments (1-5, 6-10, 11-15 and 16+ services), and measured revenue and revenue share for each segment.',
      'Measured concentration with a cumulative revenue curve by client decile, an equality line to compare against, and a top-10%-of-clients revenue share measure.',
      'Built a what-if model where revenue equals price times volume: rate change, service-volume change and elasticity each have their own slicer, and the page returns scenario revenue and the change against actual.',
      'Used a branch and department matrix and a decomposition tree to drill from total revenue into branch, department and rate tier.',
      'Assembled six pages with page navigation: Home, Executive Overview, Branch | Department, Clients, Why?, What-If.'
    ],

    ar: [
      'تحميل جدول الخدمات (48,000 سجل) من SQL Server إلى Power BI باستخدام Power Query.',
      'بناء جدول تقويم من نطاق تواريخ الخدمات واستخدامه في كل حسابات الوقت على مستوى الشهر.',
      'كتابة مقاييس DAX للإيراد والساعات والخدمات والعملاء النشطين وإيراد الخدمة وسعر الساعة المحقق والساعات لكل خدمة والتغير الشهري.',
      'تفكيك كل تغير شهري في الإيراد إلى أثر حجم (تغير عدد الخدمات المبيعة بسعر الخدمة في الشهر السابق) وأثر مزيج وقيمة (تغير قيمة الخدمة مطبقة على حجم الشهر الحالي).',
      'بناء جدول عملاء بسجل لكل عميل، وتقسيم العملاء إلى فئات حسب تكرار الشراء (1-5 و6-10 و11-15 و16 خدمة أو أكثر)، وقياس الإيراد ونصيبه لكل فئة.',
      'قياس التركز بمنحنى إيراد تراكمي حسب عُشر العملاء، وخط مساواة للمقارنة، ومقياس لنصيب أعلى 10% من العملاء.',
      'بناء نموذج سيناريو يفترض أن الإيراد يساوي السعر مضروبًا في الحجم: لكل من رفع السعر وتغير حجم الخدمات والمرونة شريط تمرير خاص، وتعرض الصفحة إيراد السيناريو والفرق عن الفعلي.',
      'استخدام مصفوفة للفرع والقسم وشجرة تفكيك للتنقل من إجمالي الإيراد إلى الفرع ثم القسم ثم فئة السعر.',
      'تجميع العمل في ست صفحات مع تنقل بينها: الرئيسية، والنظرة العامة، والفرع والقسم، والعملاء، ولماذا، وماذا لو.'
    ]
  },

  findings: {
    en: [
      'Revenue for 2023 was $195.3M from 48,000 billed services and 216,782 hours: $4,069 per service, $901 realized per hour, and $44,716 per client across 4,368 clients, of which about 2,500 buy in any given month.',
      'Revenue is stable rather than growing: every month landed between $14.9M (February) and $17.2M (March), and December closed at $15.9M, 1.1% below January.',
      'The small year-end decline came from volume, not price: summing the monthly decomposition, volume took $278K out of revenue and value per service added $97K back, a net fall of $181K. The realized hourly rate stayed between $892 and $915 all year (January $896, December $909).',
      'Client concentration is mild: the top 10% of clients (437 of 4,368) produced 21.8% of revenue, the top 1% produced 4.6%, the ten largest clients together 1.5%, and the largest single client 0.19%. This dataset does not follow the 80/20 pattern the Pareto page was built to test.',
      'Revenue follows purchase frequency, not department: clients buying 16 or more services a year (10.2% of clients) produced 21.2% of revenue at $92,833 each, while clients buying 1-5 services (6.5% of clients) produced 2.5% at $17,553 each, a 5.3 times gap in revenue per client.',
      'The rate tier matters more than the effort: the $1,500 per hour tier is 20.1% of services but 33.3% of revenue, while the $300 tier is 19.7% of services and 6.6% of revenue, and hours per service are nearly identical in every tier (4.50 to 4.54).',
      'Departments and branches are almost identical: department revenue sits between $38.9M and $39.2M, a 19.9% to 20.1% share each, so there is no weak department to fix in this data. The EM branch carries 37.7% of revenue because it holds 37.5% of the services.',
      'The what-if model breaks even at an elasticity equal to the rate change divided by one plus the rate change: a 10% rate rise keeps adding revenue up to elasticity 0.091, adds 4.5% at elasticity 0.5, and loses 1.0% at elasticity 1.0.',
      'The next question the data cannot answer: there is no cost data, so the report measures revenue and not margin, and nothing records why a client buys more often, so the link between frequency and revenue is a pattern in this data, not a cause.'
    ],

    ar: [
      'بلغ إيراد 2023 نحو 195.3 مليون دولار من 48,000 خدمة مفوترة و216,782 ساعة: 4,069 دولارًا للخدمة، و901 دولار للساعة المحققة، و44,716 دولارًا لكل عميل بين 4,368 عميلًا، منهم نحو 2,500 يشترون في أي شهر.',
      'الإيراد مستقر لا ينمو: كل شهر وقع بين 14.9 مليون دولار (فبراير) و17.2 مليون دولار (مارس)، وأغلق ديسمبر على 15.9 مليون دولار بانخفاض 1.1% عن يناير.',
      'الانخفاض الطفيف في نهاية العام جاء من الحجم لا من السعر: بجمع التفكيك الشهري، سحب الحجم 278 ألف دولار من الإيراد وأعادت قيمة الخدمة 97 ألف دولار، بصافي انخفاض 181 ألف دولار. وبقي سعر الساعة المحقق بين 892 و915 دولارًا طوال العام (يناير 896، ديسمبر 909).',
      'تركز العملاء محدود: أعلى 10% من العملاء (437 من 4,368) أنتجوا 21.8% من الإيراد، وأعلى 1% أنتجوا 4.6%، وأكبر عشرة عملاء مجتمعين 1.5%، وأكبر عميل واحد 0.19%. هذه البيانات لا تتبع قاعدة 80/20 التي بُنيت صفحة باريتو لاختبارها.',
      'الإيراد يتبع تكرار الشراء لا القسم: العملاء الذين اشتروا 16 خدمة أو أكثر في السنة (10.2% من العملاء) أنتجوا 21.2% من الإيراد بمتوسط 92,833 دولارًا للعميل، بينما عملاء 1-5 خدمات (6.5% من العملاء) أنتجوا 2.5% بمتوسط 17,553 دولارًا، أي فرق 5.3 أضعاف في إيراد العميل.',
      'فئة السعر تؤثر أكثر من الجهد: فئة 1,500 دولار للساعة تمثل 20.1% من الخدمات و33.3% من الإيراد، بينما فئة 300 دولار تمثل 19.7% من الخدمات و6.6% من الإيراد، وعدد الساعات للخدمة متقارب في كل الفئات (بين 4.50 و4.54).',
      'الأقسام والفروع متقاربة: إيراد القسم يقع بين 38.9 و39.2 مليون دولار، أي حصة من 19.9% إلى 20.1% لكل قسم، فلا يوجد قسم ضعيف يحتاج معالجة في هذه البيانات. وفرع EM يحمل 37.7% من الإيراد لأنه يحمل 37.5% من الخدمات.',
      'نقطة التعادل في نموذج السيناريو عند مرونة تساوي نسبة رفع السعر مقسومة على واحد زائد نسبة الرفع: رفع السعر 10% يظل يزيد الإيراد حتى مرونة 0.091، ويضيف 4.5% عند مرونة 0.5، ويخسر 1.0% عند مرونة 1.0.',
      'السؤال التالي الذي لا تجيب عنه البيانات: لا توجد بيانات تكلفة، فالتقرير يقيس الإيراد لا هامش الربح، ولا يوجد ما يفسر سبب تكرار شراء العميل، لذا فالعلاقة بين التكرار والإيراد نمط في هذه البيانات وليست سببًا.'
    ]
  },

  deliverables: {
    en: [
      'Six-page interactive Power BI report with page navigation',
      'Executive overview: revenue, hours, services, active clients and the monthly revenue trend',
      'Branch and Department page: revenue matrix by branch and department, and revenue and service count by hourly-rate tier',
      'Clients page: cumulative revenue curve against an equality line, top-10% revenue share, client segments by purchase frequency, and the ten largest clients',
      'Why page: month-by-month price, volume and mix decomposition, plus a decomposition tree from revenue into branch, department and rate tier',
      'What-If page: rate change, service volume and elasticity slicers returning scenario revenue and the change against actual, by branch',
      'A documented DAX measure set covering revenue, hours, active clients, realized rate, month-on-month change, volume and mix effects, concentration and the scenario model'
    ],

    ar: [
      'تقرير Power BI تفاعلي من ست صفحات مع تنقل بين الصفحات',
      'نظرة عامة: الإيراد والساعات والخدمات والعملاء النشطون واتجاه الإيراد الشهري',
      'صفحة الفرع والقسم: مصفوفة الإيراد حسب الفرع والقسم، والإيراد وعدد الخدمات حسب فئة السعر بالساعة',
      'صفحة العملاء: منحنى إيراد تراكمي مقابل خط المساواة، ونصيب أعلى 10% من الإيراد، وفئات العملاء حسب تكرار الشراء، وأكبر عشرة عملاء',
      'صفحة لماذا: تفكيك التغير الشهري إلى سعر وحجم ومزيج، وشجرة تفكيك من الإيراد إلى الفرع ثم القسم ثم فئة السعر',
      'صفحة ماذا لو: أشرطة تمرير لرفع السعر وحجم الخدمات والمرونة تعرض إيراد السيناريو والفرق عن الفعلي حسب الفرع',
      'مجموعة مقاييس DAX موثقة تغطي الإيراد والساعات والعملاء النشطين والسعر المحقق والتغير الشهري وأثر الحجم والمزيج والتركز ونموذج السيناريو'
    ]
  },

  links: {
    github: 'https://github.com/Ayman55mahmoud/consulting-revenue-analytics',
    demo: '',
    dataset: 'https://github.com/Ayman55mahmoud/consulting-revenue-analytics/blob/main/database.pbix'
  },

  thumbnail: 'https://raw.githubusercontent.com/Ayman55mahmoud/consulting-revenue-analytics/main/WhatsApp%20Image%202026-12-11%20at%202.54.29%20AM.png',


  screenshots: [
  "https://raw.githubusercontent.com/Ayman55mahmoud/consulting-revenue-analytics/main/Screenshot%202026-12-11%20021304.png",
  "https://raw.githubusercontent.com/Ayman55mahmoud/consulting-revenue-analytics/main/Screenshot%202026-12-11%20021328.png",
  "https://raw.githubusercontent.com/Ayman55mahmoud/consulting-revenue-analytics/main/Screenshot%202026-12-11%20021350.png",
  "https://raw.githubusercontent.com/Ayman55mahmoud/consulting-revenue-analytics/main/Screenshot%202026-12-11%20021417.png"
,"https://raw.githubusercontent.com/Ayman55mahmoud/consulting-revenue-analytics/main/Screenshot%202026-12-11%20021437.png"
,"https://raw.githubusercontent.com/Ayman55mahmoud/consulting-revenue-analytics/main/Screenshot%202026-12-11%20021455.png"


]

},




{
  id: 'employee-performance-dashboard',

  title: {
    en: 'Employee Performance Dashboard',
    ar: 'لوحة معلومات أداء الموظفين'
  },

  description: {
    en: 'An Excel dashboard designed to monitor employee performance, productivity, work quality, attendance, customer satisfaction, and revenue across departments.',
    ar: 'لوحة معلومات باستخدام Excel لمتابعة أداء الموظفين والإنتاجية وجودة العمل والحضور ورضا العملاء والإيرادات ومقارنة الأداء بين الأقسام.'
  },

  tools: [
    'Microsoft Excel',
    'Data Cleaning',
    'PivotTables',
    'Excel Formulas',
    'KPI Analysis',
    'Charts',
    'Dashboard Design'
  ],

  categories: [
    'analysis',
    'excel',
    'dashboards'
  ],

  status: 'completed',

  type: {
    en: 'HR Analytics & Performance Analysis',
    ar: 'تحليل الموارد البشرية والأداء'
  },

  businessProblem: {
    en: 'Organizations need a clear way to monitor employee productivity and understand differences in performance across employees, teams, and departments. This dashboard consolidates performance records into a visual overview to support data-driven decisions.',
    ar: 'تحتاج المؤسسات إلى طريقة واضحة لمتابعة إنتاجية الموظفين وفهم اختلافات الأداء بين الموظفين والفرق والأقسام. تجمع لوحة المعلومات سجلات الأداء في عرض مرئي يساعد على اتخاذ قرارات مبنية على البيانات.'
  },

  questions: {
    en: [
      'How many performance records are included in the dataset?',
      'How does performance change over time?',
      'How many tasks were targeted versus completed?',
      'Which employees have the highest performance scores?',
      'How does performance vary across departments?',
      'What are the average quality scores?',
      'How do attendance rates compare across employees?',
      'How satisfied are customers with employee service?',
      'How is revenue distributed across employees and locations?',
      'Which employees or departments may need further investigation?'
    ],

    ar: [
      'ما عدد سجلات الأداء الموجودة في مجموعة البيانات؟',
      'كيف يتغير الأداء بمرور الوقت؟',
      'ما الفرق بين عدد المهام المستهدفة والمهام المكتملة؟',
      'من هم الموظفون الأعلى في درجات الأداء؟',
      'كيف يختلف الأداء بين الأقسام؟',
      'ما متوسط درجات جودة العمل؟',
      'كيف تختلف معدلات الحضور بين الموظفين؟',
      'ما مستوى رضا العملاء عن الخدمة المقدمة؟',
      'كيف تتوزع الإيرادات بين الموظفين والمواقع؟',
      'ما الموظفون أو الأقسام التي قد تحتاج إلى مزيد من التحليل؟'
    ]
  },

  dataset: {
    en: 'Employee performance dataset containing 1,000 records for six employees across three departments and three locations, covering January 2024 through August 2026. Fields include dates, employee details, departments, locations, target and completed tasks, quality scores, attendance rates, customer satisfaction, revenue in AED, and performance scores.',
    ar: 'مجموعة بيانات لأداء الموظفين تحتوي على 1,000 سجل لستة موظفين موزعين على ثلاثة أقسام وثلاثة مواقع، خلال الفترة من يناير 2024 إلى أغسطس 2026. تشمل البيانات التواريخ وبيانات الموظفين والأقسام والمواقع والمهام المستهدفة والمكتملة ودرجات الجودة ومعدلات الحضور ورضا العملاء والإيرادات بالدرهم الإماراتي ودرجات الأداء.'
  },

  methodology: {
    en: [
      'Reviewed the workbook structure and data dictionary.',
      'Inspected the available fields and their business meaning.',
      'Reviewed performance records across the selected date range.',
      'Organized performance metrics for employee and department comparisons.',
      'Analyzed target tasks versus completed tasks.',
      'Compared quality, attendance, and customer satisfaction metrics.',
      'Examined revenue distribution by employee and location.',
      'Used summary tables, PivotTables, and charts to explore performance patterns.',
      'Presented key metrics and comparisons in an Excel dashboard.'
    ],

    ar: [
      'مراجعة بنية ملف Excel وقاموس البيانات.',
      'فحص الحقول المتاحة وفهم معناها في سياق العمل.',
      'مراجعة سجلات الأداء خلال الفترة الزمنية المحددة.',
      'تنظيم مؤشرات الأداء لمقارنة الموظفين والأقسام.',
      'تحليل المهام المستهدفة مقارنة بالمهام المكتملة.',
      'مقارنة مؤشرات الجودة والحضور ورضا العملاء.',
      'تحليل توزيع الإيرادات حسب الموظف والموقع.',
      'استخدام الجداول الملخصة والجداول المحورية والرسوم لاستكشاف أنماط الأداء.',
      'عرض المؤشرات والمقارنات الرئيسية في لوحة معلومات باستخدام Excel.'
    ]
  },

  findings: {
    en: [
      'The dataset supports performance analysis across six employees and three departments.',
      'Target and completed task metrics can be compared to evaluate productivity.',
      'Quality, attendance, and customer satisfaction provide additional dimensions for understanding performance.',
      'Revenue can be analyzed across employees and work locations.',
      'The dashboard can help managers identify performance patterns and areas requiring further investigation.'
    ],

    ar: [
      'تتيح البيانات تحليل الأداء عبر ستة موظفين وثلاثة أقسام.',
      'يمكن مقارنة المهام المستهدفة بالمكتملة لتقييم الإنتاجية.',
      'توفر مؤشرات الجودة والحضور ورضا العملاء أبعادًا إضافية لفهم الأداء.',
      'يمكن تحليل الإيرادات حسب الموظفين ومواقع العمل.',
      'يمكن أن تساعد لوحة المعلومات المديرين على اكتشاف أنماط الأداء والجوانب التي تحتاج إلى مزيد من الدراسة.'
    ]
  },

  deliverables: {
    en: [
      'Excel employee performance dashboard',
      'Performance KPI overview',
      'Target versus completed tasks analysis',
      'Employee performance ranking',
      'Department performance comparison',
      'Work quality analysis',
      'Attendance rate analysis',
      'Customer satisfaction analysis',
      'Revenue by employee and location analysis',
      'Visual summaries and charts for management reporting'
    ],

    ar: [
      'لوحة معلومات أداء الموظفين باستخدام Excel',
      'ملخص مؤشرات الأداء الرئيسية',
      'تحليل المهام المستهدفة مقارنة بالمكتملة',
      'ترتيب الموظفين حسب الأداء',
      'مقارنة الأداء بين الأقسام',
      'تحليل جودة العمل',
      'تحليل معدلات الحضور',
      'تحليل رضا العملاء',
      'تحليل الإيرادات حسب الموظف والموقع',
      'ملخصات مرئية ورسوم بيانية لدعم التقارير الإدارية'
    ]
  },

  links: {
    github: 'https://github.com/Ayman55mahmoud/HR-Analytics-Performance-Analysis',
    demo: '',
    dataset: 'https://github.com/Ayman55mahmoud/HR-Analytics-Performance-Analysis/blob/main/Employee_Performance_Dashboard_Data_1000_Rows%20(1).xlsx'
  },
//https://github.com/Ayman55mahmoud/HR-Analytics-Performance-Analysis/blob/main/Employee%20Performance%20Dashboard%20Banner.png
  
thumbnail: "https://raw.githubusercontent.com/Ayman55mahmoud/HR-Analytics-Performance-Analysis/main/Employee%20Performance%20Dashboard%20Banner.png",

screenshots: [
  "https://raw.githubusercontent.com/Ayman55mahmoud/HR-Analytics-Performance-Analysis/main/Screenshot%202026-10-21%20210006.png",
  "https://raw.githubusercontent.com/Ayman55mahmoud/HR-Analytics-Performance-Analysis/main/Screenshot%202026-10-21%20212734.png"
]

},





{
  id: 'call-center-performance',

  title: {
    en: 'Call Center Performance Dashboard',
    ar: 'لوحة معلومات أداء مركز الاتصال'
  },

  description: {
    en: 'An interactive Power BI dashboard designed to monitor call center performance, analyze call handling efficiency, service levels, abandonment rates, monthly call trends, forecasts, and agent performance through dynamic visualizations and interactive filters.',
    ar: 'لوحة معلومات تفاعلية باستخدام Power BI لمتابعة أداء مركز الاتصال وتحليل كفاءة التعامل مع المكالمات ومستويات الخدمة ومعدلات التخلي عن المكالمات واتجاهات المكالمات الشهرية والتوقعات وأداء الموظفين من خلال الرسوم البيانية والفلاتر التفاعلية.'
  },

  tools: [
    'Microsoft Power BI',
    'Power Query',
    'DAX',
    'Data Modeling',
    'Data Cleaning',
    'Data Visualization',
    'Dashboard Design'
  ],

  categories: [
    'analysis',
    'powerbi',
    'dashboards'
  ],

  status: 'completed',

  type: {
    en: 'Call Center & Business Performance Analysis',
    ar: 'تحليل أداء مركز الاتصال والأعمال'
  },

  businessProblem: {
    en: 'Monitoring call center performance can be challenging when call volumes, handling efficiency, service levels, and agent performance need to be evaluated across different periods and projects. This dashboard provides an interactive overview of key operational indicators, helping users monitor performance, compare results, identify trends, and explore agent-level performance.',
    ar: 'قد تمثل متابعة أداء مركز الاتصال تحديًا عند الحاجة إلى تقييم حجم المكالمات وكفاءة التعامل معها ومستويات الخدمة وأداء الموظفين عبر فترات زمنية ومشروعات مختلفة. توفر لوحة المعلومات رؤية تفاعلية لمؤشرات الأداء التشغيلية الرئيسية، مما يساعد على متابعة الأداء ومقارنة النتائج وتحديد الاتجاهات وتحليل أداء كل موظف.'
  },

  questions: {
    en: [
      'What is the total number of calls?',
      'What percentage of calls were handled?',
      'What is the Average Speed of Answer (ASA)?',
      'What is the call abandonment rate?',
      'How do total calls and handled calls compare across projects?',
      'How does call volume change throughout the month?',
      'How do forecasted calls compare with actual calls offered?',
      'How does the service level change across months?',
      'How does performance vary between individual agents?',
      'Which agents handle the highest number of calls?',
      'How can users compare agent performance using interactive filters?'
    ],

    ar: [
      'ما إجمالي عدد المكالمات؟',
      'ما نسبة المكالمات التي تم التعامل معها؟',
      'ما متوسط سرعة الرد على المكالمات (ASA)؟',
      'ما معدل التخلي عن المكالمات؟',
      'كيف تتم مقارنة إجمالي المكالمات بالمكالمات التي تم التعامل معها حسب المشروع؟',
      'كيف يتغير حجم المكالمات خلال الشهر؟',
      'كيف تتم مقارنة المكالمات المتوقعة بالمكالمات الفعلية الواردة؟',
      'كيف يتغير مستوى الخدمة عبر الأشهر؟',
      'كيف يختلف الأداء بين الموظفين؟',
      'من الموظفون الذين يتعاملون مع أكبر عدد من المكالمات؟',
      'كيف يمكن مقارنة أداء الموظفين باستخدام الفلاتر التفاعلية؟'
    ]
  },

  dataset: {
    en: 'Source: Call center dataset used to build the Power BI dashboard. The dataset contains call-related information used to analyze call volumes, handling performance, service levels, abandonment rates, projects, monthly trends, and agent performance.',
    ar: 'المصدر: مجموعة بيانات مركز الاتصال المستخدمة في إنشاء لوحة المعلومات باستخدام Power BI. تحتوي البيانات على معلومات مرتبطة بالمكالمات وأدائها ومستويات الخدمة ومعدلات التخلي عن المكالمات والمشروعات والاتجاهات الشهرية وأداء الموظفين.'
  },

  methodology: {
    en: [
      'Reviewed the source dataset and inspected the available fields.',
      'Cleaned and transformed the data using Power Query.',
      'Prepared the data model for analysis in Power BI.',
      'Created DAX measures for key call center performance indicators.',
      'Calculated total calls, handling rate, ASA, and abandonment rate.',
      'Compared total calls and handled calls across projects.',
      'Analyzed daily call volumes and monthly call trends.',
      'Compared forecasted calls with actual calls offered.',
      'Analyzed average service level across months.',
      'Created a dedicated page to analyze agent performance.',
      'Added interactive filters for month and project selection.',
      'Organized the analysis into an interactive multi-page dashboard.'
    ],

    ar: [
      'مراجعة مجموعة البيانات الأصلية وفحص الحقول المتاحة.',
      'تنظيف البيانات وتحويلها باستخدام Power Query.',
      'تجهيز نموذج البيانات للتحليل داخل Power BI.',
      'إنشاء مقاييس DAX لمؤشرات أداء مركز الاتصال الرئيسية.',
      'حساب إجمالي المكالمات ومعدل التعامل معها ومتوسط سرعة الرد ومعدل التخلي عن المكالمات.',
      'مقارنة إجمالي المكالمات والمكالمات التي تم التعامل معها حسب المشروع.',
      'تحليل أحجام المكالمات اليومية واتجاهاتها الشهرية.',
      'مقارنة المكالمات المتوقعة بالمكالمات الفعلية الواردة.',
      'تحليل متوسط مستوى الخدمة عبر الأشهر.',
      'إنشاء صفحة مخصصة لتحليل أداء الموظفين.',
      'إضافة فلاتر تفاعلية لاختيار الشهر والمشروع.',
      'تنظيم التحليلات في لوحة معلومات تفاعلية متعددة الصفحات.'
    ]
  },

  findings: {
    en: [
      'The dashboard reports approximately 1.7M total calls.',
      'The overall handling rate is 98.68%.',
      'The Average Speed of Answer (ASA) is 9.',
      'The call abandonment rate is 1.32%.',
      'Call volumes and handled calls vary across projects.',
      'Daily call volume analysis highlights changes in call activity throughout the month.',
      'Forecasted calls can be compared with actual calls offered across the displayed months.',
      'The displayed average service levels are 97% in February, 92% in March, and 96% in April.',
      'The agent performance page provides a dedicated view for comparing employee performance.'
    ],

    ar: [
      'تعرض لوحة المعلومات إجمالي مكالمات يبلغ نحو 1.7 مليون مكالمة.',
      'يبلغ معدل التعامل مع المكالمات 98.68%.',
      'يبلغ متوسط سرعة الرد على المكالمات (ASA) مقدار 9.',
      'يبلغ معدل التخلي عن المكالمات 1.32%.',
      'يختلف حجم المكالمات والمكالمات التي تم التعامل معها بين المشروعات.',
      'يوضح تحليل حجم المكالمات اليومية التغير في نشاط الاتصال خلال الشهر.',
      'تتيح اللوحة مقارنة المكالمات المتوقعة بالمكالمات الفعلية الواردة خلال الأشهر المعروضة.',
      'تبلغ مستويات الخدمة المعروضة 97% في فبراير و92% في مارس و96% في أبريل.',
      'توفر صفحة أداء الموظفين عرضًا مخصصًا لمقارنة أداء العاملين.'
    ]
  },

  deliverables: {
    en: [
      'Interactive Power BI Call Center Dashboard',
      'Call center KPI summary',
      'Total calls analysis',
      'Call handling rate analysis',
      'Average Speed of Answer (ASA)',
      'Call abandonment rate analysis',
      'Calls by project analysis',
      'Daily call volume analysis',
      'Forecasted versus actual calls analysis',
      'Monthly service level analysis',
      'Dedicated agent performance analysis page',
      'Interactive month and project filters',
      'Dynamic visualizations and multi-page navigation'
    ],

    ar: [
      'لوحة معلومات تفاعلية لمركز الاتصال باستخدام Power BI',
      'ملخص مؤشرات الأداء الرئيسية لمركز الاتصال',
      'تحليل إجمالي المكالمات',
      'تحليل معدل التعامل مع المكالمات',
      'تحليل متوسط سرعة الرد على المكالمات (ASA)',
      'تحليل معدل التخلي عن المكالمات',
      'تحليل المكالمات حسب المشروع',
      'تحليل حجم المكالمات اليومية',
      'مقارنة المكالمات المتوقعة بالمكالمات الفعلية',
      'تحليل مستوى الخدمة شهريًا',
      'صفحة مخصصة لتحليل أداء الموظفين',
      'فلاتر تفاعلية للشهر والمشروع',
      'رسوم بيانية تفاعلية وتنقل بين صفحات لوحة المعلومات'
    ]
  },

  links: {
    github: 'https://github.com/Ayman55mahmoud/Call-Center-Performance-Dashboard-Power-Bi/tree/main',
    demo: '',
    dataset: 'https://github.com/Ayman55mahmoud/Call-Center-Performance-Dashboard-Power-Bi/blob/main/project2.pbix'
  },

  thumbnail: 'https://raw.githubusercontent.com/Ayman55mahmoud/Call-Center-Performance-Dashboard-Power-Bi/main/Salla%20Power%20BI%20Analytics%20Dashboard.png',

  screenshots: ['https://raw.githubusercontent.com/Ayman55mahmoud/Call-Center-Performance-Dashboard-Power-Bi/main/Screenshot%202026-11-05%20021428.png',
    'https://raw.githubusercontent.com/Ayman55mahmoud/Call-Center-Performance-Dashboard-Power-Bi/main/Screenshot%202026-11-05%20021234.png',
    'https://raw.githubusercontent.com/Ayman55mahmoud/Call-Center-Performance-Dashboard-Power-Bi/main/Screenshot%202026-11-05%20021322.png'
  ]
},


{
  id: 'sales-delivery-analytics',
  title: {
    en: 'Sales & Delivery Performance Analysis',
    ar: 'تحليل أداء المبيعات والتسليم'
  },
  description: {
    en: 'Analyze sales orders, customer segments, product color preferences, and delivery performance through an Excel dashboard.',
    ar: 'تحليل طلبات المبيعات وشرائح العملاء والألوان الأكثر مبيعًا وأداء التسليم من خلال لوحة معلومات تفاعلية باستخدام Excel.'
  },
  tools: [
    'Microsoft Excel',
    'Data Cleaning',
    'PivotTables',
    'Charts',
    'Dashboard Design'
  ],
  categories: [
    'analysis',
    'excel',
    'dashboards'
  ],
  status: 'completed',
  type: {
    en: 'Sales & Business Analysis',
    ar: 'تحليل المبيعات والأعمال'
  },
  businessProblem: {
    en: 'Understanding sales distribution and delivery performance can be difficult when order information is spread across raw data. A clear dashboard helps summarize customer segments, geographic demand, product preferences, and delivery timing.',
    ar: 'قد يكون فهم توزيع المبيعات وأداء التسليم صعبًا عندما تكون معلومات الطلبات موجودة في بيانات خام. تساعد لوحة المعلومات على تلخيص شرائح العملاء والطلب حسب المناطق وتفضيلات المنتجات ومواعيد التسليم.'
  },
  questions: {
    en: [
      'What are the total sales and total number of orders?',
    'What is the average selling price?',
    'How do sales vary across platforms?',
    'Which product is the best seller?',
    'What percentage of orders were delivered on time?',
    'What is the breakdown of delivery statuses, including cancelled and undelivered orders?',
    'Which areas have the highest number of orders?',
    'Which product colors are sold most frequently?',
    'What is the distribution of individual and company customers?'
    ],
    ar: [
      'ما إجمالي المبيعات وإجمالي عدد الطلبات؟',
    'ما متوسط سعر البيع؟',
    'كيف تتوزع المبيعات حسب المنصة؟',
    'ما المنتج الأكثر مبيعًا؟',
    'ما نسبة الطلبات التي تم تسليمها في الموعد المحدد؟',
    'ما توزيع حالات التسليم، بما يشمل الطلبات الملغاة وغير المستلمة؟',
    'ما المناطق التي لديها أكبر عدد من الطلبات؟',
    'ما الألوان الأكثر مبيعًا؟',
    'ما توزيع العملاء بين الأفراد والشركات؟'
    ]
  },
  dataset: {
    en: 'Source: MISUO sales and delivery workbook. The workbook contains order, customer, product, geographic, and delivery-related information. Validate the final record count, date range, column definitions, and data-quality notes before publishing them.',
    ar: 'المصدر: ملف بيانات مبيعات وتسليم MISUO. يحتوي الملف على معلومات مرتبطة بالطلبات والعملاء والمنتجات والمناطق والتسليم. يجب التحقق من العدد النهائي للسجلات والفترة الزمنية وتعريفات الأعمدة وملاحظات جودة البيانات قبل نشرها.'
  },
  methodology: {
    en: [
      'Reviewed the source workbook and inspected the available data fields.',
    'Cleaned and prepared the data for analysis.',
    'Calculated total sales, total orders, and average selling price.',
    'Compared sales and product performance across platforms.',
    'Identified the best-selling product based on the selected sales metric.',
    'Compared target and actual delivery dates to evaluate on-time delivery.',
    'Analyzed delivery statuses, including cancelled and undelivered orders.',
    'Used charts and summaries to analyze geographic demand, product colors, and customer segments.',
    'Organized the results into an Excel dashboard.'
    ],
    ar: [
      'مراجعة ملف البيانات الأصلي وفحص الحقول المتاحة.',
    'تنظيف البيانات وتجهيزها للتحليل.',
    'حساب إجمالي المبيعات وإجمالي الطلبات ومتوسط سعر البيع.',
    'مقارنة المبيعات وأداء المنتجات حسب المنصة.',
    'تحديد المنتج الأكثر مبيعًا وفقًا لمقياس المبيعات المستخدم.',
    'مقارنة تواريخ التسليم المستهدفة والفعلية لتقييم الالتزام بالموعد.',
    'تحليل حالات التسليم، بما يشمل الطلبات الملغاة وغير المستلمة.',
    'استخدام الرسوم والملخصات لتحليل الطلب حسب المناطق وألوان المنتجات وشرائح العملاء.',
    'تنظيم النتائج في لوحة معلومات باستخدام Excel.'
    ]
  },
  findings: {
    en: [
      'The dashboard shows order distribution across geographic areas, with some areas recording more orders than others.',
      'The color analysis compares the frequency of product colors in the available records.',
      'The customer chart displays a 72% individual and 28% company split; confirm the counting method before interpreting this as a share of unique customers.',
      'The delivery chart compares target and actual delivery timing, but its averages and categories should be validated before drawing conclusions.',
      'The dashboard can help identify areas for further investigation in sales and delivery operations.'
    ],
    ar: [
      'توضح لوحة المعلومات توزيع الطلبات على المناطق الجغرافية، مع تسجيل بعض المناطق عدد طلبات أكبر من غيرها.',
      'يقارن تحليل الألوان تكرار ألوان المنتجات في السجلات المتاحة.',
      'يعرض رسم العملاء نسبة 72% للأفراد و28% للشركات؛ يجب التأكد من طريقة العد قبل اعتبارها نسبة العملاء الفريدين.',
      'يقارن رسم التسليم بين التوقيت المستهدف والفعلي، لكن يجب التحقق من المتوسطات والفئات قبل استخلاص استنتاجات.',
      'يمكن أن تساعد لوحة المعلومات في تحديد جوانب تحتاج إلى دراسة إضافية في عمليات المبيعات والتسليم.'
    ]
  },
  deliverables: {
    en: [
      'Excel sales and delivery analysis workbook',
    'Sales KPI summary: total sales, total orders, and average selling price',
    'Sales by platform analysis',
    'Best-selling product analysis',
    'On-time delivery rate KPI',
    'Delivery status breakdown',
    'Orders by area analysis',
    'Product color sales analysis',
    'Individual versus company customer breakdown',
    'Interactive dashboard with charts and key performance indicators'
    ],
    ar: [
      'ملف Excel لتحليل المبيعات والتسليم',
    'ملخص مؤشرات المبيعات: إجمالي المبيعات والطلبات ومتوسط سعر البيع',
    'تحليل المبيعات حسب المنصة',
    'تحليل المنتج الأكثر مبيعًا',
    'مؤشر نسبة التسليم في الموعد المحدد',
    'تحليل توزيع حالات التسليم',
    'تحليل الطلبات حسب المناطق',
    'تحليل مبيعات ألوان المنتجات',
    'مقارنة الأفراد والشركات',
    'لوحة معلومات تفاعلية تحتوي على الرسوم ومؤشرات الأداء الرئيسية'
    ]
  },
  links: {
    github: 'https://github.com/Ayman55mahmoud/sales-delivery-performance-analysis',
    demo: '',
    dataset: 'https://github.com/Ayman55mahmoud/sales-delivery-performance-analysis/blob/main/miuo%20source.xlsx'
  },
//https://github.com/Ayman55mahmoud/sales-delivery-performance-analysis/blob/main/Misuo%20Dashboard%20Sales%20Insights.png

  thumbnail:
  "https://raw.githubusercontent.com/Ayman55mahmoud/sales-delivery-performance-analysis/main/Misuo%20Dashboard%20Sales%20Insights.png",

screenshots: [
  "https://raw.githubusercontent.com/Ayman55mahmoud/sales-delivery-performance-analysis/main/Screenshot%202026-10-19%20192907.png",
  "https://raw.githubusercontent.com/Ayman55mahmoud/sales-delivery-performance-analysis/main/Screenshot%202026-10-19%20192934.png",
  "https://raw.githubusercontent.com/Ayman55mahmoud/sales-delivery-performance-analysis/main/Screenshot%202026-10-19%20211533.png"
],
},  


  {
  id: 'power-bi-sales-dashboard',

  title: {
    en: 'Sales Performance Dashboard',
    ar: 'لوحة معلومات أداء المبيعات'
  },

  description: {
    en: 'An interactive Power BI dashboard designed to analyze sales performance, profitability, quantity, customer trends, product categories, monthly sales, and regional performance through dynamic visualizations and interactive analysis features.',
    ar: 'لوحة معلومات تفاعلية باستخدام Power BI لتحليل أداء المبيعات والأرباح والكميات واتجاهات العملاء والمبيعات حسب الفئات والأشهر والمناطق، مع مجموعة من الخصائص التفاعلية للتحليل المتقدم.'
  },

  tools: [
    'Microsoft Power BI',
    'Power Query',
    'DAX',
    'Data Modeling',
    'Data Cleaning',
    'Data Modeling',
    'Data Visualization',
    'Dashboard Design'
  ],

  categories: [
    'analysis',
    'powerbi',
    'dashboards'
  ],

  status: 'completed',

  type: {
    en: 'Sales & Business Intelligence Analysis',
    ar: 'تحليل المبيعات وذكاء الأعمال'
  },

  businessProblem: {
    en: 'Understanding sales performance can be difficult when business data is distributed across different dimensions such as time, products, customers, and regions. An interactive Power BI dashboard provides a clear visual overview of key performance indicators and allows users to explore trends, compare results, and investigate detailed sales information.',
    ar: 'قد يكون فهم أداء المبيعات صعبًا عندما تكون البيانات موزعة على أبعاد مختلفة مثل الوقت والمنتجات والعملاء والمناطق. توفر لوحة معلومات تفاعلية باستخدام Power BI رؤية واضحة لمؤشرات الأداء الرئيسية، مع إمكانية استكشاف الاتجاهات ومقارنة النتائج والوصول إلى تفاصيل المبيعات.'
  },

  questions: {
    en: [
      'What are the total sales, total profit, and total quantity?',
      'How does sales performance change over time?',
      'How does sales performance compare year over year?',
      'Which product categories generate the highest sales?',
      'Which regions contribute the most to total sales?',
      'How does customer count change across years?',
      'Which months have the highest sales?',
      'How can users explore detailed information for selected data points?',
      'How can users analyze different scenarios using What-if Analysis?',
      'How can interactive tooltips provide additional information without leaving the dashboard?'
    ],

    ar: [
      'ما إجمالي المبيعات وإجمالي الأرباح وإجمالي الكمية؟',
      'كيف يتغير أداء المبيعات بمرور الوقت؟',
      'كيف تتم مقارنة أداء المبيعات سنة بسنة؟',
      'ما الفئات التي تحقق أعلى مبيعات؟',
      'ما المناطق التي تساهم بأكبر نسبة من إجمالي المبيعات؟',
      'كيف يتغير عدد العملاء عبر السنوات؟',
      'ما الأشهر التي تحقق أعلى مبيعات؟',
      'كيف يمكن الوصول إلى تفاصيل البيانات الخاصة بعنصر محدد؟',
      'كيف يمكن تحليل السيناريوهات المختلفة باستخدام What-if Analysis؟',
      'كيف تساعد Tooltips التفاعلية في عرض معلومات إضافية داخل لوحة المعلومات؟'
    ]
  },

  dataset: {
    en: 'Source: Sales dataset used to build the Power BI dashboard. The dataset contains sales-related information used to analyze sales, profit, quantity, customers, categories, time periods, and regions.',
    ar: 'المصدر: مجموعة بيانات المبيعات المستخدمة في إنشاء لوحة المعلومات باستخدام Power BI. تحتوي البيانات على معلومات مرتبطة بالمبيعات والأرباح والكميات والعملاء والفئات والفترات الزمنية والمناطق.'
  },

  methodology: {
    en: [
      'Reviewed the source dataset and inspected the available fields.',
      'Cleaned and transformed the data using Power Query.',
      'Prepared the data model for analysis in Power BI.',
      'Created DAX measures for key sales and performance metrics.',
      'Calculated total sales, total profit, and total quantity.',
      'Analyzed sales performance across product categories and regions.',
      'Analyzed monthly sales trends and customer counts over time.',
      'Implemented Year-over-Year (YoY) analysis to compare performance across years.',
      'Created What-if Analysis to allow users to explore different scenarios.',
      'Implemented Drillthrough functionality for detailed analysis of selected data.',
      'Created custom Tooltips to display additional information interactively.',
      'Added interactive Buttons to improve dashboard navigation and user experience.',
      'Organized the analysis into an interactive Power BI dashboard.'
    ],

    ar: [
      'مراجعة مجموعة البيانات الأصلية وفحص الحقول المتاحة.',
      'تنظيف وتحويل البيانات باستخدام Power Query.',
      'تجهيز نموذج البيانات للتحليل داخل Power BI.',
      'إنشاء مقاييس DAX لمؤشرات المبيعات والأداء الرئيسية.',
      'حساب إجمالي المبيعات وإجمالي الأرباح وإجمالي الكمية.',
      'تحليل أداء المبيعات حسب الفئات والمناطق.',
      'تحليل اتجاه المبيعات الشهرية وعدد العملاء عبر الوقت.',
      'تطبيق تحليل Year-over-Year (YoY) لمقارنة الأداء بين السنوات.',
      'تطبيق What-if Analysis للسماح بتحليل السيناريوهات المختلفة.',
      'تطبيق Drillthrough للوصول إلى تفاصيل إضافية للبيانات المحددة.',
      'إنشاء Tooltips تفاعلية لعرض معلومات إضافية داخل لوحة المعلومات.',
      'إضافة Buttons تفاعلية لتحسين التنقل وتجربة المستخدم.',
      'تنظيم النتائج في لوحة معلومات تفاعلية باستخدام Power BI.'
    ]
  },

  findings: {
    en: [
      'The dashboard reports total sales of 2.30M.',
      'Total profit is 286.40K.',
      'Total quantity is 38K.',
      'Technology is the highest-selling category among the displayed categories.',
      'Sales performance varies across regions.',
      'Monthly sales analysis highlights changes in sales performance throughout the year.',
      'Year-over-Year analysis provides a dynamic comparison of sales performance across different years.',
      'Interactive features allow users to explore the data from multiple perspectives.'
    ],

    ar: [
      'توضح لوحة المعلومات أن إجمالي المبيعات يبلغ 2.30M.',
      'يبلغ إجمالي الأرباح 286.40K.',
      'يبلغ إجمالي الكمية 38K.',
      'تُعد فئة Technology الأعلى مبيعًا ضمن الفئات الظاهرة في لوحة المعلومات.',
      'يختلف أداء المبيعات بين المناطق المختلفة.',
      'يوضح تحليل المبيعات الشهرية تغير أداء المبيعات خلال العام.',
      'يوفر تحليل Year-over-Year مقارنة ديناميكية لأداء المبيعات بين السنوات المختلفة.',
      'تتيح الخصائص التفاعلية استكشاف البيانات من أكثر من منظور.'
    ]
  },

  deliverables: {
    en: [
      'Interactive Power BI Sales Dashboard',
      'Sales KPI analysis',
      'Profit analysis',
      'Quantity analysis',
      'Sales by category analysis',
      'Sales by region analysis',
      'Monthly sales trend analysis',
      'Customer trend analysis',
      'Year-over-Year (YoY) analysis',
      'What-if Analysis',
      'Drillthrough functionality',
      'Interactive Tooltips',
      'Interactive Buttons and navigation',
      'Dynamic visualizations and filters'
    ],

    ar: [
      'لوحة معلومات تفاعلية للمبيعات باستخدام Power BI',
      'تحليل مؤشرات المبيعات الرئيسية',
      'تحليل الأرباح',
      'تحليل الكميات',
      'تحليل المبيعات حسب الفئات',
      'تحليل المبيعات حسب المناطق',
      'تحليل اتجاه المبيعات الشهرية',
      'تحليل اتجاه العملاء',
      'تحليل Year-over-Year (YoY)',
      'تحليل What-if',
      'خاصية Drillthrough',
      'Tooltips تفاعلية',
      'Buttons تفاعلية والتنقل بين الصفحات',
      'رسوم بيانية وفلاتر تفاعلية'
    ]
  },

  links: {
    github: 'https://github.com/Ayman55mahmoud/super-Store-sales/tree/main',
    demo: '',
    dataset: 'https://github.com/Ayman55mahmoud/super-Store-sales/blob/main/project%201.pbix'
  },

  // Add your GitHub image URL here
  //https://github.com/Ayman55mahmoud/super-Store-sales/blob/main/Excel%20to%20Power%20BI%20Dashboard.png
  thumbnail: 'https://raw.githubusercontent.com/Ayman55mahmoud/super-Store-sales/main/Power%20BI%20Sales%20Dashboard%20Banner.png',

  screenshots: [
    'https://raw.githubusercontent.com/Ayman55mahmoud/super-Store-sales/main/Screenshot%202026-11-03%20131813.png',
    'https://raw.githubusercontent.com/Ayman55mahmoud/super-Store-sales/main/Screenshot%202026-11-03%20131743.png',
    'https://raw.githubusercontent.com/Ayman55mahmoud/super-Store-sales/main/Screenshot%202026-11-03%20131907.png',
    'https://raw.githubusercontent.com/Ayman55mahmoud/super-Store-sales/main/Screenshot%202026-11-03%20132109.png'
  ]
},
];
window.portfolioTranslations={
  en: {
    role: 'Data Analyst',
    navHome: 'Home',
    navAbout: 'About',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navServices: 'Services',
    navContact: 'Contact',
    cv: 'Request CV ↗',
    availability: 'Open to freelance projects & junior opportunities',
    heroTitle: 'Turning Data Into<br><em>Meaningful Insights.</em>',
    heroText: "I'm Ayman Mahmoud, Data Analyst passionate about exploring data, uncovering patterns, and transforming information into actionable business insights.",
    explore: 'Explore My Projects',
    contactMe: 'Contact Me',
    clean: 'Clean Data',
    analyze: 'Analyze',
    visualize: 'Visualize',
    value: 'Create Value',
    insight: 'Curiosity backed by data',
    statFocus: 'Curious mindset',
    statLearn: 'Always learning',
    statView: 'Business-first view',
    quote: 'Better questions. Better decisions.',
    aboutKicker: 'THE PERSON BEHIND THE DATA',
    aboutTitle: 'I turn messy information<br>into <em>clear direction.</em>',
    aboutText: "I'm building my path in data analytics by learning how to clean, explore, analyze, and communicate data in a way that helps people make better decisions. My portfolio grows with every project and every new tool I learn.",
    skillsKicker: 'MY TOOLKIT',
    skillsTitle: 'Tools for better questions.',
    skillsText: 'A growing toolkit to turn raw data into useful answers.',
    excelDesc: 'Cleaning, formulas, PivotTables, reporting, PowerPivot, PowerQuery.',
    sqlDesc: 'SQL Querying, Database Management, Joins, Subqueries, Aggregations, CTEs, Window Functions & Data Analysis.',
    biDesc: 'Data Modeling, DAX, Power Query (M), Interactive Dashboards & Business Intelligence Reporting.',
    pythonDesc: 'Exploratory analysis and data preparation.',
    learningDone: 'Learned · Building projects',
    learningNext: 'Learning roadmap',
    skillsNote: 'Skills are shown honestly: completed learning, active practice, and future goals are clearly distinguished.',
    workKicker: 'SELECTED WORK',
    projectsTitle: 'Projects with a purpose.',
    projectsSubtitle: 'Practical analysis. Clear process. Business-focused thinking.',
    caseStudies: 'PROJECTS / CASE STUDIES',
    filterAll: 'All work',
    filterDash: 'Dashboards',
    projectNote: 'Project details are designed to document the real dataset, approach, findings, and deliverables. Demo content is labeled clearly until replaced with completed work.',
    servicesKicker: 'HOW I CAN HELP',
    servicesTitle: 'Make data easier to use.',
    servicesText: 'Entry-level support for practical data tasks, with clear communication and careful delivery.',
    service1: 'Data cleaning',
    service1d: 'Organize spreadsheets, identify inconsistencies, and prepare data for analysis.',
    service2: 'Exploratory analysis',
    service2d: 'Summarize trends, compare categories, and answer focused business questions.',
    service3: 'Reports & dashboards',
    service3d: 'Present key metrics in a clean, understandable report or dashboard.',
    contactKicker: "LET'S CONNECT",
    contactTitle: 'Have data to explore?<br><em>Let\'s talk.</em>',
    contactText: 'Open to junior opportunities, collaborations, and freelance projects that help turn data into decisions.',
    contactDirect: 'DIRECT CONTACT',
    location: 'Mit Ghamr, Dakahlia, Egypt',
    footer: 'Built with curiosity, improved with every project.',
    backTop: 'Back to top ↑',
    backProjects: 'Back to projects',
    overview: 'Overview',
    problem: 'Business problem',
    objectives: 'Objectives & questions',
    dataset: 'Dataset',
    methodology: 'Methodology',
    screenshots: 'Screenshots',
    findings: 'Key findings',
    deliverables: 'Deliverables & recommendations',
    projectLinks: 'Project links',
    toolsTech: 'Tools & technologies',
    viewCase: 'View case study',
    completed: 'Completed',
    progress: 'In progress',
    planned: 'Planned',
    noLink: 'Add link in js/data.js',
    github: 'GitHub repository',
    demo: 'Live demo',
    datasetLink: 'Dataset source',
    datasetHint: 'Dataset notes and data-quality considerations',
    tools: 'Tools'
  },
  ar: {
    role: 'محلل بيانات',
    navHome: 'الرئيسية',
    navAbout: 'عني',
    navSkills: 'المهارات',
    navProjects: 'المشاريع',
    navServices: 'الخدمات',
    navContact: 'تواصل معي',
    cv: 'اطلب السيرة الذاتية ↗',
    availability: 'متاح لمشاريع العمل الحر وفرص المبتدئين',
    heroTitle: 'أحوّل البيانات إلى<br><em>رؤى لها معنى.</em>',
    heroText: 'أنا أيمن محمود، محلل بيانات مهتم باستكشاف البيانات واكتشاف الأنماط وتحويل المعلومات إلى رؤى تساعد على اتخاذ قرارات أفضل.',
    explore: 'استكشف مشاريعي',
    contactMe: 'تواصل معي',
    clean: 'تنظيف البيانات',
    analyze: 'التحليل',
    visualize: 'التصور البصري',
    value: 'صناعة قيمة',
    insight: 'فضول مدعوم بالبيانات',
    statFocus: 'عقلية فضولية',
    statLearn: 'تعلم مستمر',
    statView: 'فهم احتياجات العمل',
    quote: 'أسئلة أفضل. قرارات أفضل.',
    aboutKicker: 'الشخص وراء البيانات',
    aboutTitle: 'أحوّل المعلومات المبعثرة<br>إلى <em>رؤية واضحة.</em>',
    aboutText: 'أبني مساري في تحليل البيانات من خلال تعلم تنظيف البيانات واستكشافها وتحليلها وعرضها بطريقة تساعد على اتخاذ قرارات أفضل. يتطور معرض أعمالي مع كل مشروع وكل أداة جديدة أتعلمها.',
    skillsKicker: 'أدواتي',
    skillsTitle: 'أدوات لأسئلة أفضل.',
    skillsText: 'مجموعة أدوات تتطور لتحويل البيانات الخام إلى إجابات مفيدة.',
    excelDesc: 'تنظيف البيانات، المعادلات والدوال، الجداول المحورية، إعداد التقارير، Power Query، وPower Pivot.',
    sqlDesc: 'كتابة استعلامات SQL، إدارة قواعد البيانات، الربط بين الجداول، الاستعلامات الفرعية، التجميعات، التعبيرات الجدولية المشتركة (CTEs)، الدوال النافذية، وتحليل البيانات.',
    biDesc: 'نمذجة البيانات، تحويل البيانات، مقاييس DAX، لوحات المعلومات التفاعلية، وتصوير البيانات',
    pythonDesc: 'التحليل الاستكشافي وتجهيز البيانات.',
    learningDone: 'تم التعلم · بناء مشاريع',
    learningNext: 'ضمن خطة التعلم',
    skillsNote: 'نعرض المهارات بوضوح: ما تم تعلمه والتدرب عليه وما هو ضمن الأهداف المستقبلية.',
    workKicker: 'أعمال مختارة',
    projectsTitle: 'مشاريع لها هدف.',
    projectsSubtitle: 'تحليل عملي، وخطوات واضحة، وتركيز على احتياجات العمل.',
    caseStudies: 'مشاريع / دراسات حالة',
    filterAll: 'كل المشاريع',
    filterDash: 'لوحات المؤشرات',
    projectNote: 'تفاصيل كل مشروع مخصصة لتوثيق البيانات والمنهجية والنتائج والمخرجات الحقيقية. المحتوى التجريبي موضح لحين استبداله بمشاريع مكتملة.',
    servicesKicker: 'كيف يمكنني المساعدة',
    servicesTitle: 'اجعل البيانات أسهل استخدامًا.',
    servicesText: 'مساعدة في مهام البيانات العملية بمستوى مبتدئ، مع تواصل واضح وتنفيذ دقيق.',
    service1: 'تنظيف البيانات',
    service1d: 'تنظيم الجداول واكتشاف التناقضات وتجهيز البيانات للتحليل.',
    service2: 'التحليل الاستكشافي',
    service2d: 'تلخيص الاتجاهات ومقارنة الفئات والإجابة عن أسئلة العمل.',
    service3: 'التقارير ولوحات المؤشرات',
    service3d: 'عرض المقاييس المهمة في تقرير أو لوحة مؤشرات واضحة.',
    contactKicker: 'لنتواصل',
    contactTitle: 'لديك بيانات تريد فهمها؟<br><em>لنتحدث.</em>',
    contactText: 'مهتم بفرص المبتدئين والتعاون ومشاريع العمل الحر التي تحول البيانات إلى قرارات.',
    contactDirect: 'تواصل مباشر',
    location: 'ميت غمر، الدقهلية، مصر',
    footer: 'فضول يقودني، وكل مشروع يطورني.',
    backTop: 'للأعلى ↑',
    backProjects: 'العودة للمشاريع',
    overview: 'نظرة عامة',
    problem: 'مشكلة العمل',
    objectives: 'الأهداف والأسئلة',
    dataset: 'مجموعة البيانات',
    methodology: 'المنهجية',
    screenshots: 'صور المشروع',
    findings: 'أهم النتائج',
    deliverables: 'المخرجات والتوصيات',
    projectLinks: 'روابط المشروع',
    toolsTech: 'الأدوات والتقنيات',
    viewCase: 'عرض دراسة الحالة',
    completed: 'مكتمل',
    progress: 'قيد التنفيذ',
    planned: 'مخطط له',
    noLink: 'أضف الرابط في js/data.js',
    github: 'مستودع GitHub',
    demo: 'عرض مباشر',
    datasetLink: 'مصدر البيانات',
    datasetHint: 'ملاحظات البيانات واعتبارات الجودة',
    tools: 'الأدوات'
  }
};
