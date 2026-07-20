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

// V1-M3：把首批概要升级为完整指南，并补齐至 50 篇。
const v1M3Overrides = {
  "reentry-permit": {area:"全国通用 / 视个人在留期限和离境长度",users:"持在留卡并计划暂时离开日本后返回的中长期在留者",deadline:"一般再入国许可须在出境前申请；视同再入国许可原则上须在离境后 1 年内且在留期限内返回。",docs:"有效护照、在留卡、再入国出国记录；申请一般许可时另备申请书和说明资料",steps:"核对返日日期与在留期限 → 判断许可类型 → 出境时完成再入国记录 → 期限内持有效证件返日",caution:"视同再入国许可的一年上限不会延长在留期限，超期后不能在海外补办。",link:"https://www.moj.go.jp/isa/immigration/procedures/minashisainyukoku_00001.html"},
  "moving-change-address": {area:"全国通用 / 窗口按原住址和新住址自治体",users:"在日本国内搬家并需要更新住民登记和生活服务地址的人",deadline:"转入或转居通常应在实际搬家后 14 日内办理，转出按原自治体规定期限提交。",docs:"在留卡、My Number 卡、转出证明或线上记录、全体迁入成员资料",steps:"判断搬家类型 → 办理转出 → 新址办理转入或转居 → 更新证件、金融和公共服务",caution:"邮局转寄和银行地址更新不能代替法定住民异动手续。",link:"https://myna.go.jp/html/moving_oss.html"},
  "seal-signature": {area:"按住民登记所在地自治体",users:"因车辆、不动产或其他重大合同需要印鉴登记或印鉴证明的人",deadline:"无统一期限；应在确认提交方确实要求后办理。",docs:"拟登记印章、在留卡等本人确认资料、自治体申请表；代理时另备指定文件",steps:"确认是否需要实印 → 查看自治体印章规格 → 登记并领取印鉴登记证 → 按需申请印鉴证明",caution:"普通印章、签名和登记实印用途不同；实印与登记证应分开妥善保管。",link:"https://www.city.shinjuku.lg.jp/todokede/koseki03_000005.html"},
  "renting-home": {area:"全国通用 / 房源、城市和管理公司条件不同",users:"准备在日本长期租住民间住宅或比较 UR 等替代方案的人",deadline:"建议在希望入住日前 3 至 6 周开始；签约、付款和解约日期以书面文件为准。",docs:"在留卡、护照、住民票、在职或收入资料、日本电话、紧急联系人和支付资料",steps:"确定预算区域 → 确认可接受外国籍房源 → 看房申请并审查 → 阅读重要事项 → 签约交房",caution:"不要只比较月租，必须核对初期费用、保证、短期解约和退租特约。",link:"https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000017.html"},
  "key-money-deposit": {area:"全国通用 / 费用按房源合同",users:"比较租房初期费用、月度固定费用和退租结算的人",deadline:"审查通过后、正式签约付款前完成逐项核对。",docs:"初期费用明细、重要事项说明、合同草案、保证与保险条款",steps:"合计一次性费用 → 区分可退与不退 → 对照合同特约 → 确认后付款并留凭证",caution:"零敷金零礼金不等于成本低，清洁费、保证费和短期解约金可能更高。",link:"https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000020.html"},
  "guarantor-company": {area:"全国通用 / 方案由管理公司和保证公司决定",users:"租房申请中被要求加入家赁债务保证服务的人",deadline:"提交租房申请时办理，签约前确认费用和追偿条款。",docs:"在留卡、收入或在学资料、日本电话、单位信息、紧急联系人和银行账户",steps:"核对保证方案 → 提交一致资料 → 配合电话审查 → 阅读追偿及更新条款",caution:"保证公司代付欠租后通常仍会向承租人追偿，也不一定免除紧急联系人要求。",link:"https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000166.html"},
  "ur-housing": {area:"UR 有房源的地区 / 收入和在留条件按官方规则",users:"希望降低礼金、中介费、更新费和传统保证人门槛的租房者",deadline:"临时申请后须在 UR 指定期限内看房、交材料和签约。",docs:"在留卡、住民票、收入或储蓄证明、同住关系资料和 UR 指定文件",steps:"检查申请资格 → 搜索并临时申请 → 实地看房 → 提交材料审查 → 付款签约",caution:"UR 不等于所有房源都便宜，热门位置、楼龄、设备和共益费仍需比较。",link:"https://www.ur-net.go.jp/chintai/sp/rent/requirements/"},
  "utilities-internet": {area:"全国通用 / 供应商和建筑设备按地址",users:"已签租约并准备交钥匙、入住或搬家的住户",deadline:"建议交钥匙前一至两周预约，网络施工应更早确认。",docs:"完整地址和房号、入住日、契约人资料、支付方式、建筑网络与施工许可信息",steps:"向中介确认现状 → 预约水电燃气和网络 → 入住现场核对设备 → 保存客户编号与解约规则",caution:"燃气开栓通常需要在场，光纤入楼不代表房间无需施工。",link:"https://www.enecho.meti.go.jp/category/electricity_and_gas/electric/system_reform006/"},
  "bank-account": {area:"全国通用 / 各银行和开户渠道条件不同",users:"已完成住民登记并需工资入账、房租扣款或日常转账的外国居民",deadline:"无统一期限；建议住址、日本电话和职业资料稳定后尽快办理。",docs:"在留卡、护照、住民票或 My Number 资料、日本电话、在职在学和交易目的资料",steps:"按用途选择银行 → 确认线上或窗口条件 → 如实提交审查 → 收卡并设置安全措施",caution:"不得出租、出售或借用账户；在留、姓名和地址变化后应主动更新银行资料。",link:"https://www.fsa.go.jp/user/livinginjapan.html"},
  "credit-card-basics": {area:"全国通用 / 审查由发卡公司独立决定",users:"已有日本住址、电话和银行账户并希望建立日常信用支付的人",deadline:"无统一期限；基础资料稳定后再申请，避免短期大量提交。",docs:"在留卡等本人确认、日本住址电话、银行账户、职业和收入信息",steps:"选择适合卡片 → 如实申请 → 核对付款设置 → 每月检查账单与安全通知",caution:"特别确认リボ払い、分期手续费、年费和海外交易费，不向任何人提供短信验证码。",link:"https://www.caa.go.jp/policies/policy/consumer_policy/caution/caution_039"},
  "mobile-sim": {area:"全国通用 / 覆盖和门店按运营商",users:"需要日本手机号、数据通信或携号转网的居民",deadline:"可在抵日前确认设备，抵日取得所需本人资料后办理。",docs:"在留卡、住址、兼容且已解锁手机、信用卡或银行账户、MNP 信息（适用时）",steps:"确认设备兼容 → 比较覆盖和真实月成本 → 官方渠道实名申请 → 开通后测试通话短信数据",caution:"促销结束价、附加服务、终端分期、eSIM 重发和解约条件都应写入比较。",link:"https://www.soumu.go.jp/menu_seisaku/ictseisaku/keitai_portal/"},
  "apartment-network-unstable": {area:"全国通用 / 故障点可能在房间、楼栋或运营商",users:"遇到晚高峰拥堵、Wi-Fi 断线、延迟或速度不稳定的住户",deadline:"持续影响工作或安全设备时立即记录并报障；施工前先取得管理方同意。",docs:"运营商客户编号、故障时间、不同设备和有线无线测速、路由器与墙口照片",steps:"查看故障公告 → 重启并做有线对照 → 优化室内网络 → 带记录联系运营商和管理公司",caution:"只测一次峰值无法定位问题，未经许可不得在租赁房屋打孔或改动线路。",link:"https://www.soumu.go.jp/main_sosiki/joho_tsusin/d_syohi/shohi.htm"},
  "child-allowance": {area:"全国制度 / 由居住地自治体或公务员单位受理",users:"在日本养育符合年龄条件儿童的监护人",deadline:"出生或迁入后应尽快申请；迟延可能影响可领取月份。",docs:"认定申请、本人确认、My Number、申请人银行账户及家庭情况资料",steps:"确认申请人和受理机关 → 出生迁入后申请 → 补充家庭与账户资料 → 保存认定并申报变化",caution:"不会仅因住民登记自动发放；跨自治体搬家通常需在新住址重新申请。",link:"https://www.cfa.go.jp/policies/kokoseido/jidouteate/"},
  "child-medical-certificate": {area:"自治体制度 / 年龄与负担规则因地区不同",users:"已加入健康保险并希望申请儿童医疗费助成的家庭",deadline:"出生、迁入或保险资格建立后尽快申请；返还申请另有期限。",docs:"儿童保险资格、监护人和儿童本人资料、My Number、账户；返还时需领收书",steps:"查看居住地制度 → 完成健康保险 → 申请医疗证 → 就医同时出示 → 必要时申请返还",caution:"医疗证不能替代健康保险资格，迁出后旧自治体医疗证通常失效。",link:"https://www.fukushi.metro.tokyo.lg.jp/seikatsu/josei/marunyu"},
  "child-school": {area:"全国公立义务教育框架 / 由居住地教育委员会安排",users:"希望外国籍适龄儿童进入日本公立小学或初中的家庭",deadline:"确定住址后尽早咨询；学期中转入也应及时办理。",docs:"儿童与监护人在留卡、住民票、护照、原学校在学与成绩资料、健康信息",steps:"向教育委员会提出就学 → 提交学习经历 → 确定学校年级 → 面谈并确认日语支持",caution:"外国籍家庭通常仍需明确提出就学意愿，不要只等待自动通知。",link:"https://www.mext.go.jp/a_menu/shotou/clarinet/003/1320860.htm"},
  "japanese-support-school": {area:"按教育委员会和学校资源",users:"日常或学科日语需要支持的外国儿童及其监护人",deadline:"入学或转学时主动提出，之后按学习情况定期复查。",docs:"既往课程和成绩、日语学习经历、母语能力、家庭语言和支援需求资料",steps:"申请语言与学习评估 → 确认支援计划 → 定期与学校复盘 → 提前准备升学",caution:"日常会话能力不代表能理解学科内容，应兼顾日语支持与普通课堂学习。",link:"https://www.mext.go.jp/a_menu/shotou/clarinet/main7_a2.htm"},
  "suica-commuter-pass": {area:"首都圈及对应交通 IC 可用区域",users:"日常乘车或需要通勤、通学定期券的人",deadline:"使用前购买；定期券按开始日和期限设置，退款按发行方规则。",docs:"区间和经由、现有 IC 卡、支付资料；通学定期另需学校证明",steps:"估算单次与定期成本 → 确认路线发行方 → 选择实体或手机卡 → 购买后核对区间期限",caution:"定期经由以外的乘车可能另扣费，无记名卡遗失通常难以恢复余额。",link:"https://www.jreast.co.jp/suica/"},
  "car-share": {area:"运营商设站地区 / 驾驶规则全国通用",users:"持日本有效驾照并偶尔需要短时用车的人",deadline:"用车前完成会员与驾照审查；每次按预约时间取还。",docs:"日本驾驶证、本人确认、信用卡、日本手机号和邮箱",steps:"比较时间里程与补偿 → 注册审查 → 预约取车并拍照 → 按时还车并报告异常",caution:"基础补偿不一定覆盖免赔和 NOC，未登记驾驶人不得驾驶。",link:"https://www.npa.go.jp/bureau/traffic/index.html"},
  "license-conversion": {area:"按住址地都道府县警察办理 / 本页重点参考东京",users:"持有效中国驾驶证并能证明领证后在中国停留至少三个月的日本居民",deadline:"应在中国驾照有效期内预约申请；材料、知识和技能确认规则以申请时为准。",docs:"中国驾照、认可日文翻译、新旧护照、住民票、在留卡、出入境与领证经历证明",steps:"查最新预约材料 → 准备翻译和停留证明 → 材料与适性审查 → 知识技能确认 → 领日本驾照",caution:"东京手续已于 2025 年 10 月调整，且页面持续更新；不存在合法“包过”。",link:"https://www.keishicho.metro.tokyo.lg.jp/menkyo/menkyo/kokugai/kokugai05.html"},
  "driving-camp-license": {area:"全国指定驾校 / 正式考试回住址地办理",users:"计划集中住宿学习并从零取得日本普通驾照的人",deadline:"旺季需提前数月；入校日、毕业保证和正式考试期限按学校及法规。",docs:"住民票、在留卡、眼镜、既有驾照及驾校指定资料",steps:"核实指定驾校与总费用 → 确认外国籍和语言条件 → 完成课程与校内考试 → 回住址地参加本免考试",caution:"合宿毕业不等于取得正式驾照，补考、延长住宿和退校费用必须看合同。",link:"https://www.zensiren.or.jp/"},
  "buy-car-parking-certificate": {area:"全国制度 / 东京警察与运输支局要求",users:"准备在东京购买普通车或轻汽车并办理停车与注册的人",deadline:"普通车通常应在注册交付前取得车库证明；证明有效期和交付日按警察规则。",docs:"车库证明申请、位置与配置图、停车使用权、车辆资料、住址或印鉴资料",steps:"确认合规停车位 → 申请车库证明 → 办车辆注册保险税费 → 交车核对全部文件",caution:"普通车证明和轻汽车届出不同，先购车后找停车位可能延误交付。",link:"https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/kotsu/hokan/syako_tetsuzuki/jidousha_syomei.html"}
};

