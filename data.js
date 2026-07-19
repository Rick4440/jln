const categories = [
  {
    "id": "arrival",
    "icon": "🧭",
    "title": "赴日与抵日手续",
    "desc": "赴日前准备、在留卡确认、住所登记及抵日初期生活手续。"
  },
  {
    "id": "visa",
    "icon": "🛂",
    "title": "在留资格与入管手续",
    "desc": "在留期间更新、资格外活动、再入国及永住相关事项。"
  },
  {
    "id": "city-office",
    "icon": "🏢",
    "title": "区役所与住民手续",
    "desc": "转入转出、住民票、个人编号及税务证明。"
  },
  {
    "id": "housing",
    "icon": "🏠",
    "title": "住房租赁与搬迁",
    "desc": "房源查找、UR 租赁、签约、初期费用、入住及退租手续。"
  },
  {
    "id": "bank-mobile",
    "icon": "📱",
    "title": "银行、通信与生活缴费",
    "desc": "银行账户、信用卡、手机、网络及水电燃气。"
  },
  {
    "id": "medical",
    "icon": "🏥",
    "title": "医疗、保险与社会保障",
    "desc": "国民健康保险、社会保险、年金、就医及相关补助。"
  },
  {
    "id": "education",
    "icon": "🎒",
    "title": "儿童与教育",
    "desc": "保育园、学校入学转学、日语支援及教育咨询。"
  },
  {
    "id": "car-license",
    "icon": "🚗",
    "title": "交通、驾照与车辆",
    "desc": "交通卡、驾照转换、租车、共享汽车及购车手续。"
  }
];