Object.entries(v1M3Overrides).forEach(([id, values]) => {
  const guide = guides.find(item => item.id === id);
  if (guide) Object.assign(guide, values, {status:"重点精编", level:"官方信息 + 编辑精编", updated:"2026-07-20"});
});

const addV1M3Guide = (id,title,category,users,deadline,docs,steps,caution,link,tags,area="全国通用 / 个人与地区条件需确认") => ({
  id,title,category,status:"重点精编",level:"官方信息 + 编辑精编",area,users,deadline,docs,steps,caution,link,tags,updated:"2026-07-20"
});

guides.push(
  addV1M3Guide("visit-japan-web","Visit Japan Web 填写与入境使用指南","arrival","准备赴日并希望提前完成入境审查和海关登记的人","应在抵日前完成并在行程或申报内容变化后更新。","护照、航班、日本地址、签证或在留信息、携带品申报资料","官方入口建账户 → 登记行程本人 → 完成入境海关项目 → 保存二维码并携带原件","Visit Japan Web 免费且不是签证；只使用 digital.go.jp 官方入口。","https://services.digital.go.jp/visit-japan-web/",["入境","海关","二维码"]),
  addV1M3Guide("customs-baggage-entry","入境行李、食品药品与海关申报","arrival","携带行李、后送行李、食品、药品或较大金额支付手段入境的人","在出发前核对限制，并在入境通关时如实申报。","护照、携带品申告、购买凭证、运单、处方成分及必要许可资料","出发前分类盘点 → 准备证明 → 入境如实申报 → 保存后送行李记录","肉制品、植物和部分药品限制严格；不确定时应主动申报咨询。","https://www.customs.go.jp/kaigairyoko/shinkokusho.htm",["海关","行李","食品药品"]),
  addV1M3Guide("airport-residence-card","机场领取在留卡与现场核对","arrival","以中长期在留身份首次入境并领取或等待交付在留卡的人","领取当场核对；确定住址后按规定在 14 日内申报。","护照、签证或在留资格资料、入境文件、资格外活动申请资料（适用时）","确认交付对象 → 领取并核对卡面 → 安全保管 → 确定住址后办理登记","未现场领卡不等于无需申报住址，应按护照标注完成后日交付流程。","https://www.moj.go.jp/isa/applications/procedures/whatzairyu_00001.html",["机场","在留卡","入境"]),
  addV1M3Guide("change-residence-status","在留资格变更申请指南","visa","因留学就业、家庭或其他活动变化而需要更换在留资格的人","应在开始新活动前申请，并同时留意现有在留期限。","申请书、照片、护照、在留卡、学历履历、合同及所属机构资料","判断目标资格 → 核对当前允许活动 → 按类别准备材料 → 提交补件并领取结果","获批前不得擅自从事超出现有资格范围的活动，审查结果不能承诺。","https://www.moj.go.jp/isa/applications/procedures/16-2.html",["在留资格","变更","入管"]),
  addV1M3Guide("permanent-residence-basics","日本永住许可：条件、材料与申请前检查","visa","准备按一般、配偶、定住或高度人才等路径申请永住的人","无统一申请期限；2027 年 4 月前后申请须核对修订指南。","申请表、护照在留卡、住民票、身份关系、生计、税务、年金保险和保证资料","确认路径 → 检查多年履行记录 → 按清单取证 → 提交后维持现有在留合规","居住年限只是条件之一；税、年金和保险是否按期履行是重要审查内容。","https://www.moj.go.jp/isa/applications/procedures/eizyuu_00001.html",["永住","税务","社会保险"]),
  addV1M3Guide("choose-tokyo-area","东京租房区域与通勤选择方法","housing","需要在预算、通勤、安全和家庭生活之间选择东京居住区域的人","建议在正式看房前完成区域初筛，并在申请前实地核对。","工作地点、预算、通勤限制、灾害地图、生活设施和家庭需求清单","定义条件 → 按线路筛站 → 核对生活防灾 → 高峰和夜间实地走访","行政区或车站名不能代表实际体验，应按门到门时间和总成本判断。","https://disaportal.gsi.go.jp/maps/",["东京区域","通勤","防灾"]),
  addV1M3Guide("suumo-homes-search","使用 SUUMO、HOME'S 查找租房房源","housing","准备通过日本房产门户建立候选房源并联系中介的人","房源变化快，收藏后应尽快让中介向管理公司二次确认。","预算、车站、房型、入住日、设备、外国籍受理与初期费用询问表","设置两组条件 → 检查详情更新时间 → 合并重复房源 → 中介确认后看房","门户信息不是最终合同条件，警惕站外私聊、私人账户付款和异常低价。","https://suumo.jp/chintai/",["SUUMO","HOME'S","找房"]),
  addV1M3Guide("rental-contract-check","重要事项说明与租赁合同核对","housing","租房审查通过、即将听取重要事项说明和签署合同的人","必须在签约付款前理解并确认全部正文、特约和费用。","重要事项说明、合同草案、费用明细、设备表、保证保险及附属条款","提前读草案 → 确认契约类型 → 对照费用责任 → 理解后签署并保存完整文件","口头承诺必须写入文件；普通借家与定期借家到期规则不同。","https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000023.html",["重要事项","合同","租房"]),
  addV1M3Guide("key-handover-inspection","交钥匙与入住检查记录","housing","已签约并准备领取钥匙、检查空房状态和设备的人","交钥匙当天检查，并在合同或管理公司指定期限内报告异常。","钥匙清单、入住检查表、设备表、手机、仪表和管理公司联系方式","拍未搬入全景 → 测试设备 → 记录仪表损伤 → 按指定渠道提交异常","报修前先联系管理方；照片要同时包含位置全景和损伤近照。","https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000026.html",["交钥匙","入住检查","取证"]),
  addV1M3Guide("move-out-restoration","退租、原状恢复与敷金结算","housing","准备解约搬出、参加退去立会或核对敷金扣款的人","按合同提前通知，返还和异议期限以合同及管理方流程为准。","合同特约、解约申请、入住照片、维修记录、钥匙和最终仪表资料","提交解约 → 清空清扫 → 立会记录 → 返还钥匙 → 核对扣款明细","不要未经同意自行大修；对扣款可要求项目、计算和责任依据。","https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000020.html",["退租","原状恢复","敷金"]),
  addV1M3Guide("bank-language-support","外国居民银行选择与语言支持","bank-mobile","需要比较工资入账、ATM、汇款、应用语言和柜台支持的外国居民","建议开户前联系候选网点确认最新受理和语言安排。","工资房租需求、ATM 区域、汇款频率、语言支持和在留更新方式清单","确定核心需求 → 查官方外国客户页 → 联系网点确认 → 保留备用支付渠道","有多语言网页不代表每个网点都有中文柜员，实际支持需提前确认。","https://www.fsa.go.jp/user/livinginjapan.html",["银行选择","语言支持","汇款"]),
  addV1M3Guide("overseas-card-emergency","抵日前海外信用卡与应急支付准备","bank-mobile","尚未建立日本银行和手机支付、需要落地备用资金的人","应在出发前确认境外支付、验证、取现和挂失方式。","本人国际信用卡、发卡行应用、境外电话、日元现金和第二支付渠道","确认境外设置 → 分开放置卡与现金 → 优先日元结算 → 尽快建立日本支付","海外卡并非所有场景可用，且取现、换汇和动态货币转换可能费用较高。","https://www.caa.go.jp/policies/policy/consumer_policy/caution/internet/trouble/payment.html",["海外卡","应急支付","现金"]),
  addV1M3Guide("clinic-hospital-emergency","诊所、医院与急诊的选择方法","medical","在日本需要普通门诊、夜间就医或判断是否呼叫救护车的人","危急症状立即拨打 119；普通门诊先确认受理时间和预约。","保险资格、本人资料、用药手册、症状记录、现金或支付方式","判断紧急程度 → 选择诊所急诊 → 电话确认 → 就诊并保存处方检查资料","不要为了寻找中文医院延误危急症状，大医院无介绍状可能收取额外费用。","https://www.iryou.teikyouseido.mhlw.go.jp/znk-web/juminkanja/S2300/initialize",["诊所","急诊","119"]),
  addV1M3Guide("social-insurance-comparison","公司社会保险与国民健康保险如何衔接","medical","入职、退职或判断家属扶养与国保资格的居民", "资格发生或丧失后应及时办理；国保届出原则上 14 日内。","My Number、年金号码、就业与退职资料、保险资格取得或丧失证明、家属资料","确认公司资格日 → 判断家属扶养 → 办理国保加入退出 → 核对工资和年金记录","职场保险生效后国保不会自动退出，健康保险与年金也不是同一个手续。","https://www.mhlw.go.jp/stf/newpage_21539.html",["社会保险","国民健康保险","厚生年金"]),
  addV1M3Guide("nursery-kindergarten-basics","保育园、幼稚园与认定こども园申请","education","有学龄前儿童并需要教育、长时间保育或认定申请的家庭","四月入园通常提前数月申请，中途入园按自治体每月截止日。","家庭与儿童资料、就业或其他保育必要性证明、健康资料和志愿清单","比较设施类型 → 查年度指南 → 参观排序志愿 → 提交并准备备选方案","无偿化不等于餐费、延长、用品全部免费，名额和利用调整由地区决定。","https://www.cfa.go.jp/policies/kokoseido/kodomoen/gaiyou/",["保育园","幼稚园","认定こども园"]),
  addV1M3Guide("rental-car-basics","在日本租车：驾照、保险与取还车","car-license","准备在日本短期租车并需确认驾照效力和保险的人","预约前确认合法驾驶资格，事故发生时立即报警并联系租车公司。","有效日本驾照或符合日本规则的外国驾驶证件、护照、信用卡和预约资料","确认驾照效力 → 选择车辆补偿 → 取车检查拍照 → 安全驾驶并按时归还","中国大陆驾照加普通翻译不能直接在日本驾驶；免赔方案也未必覆盖 NOC。","https://www.npa.go.jp/policies/application/license_renewal/have_DL_issed_another_country.html",["租车","驾照","保险"]),
  addV1M3Guide("car-purchase-process","日本购车流程与长期养车成本","car-license","准备购买新车或中古车并评估停车、保险和持续成本的人","停车、保险和注册应在交车前完成，税费以车辆登记和交付时制度为准。","本人住址或印鉴资料、驾照、支付贷款、车辆状态、停车、保险和注册文件","算总成本 → 核验车辆商家 → 办停车保险注册 → 交车核对全部文件","不要只看车价或月供；自赔责保障有限，贷款还要确认所有者名义和总支付。","https://www.oss.mlit.go.jp/portal/beginner/tetsuduki-shurui/index.html",["购车","中古车","养车成本"])
);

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