const guides = [
  {
    "id": "new-arrival-14-days",
    "title": "抵日后 14 天内重点手续",
    "category": "arrival",
    "status": "重点精编",
    "level": "官方信息 + 编辑精编",
    "area": "全国通用基础流程 / 自治体细节有差异",
    "users": "新入境并准备在日本中长期居住的人及同行家属",
    "deadline": "确定住址后，应在 14 日内办理住居地申报；保险、年金等事项按就业和居住情况确认。",
    "docs": "在留卡或标注后日交付的护照、护照、实际住址资料、家庭关系资料等",
    "steps": "核对在留卡与护照 → 确定实际住址 → 14 日内办理住居地申报 → 确认保险与年金 → 接收 My Number 通知 → 办理通信和银行",
    "caution": "“14 天”主要指住居地申报期限，不代表所有事项都必须在同一天办完。请以居住地自治体和个人就业情况为准。",
    "link": "https://www.moj.go.jp/isa/support/guidance/index.html",
    "page": "./arrival-14-days.html",
    "tags": [
      "新人",
      "14天",
      "清单"
    ],
    "updated": "2026-07-19"
  },
  {
    "id": "residence-card-basics",
    "title": "在留卡信息与使用注意事项",
    "category": "arrival",
    "status": "重点精编",
    "level": "官方信息 + 编辑精编",
    "area": "全国通用 / 中长期在留者",
    "users": "已领取在留卡，或护照上标注在留卡后日交付的中长期在留者",
    "deadline": "领取后立即核对；住居地、姓名、国籍等发生变化时，应按对应手续的法定期限申报。",
    "docs": "在留卡、护照；办理变更或补发时另需照片、申请表及证明变化或遗失的材料",
    "steps": "核对卡面信息 → 确认在留资格和就劳限制 → 办理住居地登记 → 日常正确携带保管 → 变化、遗失或到期时及时办理",
    "caution": "2026 年 6 月 14 日起在留卡新样式及特定在留卡制度开始实施。旧卡不应自行丢弃或更换，按入管最新说明办理。",
    "link": "https://www.moj.go.jp/isa/applications/procedures/whatzairyu_00001.html",
    "tags": [
      "在留卡",
      "身份",
      "入境"
    ],
    "updated": "2026-07-19"
  },
  {
    "id": "new-address-registration",
    "title": "区役所转入届 / 住所登记流程",
    "category": "arrival",
    "status": "重点精编",
    "level": "官方信息 + 编辑精编",
    "area": "全国通用制度 / 在居住地市区町村办理",
    "users": "新入境后已确定住址的中长期在留者，以及从其他市区町村迁入的外国居民",
    "deadline": "新入境者从确定住址之日起 14 日内；从其他市区町村迁入通常从实际迁入之日起 14 日内。",
    "docs": "在留卡或标注后日交付的护照、护照、转出证明（日本国内跨市区町村搬家时）、My Number 卡（持有者）、家庭关系材料等",
    "steps": "确认实际居住地址 → 区分新入境或日本国内迁入 → 准备本人及家庭材料 → 到居住地区役所提交 → 核对在留卡背面和住民登记",
    "caution": "酒店、民宿、公司办公室等临时地点通常不能作为生活本拠登记。家庭关系外文材料可能需要附译者信息的日文译文。",
    "link": "https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00021.html",
    "tags": [
      "区役所",
      "住民登记",
      "转入届"
    ],
    "updated": "2026-07-19"
  },
  {
    "id": "resident-record",
    "title": "住民票申请方法与常见用途",
    "category": "arrival",
    "status": "重点精编",
    "level": "官方信息 + 编辑精编",
    "area": "全国通用制度 / 费用与交付方式按自治体",
    "users": "已完成住民登记，需要开户、签约、入学、签证或其他手续证明的人",
    "deadline": "没有统一申请期限；完成住民登记后，可根据提交机构要求申请最新版本。",
    "docs": "本人确认资料；代理申请时通常需要委任状和代理人身份证明；申请用途所需的记载项目说明",
    "steps": "先确认提交方要求 → 选择世带全员或个人 → 指定必要记载项目 → 选择窗口、便利店、邮寄或线上方式 → 领取后核对内容",
    "caution": "国籍、在留资格、在留期间、在留卡号码、My Number 等通常不会自动全部显示。申请前必须确认提交方要求哪些项目。",
    "link": "https://www.city.shinjuku.lg.jp/todokede/koseki03_000009_f.html",
    "tags": [
      "住民票",
      "区役所",
      "材料"
    ],
    "updated": "2026-07-19"
  },
  {
    "id": "mynumber-card",
    "title": "My Number 卡的用途、申请条件与办理方法",
    "category": "arrival",
    "status": "重点精编",
    "level": "官方信息 + 编辑精编",
    "area": "全国通用 / 外国居民有效期规则需特别确认",
    "users": "已在日本完成住民登记，需要个人编号证明、线上行政服务或便利店交付的人",
    "deadline": "个人编号通知无需自行申请；My Number 卡可按需要申请。地址或在留信息变化时应及时办理卡面及有效期相关手续。",
    "docs": "个人编号卡交付申请书或申请书 ID、符合要求的照片；领取时需交付通知书及自治体指定的本人确认资料",
    "steps": "完成住民登记 → 接收个人编号通知书 → 决定是否申请实体卡 → 在线、邮寄或证件照机申请 → 等待交付通知 → 到自治体领取并设置密码",
    "caution": "个人编号通知书不是身份证明。部分外国居民的卡片有效期与在留期间相关；在留更新后不要假设卡片会自动延长。",
    "link": "https://www.kojinbango-card.go.jp/apprec/8/",
    "tags": [
      "My Number",
      "便利店",
      "长期生活"
    ],
    "updated": "2026-07-19"
  },
  {
    "id": "work-visa-renewal",
    "title": "技术・人文知识・国际业务：在留期间更新指南",
    "category": "visa",
    "status": "重点精编",
    "level": "官方信息 + 编辑精编",
    "area": "全国通用 / 材料按所属机构类别和个人情况变化",
    "users": "持技术・人文知识・国际业务在留资格并继续从事符合该资格工作的人员",
    "deadline": "应在在留期限届满前申请；在留期间为 6 个月以上时，通常可从届满约 3 个月前开始。",
    "docs": "更新申请书、照片、护照、在留卡、所属机构类别证明、劳动条件或在职资料、住民税课税及纳税资料等",
    "steps": "确认期限和工作内容 → 判断所属机构类别 → 准备本人及公司资料 → 窗口或线上申请 → 补件和领取结果",
    "caution": "转职、派遣、工作内容变化、收入或纳税异常会影响材料范围和审查判断；更新申请不等于必然获批。",
    "link": "https://www.moj.go.jp/isa/applications/status/gijinkoku.html",
    "tags": [
      "签证",
      "续签",
      "入管"
    ],
    "updated": "2026-07-20"
  },
  {
    "id": "family-stay-renewal",
    "title": "家族滞在在留期间更新：材料与流程",
    "category": "visa",
    "status": "重点精编",
    "level": "官方信息 + 编辑精编",
    "area": "全国通用 / 扶养关系和收入材料因家庭情况变化",
    "users": "持家族滞在在留资格，继续作为扶养人的配偶者或子女在日本生活的人",
    "deadline": "应在在留期限届满前申请；在留期间为 6 个月以上时，通常可从届满约 3 个月前开始。",
    "docs": "更新申请书、照片、护照、在留卡、亲属关系证明、扶养人证件、职业和收入及住民税资料等",
    "steps": "确认扶养关系和期限 → 准备申请人资料 → 准备扶养人职业收入资料 → 提交更新申请 → 补件和领取结果",
    "caution": "扶养关系、同居情况、扶养人的在留状态与经济能力都会影响审查；有工作收入时还要核对资格外活动许可。",
    "link": "https://www.moj.go.jp/isa/applications/status/dependent.html",
    "tags": [
      "家族滞在",
      "续签",
      "材料"
    ],
    "updated": "2026-07-20"
  },
  {
    "id": "permission-activity",
    "title": "资格外活动许可：适用范围与申请方法",
    "category": "visa",
    "status": "重点精编",
    "level": "官方信息 + 编辑精编",
    "area": "全国通用 / 许可范围按在留资格和活动内容判断",
    "users": "准备从事当前在留资格范围外有收入或报酬活动的留学生、家族滞在者及其他符合条件人员",
    "deadline": "必须在开始相关有偿活动前取得许可；不能先工作再补办。",
    "docs": "资格外活动许可申请书、护照、在留卡、拟从事活动内容资料；个别许可可能需要雇佣合同和所属机构同意资料",
    "steps": "确认是否需要许可 → 判断包括许可或个别许可 → 准备活动资料 → 向入管申请 → 取得许可后核对范围再开始工作",
    "caution": "每周 28 小时并非所有人的通用自由额度；必须同时符合许可对象、活动范围和禁止行业等条件。",
    "link": "https://www.moj.go.jp/isa/applications/procedures/16-8.html",
    "tags": [
      "打工",
      "资格外活动",
      "留学生"
    ],
    "updated": "2026-07-20"
  },
  {
    "id": "reentry-permit",
    "title": "离境与再入国手续注意事项",
    "category": "visa",
    "status": "已核验框架",
    "level": "官方入口 + 专业复核建议",
    "area": "全国通用 / 个人差异大",
    "users": "持有或准备申请日本在留资格的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "申请书、照片、护照、在留卡、收入和公司/学校相关资料等",
    "steps": "确认在留期限 → 对照官方材料 → 准备本人和机构资料 → 提交入管 → 等待审查",
    "caution": "签证类信息风险较高，不能承诺结果，必要时咨询行政书士。",
    "link": "https://www.moj.go.jp/isa/applications/procedures/",
    "tags": [
      "回国",
      "再入国",
      "在留"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "tax-certificate-for-visa",
    "title": "课税证明书与纳税证明书的用途和区别",
    "category": "visa",
    "status": "重点精编",
    "level": "官方信息 + 编辑精编",
    "area": "全国通用概念 / 由对应年度 1 月 1 日住址地自治体出具",
    "users": "办理在留更新、家族滞在、永住或其他手续，需要证明所得和住民税缴纳情况的人",
    "deadline": "没有统一办理期限；应先确认提交手续要求的证明年度、份数和发行期限。",
    "docs": "税证明交付申请书、本人确认资料；代理申请时的委任状；便利店取得时需要有效 My Number 卡及电子证明书",
    "steps": "确认所需证明和年度 → 找到该年度出具自治体 → 选择窗口、邮寄、线上或便利店 → 申请并缴费 → 核对所得与纳税记录",
    "caution": "课税证明书证明所得和税额，纳税证明书证明缴纳状况；年度与所得年份相差一年，且可能需向旧住址自治体申请。",
    "link": "https://www.city.shinjuku.lg.jp/hoken/file04_02_00001.html",
    "tags": [
      "课税证明",
      "纳税证明",
      "签证材料"
    ],
    "updated": "2026-07-20"
  },
  {
    "id": "national-pension-basics",
    "title": "国民年金参保条件与办理方法",
    "category": "city-office",
    "status": "重点精编",
    "level": "官方信息 + 编辑精编",
    "area": "全国通用制度 / 在自治体或年金事务所办理",
    "users": "在日本有住址、20 岁以上 60 岁未满，且未加入厚生年金或不属于第 3 号被保险人的人员",
    "deadline": "取得第 1 号被保险人资格后应及时申报；退职导致厚生年金资格丧失时不要放任空档未缴。",
    "docs": "基础年金号码资料、在留卡或 My Number 卡等本人确认资料、退职或厚生年金资格丧失资料；申请免除时另需相应证明",
    "steps": "确认所属年金类别 → 办理第 1 号加入 → 接收缴费通知 → 选择缴纳方式 → 困难时申请免除、缓缴或学生特例",
    "caution": "免除、纳付猶予、学生纳付特例和单纯未缴的法律效果不同；经济困难时应申请，不要直接停止缴费。",
    "link": "https://www.nenkin.go.jp/tokusetsu/gaikokujinkoyou.html",
    "tags": [
      "年金",
      "区役所",
      "社保"
    ],
    "updated": "2026-07-20"
  },
  {
    "id": "moving-change-address",
    "title": "搬家后地址变更清单",
    "category": "city-office",
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "按居住地市区町村办理",
    "users": "需要办理住所、证明、税务、年金等手续的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "在留卡、本人确认资料、住址资料、申请表、手续费等",
    "steps": "确认窗口 → 准备材料 → 取号/预约 → 提交申请 → 领取证明或确认后续步骤",
    "caution": "区役所窗口和年度规则可能不同，要按居住地确认。",
    "link": "https://www.soumu.go.jp/main_sosiki/jichi_gyousei/c-gyousei/zairyu.html",
    "tags": [
      "搬家",
      "地址变更",
      "区役所"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "seal-signature",
    "title": "印章、签名和印鉴登记基础",
    "category": "city-office",
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "按居住地市区町村办理",
    "users": "需要办理住所、证明、税务、年金等手续的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "在留卡、本人确认资料、住址资料、申请表、手续费等",
    "steps": "确认窗口 → 准备材料 → 取号/预约 → 提交申请 → 领取证明或确认后续步骤",
    "caution": "区役所窗口和年度规则可能不同，要按居住地确认。",
    "link": "https://www.soumu.go.jp/main_sosiki/jichi_gyousei/c-gyousei/zairyu.html",
    "tags": [
      "印章",
      "印鉴",
      "合同"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "renting-home",
    "title": "外国人在日本租房流程",
    "category": "housing",
    "status": "已核验框架",
    "level": "编辑整理 + 用户经验",
    "area": "全国通用 / 城市和物件差异大",
    "users": "准备租房、搬家或改善居住条件的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "在留卡、收入证明、紧急联系人、银行账户、租赁合同等",
    "steps": "确定预算区域 → 查房源 → 提交审查 → 签约付款 → 开通生活设施 → 入住检查",
    "caution": "不要只看月租，初期费用、退租规则和保证会社要重点确认。",
    "link": "https://www.mlit.go.jp/",
    "page": "./renting-in-japan.html",
    "tags": [
      "租房",
      "礼金",
      "保证会社"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "key-money-deposit",
    "title": "租房费用：敷金、礼金与更新料",
    "category": "housing",
    "status": "已核验框架",
    "level": "编辑整理 + 用户经验",
    "area": "全国通用 / 城市和物件差异大",
    "users": "准备租房、搬家或改善居住条件的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "在留卡、收入证明、紧急联系人、银行账户、租赁合同等",
    "steps": "确定预算区域 → 查房源 → 提交审查 → 签约付款 → 开通生活设施 → 入住检查",
    "caution": "不要只看月租，初期费用、退租规则和保证会社要重点确认。",
    "link": "https://www.mlit.go.jp/",
    "tags": [
      "礼金",
      "敷金",
      "初期费用"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "guarantor-company",
    "title": "租房保证会社：作用、费用与审查",
    "category": "housing",
    "status": "已核验框架",
    "level": "编辑整理 + 用户经验",
    "area": "全国通用 / 城市和物件差异大",
    "users": "准备租房、搬家或改善居住条件的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "在留卡、收入证明、紧急联系人、银行账户、租赁合同等",
    "steps": "确定预算区域 → 查房源 → 提交审查 → 签约付款 → 开通生活设施 → 入住检查",
    "caution": "不要只看月租，初期费用、退租规则和保证会社要重点确认。",
    "link": "https://www.mlit.go.jp/",
    "tags": [
      "保证会社",
      "审查",
      "租房"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "ur-housing",
    "title": "UR 租赁住宅：特点、申请条件与适用人群",
    "category": "housing",
    "status": "已核验框架",
    "level": "编辑整理 + 用户经验",
    "area": "全国通用 / 城市和物件差异大",
    "users": "准备租房、搬家或改善居住条件的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "在留卡、收入证明、紧急联系人、银行账户、租赁合同等",
    "steps": "确定预算区域 → 查房源 → 提交审查 → 签约付款 → 开通生活设施 → 入住检查",
    "caution": "不要只看月租，初期费用、退租规则和保证会社要重点确认。",
    "link": "https://www.mlit.go.jp/",
    "tags": [
      "UR",
      "团地",
      "租房"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "utilities-internet",
    "title": "搬家后水电燃气与宽带开通",
    "category": "housing",
    "status": "已核验框架",
    "level": "编辑整理 + 用户经验",
    "area": "全国通用 / 城市和物件差异大",
    "users": "准备租房、搬家或改善居住条件的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "在留卡、收入证明、紧急联系人、银行账户、租赁合同等",
    "steps": "确定预算区域 → 查房源 → 提交审查 → 签约付款 → 开通生活设施 → 入住检查",
    "caution": "不要只看月租，初期费用、退租规则和保证会社要重点确认。",
    "link": "https://www.mlit.go.jp/",
    "page": "./move-in-utilities.html",
    "tags": [
      "水电燃气",
      "宽带",
      "搬家"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "bank-account",
    "title": "日本银行开户基础指南",
    "category": "bank-mobile",
    "status": "已核验框架",
    "level": "编辑整理 + 官方入口",
    "area": "全国通用 / 服务商差异大",
    "users": "需要办理银行、支付、手机卡、宽带的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "在留卡、住址、手机号、银行账户、支付方式等",
    "steps": "确认条件 → 比较服务 → 准备资料 → 线上或门店申请 → 保存合同和账号信息",
    "caution": "价格、套餐、审查条件变化快，页面需要定期复查。",
    "link": "https://www.soumu.go.jp/",
    "page": "./bank-mobile-card.html",
    "tags": [
      "银行",
      "开户",
      "生活"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "credit-card-basics",
    "title": "日本信用卡申请条件与审查要点",
    "category": "bank-mobile",
    "status": "已核验框架",
    "level": "编辑整理 + 官方入口",
    "area": "全国通用 / 服务商差异大",
    "users": "需要办理银行、支付、手机卡、宽带的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "在留卡、住址、手机号、银行账户、支付方式等",
    "steps": "确认条件 → 比较服务 → 准备资料 → 线上或门店申请 → 保存合同和账号信息",
    "caution": "价格、套餐、审查条件变化快，页面需要定期复查。",
    "link": "https://www.soumu.go.jp/",
    "page": "./bank-mobile-card.html",
    "tags": [
      "信用卡",
      "审查",
      "支付"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "mobile-sim",
    "title": "日本手机通信套餐选择与办理指南",
    "category": "bank-mobile",
    "status": "已核验框架",
    "level": "编辑整理 + 官方入口",
    "area": "全国通用 / 服务商差异大",
    "users": "需要办理银行、支付、手机卡、宽带的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "在留卡、住址、手机号、银行账户、支付方式等",
    "steps": "确认条件 → 比较服务 → 准备资料 → 线上或门店申请 → 保存合同和账号信息",
    "caution": "价格、套餐、审查条件变化快，页面需要定期复查。",
    "link": "https://www.soumu.go.jp/",
    "page": "./bank-mobile-card.html",
    "tags": [
      "手机卡",
      "通信",
      "格安SIM"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "apartment-network-unstable",
    "title": "公寓网络故障排查与改善方法",
    "category": "bank-mobile",
    "status": "已核验框架",
    "level": "编辑整理 + 官方入口",
    "area": "全国通用 / 服务商差异大",
    "users": "需要办理银行、支付、手机卡、宽带的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "在留卡、住址、手机号、银行账户、支付方式等",
    "steps": "确认条件 → 比较服务 → 准备资料 → 线上或门店申请 → 保存合同和账号信息",
    "caution": "价格、套餐、审查条件变化快，页面需要定期复查。",
    "link": "https://www.soumu.go.jp/",
    "tags": [
      "宽带",
      "网络",
      "公寓"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "health-insurance",
    "title": "国民健康保险怎么加入",
    "category": "medical",
    "status": "重点精编",
    "level": "官方信息 + 编辑精编",
    "area": "全国通用制度 / 保费和办理方式按居住地自治体",
    "users": "在日本有住址，未加入职场健康保险、未作为家属被扶养且不属于其他排除情形的人",
    "deadline": "取得或丧失国民健康保险资格等情况，原则上应在 14 日内向居住地自治体申报。",
    "docs": "在留卡等本人确认资料、My Number 资料、职场保险资格丧失或加入证明、世带相关资料、自治体指定申请书",
    "steps": "确认是否由公司参保 → 确认国保资格发生日 → 向自治体申请加入或退出 → 接收资格确认资料和保费通知 → 变化时及时申报",
    "caution": "国民健康保险不会因入职自动退出；延迟加入也可能从资格发生日追溯计算保费。",
    "link": "https://www.mhlw.go.jp/stf/newpage_21539.html",
    "tags": [
      "国保",
      "医疗",
      "区役所"
    ],
    "updated": "2026-07-20"
  },
  {
    "id": "how-to-see-doctor",
    "title": "日本就医流程与医疗费用结算",
    "category": "medical",
    "status": "重点精编",
    "level": "官方信息 + 编辑精编",
    "area": "全国通用基础流程 / 本页补充东京都中文就医入口",
    "users": "在日本出现身体不适，需要寻找诊所、医院、急诊或外语医疗支持的人",
    "deadline": "一般门诊按医疗机构受理时间预约；出现呼吸困难、意识异常、大量出血等紧急情况应立即拨打 119。",
    "docs": "My Number 保险证或有效资格确认资料、本人确认资料、用药记录、转诊信或检查结果；首次就诊可准备症状和过敏史",
    "steps": "判断紧急程度 → 按症状寻找诊疗科 → 预约并确认语言支持 → 挂号问诊检查 → 结算并到院外药局取药",
    "caution": "语言支持、初诊方式和是否需要介绍状因机构而异；不能用网站内容替代医生诊断或紧急救助。",
    "link": "https://www.iryou.teikyouseido.mhlw.go.jp/znk-web/juminkanja/S2300/initialize",
    "tags": [
      "看病",
      "诊所",
      "药局"
    ],
    "updated": "2026-07-20"
  },
  {
    "id": "child-allowance",
    "title": "儿童手当申请条件、材料与流程",
    "category": "medical",
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "全国通用 / 市区町村差异",
    "users": "需要看病、保险、儿童补助和育儿医疗支持的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "健康保险资料、在留卡、住民票、银行账户、My Number 相关资料等",
    "steps": "确认资格 → 找对应窗口或医疗机构 → 准备资料 → 申请或就诊 → 保存结果",
    "caution": "保险和儿童补助受地区、收入、年龄影响，必须按居住地确认。",
    "link": "https://www.mhlw.go.jp/",
    "tags": [
      "儿童手当",
      "孩子",
      "区役所"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "child-medical-certificate",
    "title": "儿童医疗费助成制度与办理方法",
    "category": "medical",
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "全国通用 / 市区町村差异",
    "users": "需要看病、保险、儿童补助和育儿医疗支持的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "健康保险资料、在留卡、住民票、银行账户、My Number 相关资料等",
    "steps": "确认资格 → 找对应窗口或医疗机构 → 准备资料 → 申请或就诊 → 保存结果",
    "caution": "保险和儿童补助受地区、收入、年龄影响，必须按居住地确认。",
    "link": "https://www.mhlw.go.jp/",
    "tags": [
      "儿童医疗证",
      "育儿",
      "医疗"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "child-school",
    "title": "外国儿童在日本入学与转学手续",
    "category": "education",
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "按居住地区教育委员会办理",
    "users": "带孩子来日本、准备入学转学或找日语支援的家庭",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "在留卡、护照、住民票、前学校资料、孩子语言情况说明等",
    "steps": "完成住所登记 → 联系教育委员会 → 确认学区和年级 → 面谈/提交资料 → 入学准备",
    "caution": "学校安排、翻译和日语支援资源差异很大。",
    "link": "https://www.mext.go.jp/",
    "tags": [
      "孩子",
      "入学",
      "教育委员会"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "japanese-support-school",
    "title": "外国儿童入学与日语学习支持",
    "category": "education",
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "按居住地区教育委员会办理",
    "users": "带孩子来日本、准备入学转学或找日语支援的家庭",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "在留卡、护照、住民票、前学校资料、孩子语言情况说明等",
    "steps": "完成住所登记 → 联系教育委员会 → 确认学区和年级 → 面谈/提交资料 → 入学准备",
    "caution": "学校安排、翻译和日语支援资源差异很大。",
    "link": "https://www.mext.go.jp/",
    "tags": [
      "日语支援",
      "学校",
      "孩子"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "suica-commuter-pass",
    "title": "Suica 与通勤定期券办理和使用",
    "category": "car-license",
    "status": "已核验框架",
    "level": "官方入口 + 用户经验",
    "area": "全国通用 / 都道府县差异",
    "users": "需要通勤出行、租车、换驾照、买车的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "日本驾照或外国驾照、在留卡、住民票、信用卡、停车资料等",
    "steps": "确认资格 → 准备资料 → 预约/申请 → 审查或考试 → 使用或领取结果",
    "caution": "驾照和车辆手续地区差异明显，要以警察署或驾照中心为准。",
    "link": "https://www.keishicho.metro.tokyo.lg.jp/menkyo/index.html",
    "tags": [
      "Suica",
      "定期券",
      "交通"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "car-share",
    "title": "Times CAR 与三井共享汽车注册和使用",
    "category": "car-license",
    "status": "已核验框架",
    "level": "官方入口 + 用户经验",
    "area": "全国通用 / 都道府县差异",
    "users": "需要通勤出行、租车、换驾照、买车的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "日本驾照或外国驾照、在留卡、住民票、信用卡、停车资料等",
    "steps": "确认资格 → 准备资料 → 预约/申请 → 审查或考试 → 使用或领取结果",
    "caution": "驾照和车辆手续地区差异明显，要以警察署或驾照中心为准。",
    "link": "https://www.keishicho.metro.tokyo.lg.jp/menkyo/index.html",
    "tags": [
      "租车",
      "Times",
      "出行"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "license-conversion",
    "title": "中国驾照换领日本驾照办理指南",
    "category": "car-license",
    "status": "高风险需复查",
    "level": "官方入口 + 用户经验",
    "area": "全国通用 / 都道府县差异",
    "users": "需要通勤出行、租车、换驾照、买车的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "日本驾照或外国驾照、在留卡、住民票、信用卡、停车资料等",
    "steps": "确认资格 → 准备资料 → 预约/申请 → 审查或考试 → 使用或领取结果",
    "caution": "驾照和车辆手续地区差异明显，要以警察署或驾照中心为准。",
    "link": "https://www.keishicho.metro.tokyo.lg.jp/menkyo/index.html",
    "page": "./driving-license-japan.html",
    "tags": [
      "驾照",
      "外免切替",
      "练车"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "driving-camp-license",
    "title": "合宿免许介绍和选择建议",
    "category": "car-license",
    "status": "高风险需复查",
    "level": "编辑整理 + 用户经验",
    "area": "全国通用 / 驾校差异大",
    "users": "无法换领驾照、想从零考日本驾照或能连续请假参加合宿的人",
    "deadline": "按驾校入校日、考试安排和个人假期确认。合宿周期、费用和保证范围会因学校、季节和考试结果变化。",
    "docs": "在留卡、住民票、本人确认资料、眼镜或隐形眼镜、报名资料、支付方式等",
    "steps": "确认是否能外免切替 → 比较通学和合宿 → 确认指定驾校、语言支持、费用和保证范围 → 报名入校 → 完成课程和考试",
    "caution": "合宿免许不是外免切替。外籍申请人要提前确认语言支持、住民票、在留资格、考试语言、追加费用和取消规则。",
    "link": "https://www.npa.go.jp/policies/application/license_renewal/have_DL_issed_another_country.html",
    "page": "./driving-license-japan.html#camp",
    "tags": [
      "合宿免许",
      "驾校",
      "日本驾照"
    ],
    "updated": "2026-07-14"
  },
  {
    "id": "buy-car-parking-certificate",
    "title": "日本购车的车库证明办理指南",
    "category": "car-license",
    "status": "已核验框架",
    "level": "官方入口 + 用户经验",
    "area": "全国通用 / 都道府县差异",
    "users": "需要通勤出行、租车、换驾照、买车的人",
    "deadline": "不同事项的期限要求不同，请在办理前查看对应官方说明。",
    "docs": "日本驾照或外国驾照、在留卡、住民票、信用卡、停车资料等",
    "steps": "确认资格 → 准备资料 → 预约/申请 → 审查或考试 → 使用或领取结果",
    "caution": "驾照和车辆手续地区差异明显，要以警察署或驾照中心为准。",
    "link": "https://www.keishicho.metro.tokyo.lg.jp/menkyo/index.html",
    "tags": [
      "买车",
      "停车证明",
      "车库"
    ],
    "updated": "2026-07-09"
  }
];

const officialLinks = [
  {
    "name": "出入国在留管理厅",
    "type": "签证 / 在留",
    "url": "https://www.moj.go.jp/isa/index.html",
    "desc": "签证更新、在留手续、申请书下载等官方入口。"
  },
  {
    "name": "外国人生活支援门户",
    "type": "生活 / 就劳",
    "url": "https://www.moj.go.jp/isa/support/portal/index.html",
    "desc": "入管厅面向外国人的生活与就劳支援入口。"
  },
  {
    "name": "东京都外国人生活指南",
    "type": "生活支援",
    "url": "https://tabunka.tokyo-tsunagari.or.jp/",
    "desc": "东京都多语言生活信息和咨询资源。"
  },
  {
    "name": "总务省外国人住民制度",
    "type": "住所登记",
    "url": "https://www.soumu.go.jp/main_sosiki/jichi_gyousei/c-gyousei/zairyu.html",
    "desc": "外国人住民、住民基本台账相关制度说明。"
  },
  {
    "name": "厚生劳动省",
    "type": "医疗 / 保险 / 年金",
    "url": "https://www.mhlw.go.jp/",
    "desc": "医疗、保险、年金、劳动相关官方信息。"
  },
  {
    "name": "日本年金机构",
    "type": "年金",
    "url": "https://www.nenkin.go.jp/",
    "desc": "国民年金、厚生年金等制度和手续入口。"
  },
  {
    "name": "文部科学省",
    "type": "教育",
    "url": "https://www.mext.go.jp/",
    "desc": "学校教育、外国儿童就学等相关官方信息。"
  },
  {
    "name": "儿童家庭厅",
    "type": "育儿 / 儿童手当",
    "url": "https://www.cfa.go.jp/",
    "desc": "儿童手当、育儿政策等官方信息。"
  },
  {
    "name": "警视厅驾照页面",
    "type": "驾照",
    "url": "https://www.keishicho.metro.tokyo.lg.jp/menkyo/index.html",
    "desc": "东京都驾照、考试、外免切替相关入口。"
  },
  {
    "name": "UR 都市机构",
    "type": "住房",
    "url": "https://www.ur-net.go.jp/",
    "desc": "UR 租房信息入口。"
  },
  {
    "name": "日本邮政银行",
    "type": "银行",
    "url": "https://www.jp-bank.japanpost.jp/",
    "desc": "ゆうちょ银行开户和服务信息。"
  },
  {
    "name": "JR East Suica",
    "type": "交通",
    "url": "https://www.jreast.co.jp/",
    "desc": "Suica、定期券和铁路相关入口。"
  }
];
