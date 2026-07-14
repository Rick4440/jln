const categories = [
  {
    "id": "arrival",
    "icon": "🧭",
    "title": "来日后手续",
    "desc": "在留卡确认、住所登记、保险及生活账户办理。"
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
    "title": "住房与搬迁",
    "desc": "租赁合同、初期费用、保证会社、入住及退租手续。"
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
    "title": "医疗、保险与福利",
    "desc": "国民健康保险、社会保险、就医及儿童相关补助。"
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
    "title": "来日本后 14 天内必须做什么",
    "category": "arrival",
    "status": "已核验框架",
    "level": "官方入口 + 编辑整理",
    "area": "全国通用 / 地区有差异",
    "users": "刚来日本或刚搬家的用户",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
    "docs": "在留卡、护照、住址资料、申请表等",
    "steps": "确认自身情况 → 查官方入口 → 准备材料 → 到窗口或线上办理 → 保存证明和结果",
    "caution": "不同市区町村要求可能不同，首次办理前建议看官方页面或电话确认。",
    "link": "https://www.moj.go.jp/isa/index.html",
    "page": "./arrival-14-days.html",
    "tags": [
      "新人",
      "14天",
      "清单"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "residence-card-basics",
    "title": "在留卡怎么看，哪些信息最重要",
    "category": "arrival",
    "status": "已核验框架",
    "level": "官方入口 + 编辑整理",
    "area": "全国通用 / 地区有差异",
    "users": "刚来日本或刚搬家的用户",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
    "docs": "在留卡、护照、住址资料、申请表等",
    "steps": "确认自身情况 → 查官方入口 → 准备材料 → 到窗口或线上办理 → 保存证明和结果",
    "caution": "不同市区町村要求可能不同，首次办理前建议看官方页面或电话确认。",
    "link": "https://www.moj.go.jp/isa/index.html",
    "tags": [
      "在留卡",
      "身份",
      "入境"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "new-address-registration",
    "title": "区役所转入届 / 住所登记流程",
    "category": "arrival",
    "status": "已核验框架",
    "level": "官方入口 + 编辑整理",
    "area": "全国通用 / 地区有差异",
    "users": "刚来日本或刚搬家的用户",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
    "docs": "在留卡、护照、住址资料、申请表等",
    "steps": "确认自身情况 → 查官方入口 → 准备材料 → 到窗口或线上办理 → 保存证明和结果",
    "caution": "不同市区町村要求可能不同，首次办理前建议看官方页面或电话确认。",
    "link": "https://www.moj.go.jp/isa/index.html",
    "tags": [
      "区役所",
      "住民登记",
      "转入届"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "resident-record",
    "title": "住民票怎么开，什么时候需要",
    "category": "arrival",
    "status": "已核验框架",
    "level": "官方入口 + 编辑整理",
    "area": "全国通用 / 地区有差异",
    "users": "刚来日本或刚搬家的用户",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
    "docs": "在留卡、护照、住址资料、申请表等",
    "steps": "确认自身情况 → 查官方入口 → 准备材料 → 到窗口或线上办理 → 保存证明和结果",
    "caution": "不同市区町村要求可能不同，首次办理前建议看官方页面或电话确认。",
    "link": "https://www.moj.go.jp/isa/index.html",
    "tags": [
      "住民票",
      "区役所",
      "材料"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "mynumber-card",
    "title": "My Number 卡要不要办",
    "category": "arrival",
    "status": "已核验框架",
    "level": "官方入口 + 编辑整理",
    "area": "全国通用 / 地区有差异",
    "users": "刚来日本或刚搬家的用户",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
    "docs": "在留卡、护照、住址资料、申请表等",
    "steps": "确认自身情况 → 查官方入口 → 准备材料 → 到窗口或线上办理 → 保存证明和结果",
    "caution": "不同市区町村要求可能不同，首次办理前建议看官方页面或电话确认。",
    "link": "https://www.moj.go.jp/isa/index.html",
    "tags": [
      "My Number",
      "便利店",
      "长期生活"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "work-visa-renewal",
    "title": "技术・人文知识・国际业务：在留期间更新指南",
    "category": "visa",
    "status": "高风险需复查",
    "level": "官方入口 + 专业复核建议",
    "area": "全国通用 / 个人差异大",
    "users": "持有或准备申请日本在留资格的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
    "docs": "申请书、照片、护照、在留卡、收入和公司/学校相关资料等",
    "steps": "确认在留期限 → 对照官方材料 → 准备本人和机构资料 → 提交入管 → 等待审查",
    "caution": "签证类信息风险较高，不能承诺结果，必要时咨询行政书士。",
    "link": "https://www.moj.go.jp/isa/applications/procedures/",
    "tags": [
      "签证",
      "续签",
      "入管"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "family-stay-renewal",
    "title": "家族滞在续签材料思路",
    "category": "visa",
    "status": "已核验框架",
    "level": "官方入口 + 专业复核建议",
    "area": "全国通用 / 个人差异大",
    "users": "持有或准备申请日本在留资格的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
    "docs": "申请书、照片、护照、在留卡、收入和公司/学校相关资料等",
    "steps": "确认在留期限 → 对照官方材料 → 准备本人和机构资料 → 提交入管 → 等待审查",
    "caution": "签证类信息风险较高，不能承诺结果，必要时咨询行政书士。",
    "link": "https://www.moj.go.jp/isa/applications/procedures/",
    "tags": [
      "家族滞在",
      "续签",
      "材料"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "permission-activity",
    "title": "资格外活动许可怎么理解",
    "category": "visa",
    "status": "高风险需复查",
    "level": "官方入口 + 专业复核建议",
    "area": "全国通用 / 个人差异大",
    "users": "持有或准备申请日本在留资格的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
    "docs": "申请书、照片、护照、在留卡、收入和公司/学校相关资料等",
    "steps": "确认在留期限 → 对照官方材料 → 准备本人和机构资料 → 提交入管 → 等待审查",
    "caution": "签证类信息风险较高，不能承诺结果，必要时咨询行政书士。",
    "link": "https://www.moj.go.jp/isa/applications/procedures/",
    "tags": [
      "打工",
      "资格外活动",
      "留学生"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "reentry-permit",
    "title": "离开日本前再入国要注意什么",
    "category": "visa",
    "status": "已核验框架",
    "level": "官方入口 + 专业复核建议",
    "area": "全国通用 / 个人差异大",
    "users": "持有或准备申请日本在留资格的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "课税证明书和纳税证明书区别",
    "category": "visa",
    "status": "已核验框架",
    "level": "官方入口 + 专业复核建议",
    "area": "全国通用 / 个人差异大",
    "users": "持有或准备申请日本在留资格的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
    "docs": "申请书、照片、护照、在留卡、收入和公司/学校相关资料等",
    "steps": "确认在留期限 → 对照官方材料 → 准备本人和机构资料 → 提交入管 → 等待审查",
    "caution": "签证类信息风险较高，不能承诺结果，必要时咨询行政书士。",
    "link": "https://www.moj.go.jp/isa/applications/procedures/",
    "tags": [
      "课税证明",
      "纳税证明",
      "签证材料"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "national-pension-basics",
    "title": "年金要不要交，先怎么理解",
    "category": "city-office",
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "按居住地市区町村办理",
    "users": "需要办理住所、证明、税务、年金等手续的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
    "docs": "在留卡、本人确认资料、住址资料、申请表、手续费等",
    "steps": "确认窗口 → 准备材料 → 取号/预约 → 提交申请 → 领取证明或确认后续步骤",
    "caution": "区役所窗口和年度规则可能不同，要按居住地确认。",
    "link": "https://www.soumu.go.jp/main_sosiki/jichi_gyousei/c-gyousei/zairyu.html",
    "tags": [
      "年金",
      "区役所",
      "社保"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "moving-change-address",
    "title": "搬家后地址变更清单",
    "category": "city-office",
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "按居住地市区町村办理",
    "users": "需要办理住所、证明、税务、年金等手续的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "礼金、敷金、更新料是什么",
    "category": "housing",
    "status": "已核验框架",
    "level": "编辑整理 + 用户经验",
    "area": "全国通用 / 城市和物件差异大",
    "users": "准备租房、搬家或改善居住条件的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "保证会社是什么，为什么必须审查",
    "category": "housing",
    "status": "已核验框架",
    "level": "编辑整理 + 用户经验",
    "area": "全国通用 / 城市和物件差异大",
    "users": "准备租房、搬家或改善居住条件的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "UR 团地适合谁",
    "category": "housing",
    "status": "已核验框架",
    "level": "编辑整理 + 用户经验",
    "area": "全国通用 / 城市和物件差异大",
    "users": "准备租房、搬家或改善居住条件的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "搬家后水电煤和宽带怎么开通",
    "category": "housing",
    "status": "已核验框架",
    "level": "编辑整理 + 用户经验",
    "area": "全国通用 / 城市和物件差异大",
    "users": "准备租房、搬家或改善居住条件的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
    "docs": "在留卡、收入证明、紧急联系人、银行账户、租赁合同等",
    "steps": "确定预算区域 → 查房源 → 提交审查 → 签约付款 → 开通生活设施 → 入住检查",
    "caution": "不要只看月租，初期费用、退租规则和保证会社要重点确认。",
    "link": "https://www.mlit.go.jp/",
    "page": "./move-in-utilities.html",
    "tags": [
      "水电煤",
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
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "日本信用卡为什么难办",
    "category": "bank-mobile",
    "status": "已核验框架",
    "level": "编辑整理 + 官方入口",
    "area": "全国通用 / 服务商差异大",
    "users": "需要办理银行、支付、手机卡、宽带的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "日本手机卡怎么选",
    "category": "bank-mobile",
    "status": "已核验框架",
    "level": "编辑整理 + 官方入口",
    "area": "全国通用 / 服务商差异大",
    "users": "需要办理银行、支付、手机卡、宽带的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "公寓网络不稳定怎么办",
    "category": "bank-mobile",
    "status": "已核验框架",
    "level": "编辑整理 + 官方入口",
    "area": "全国通用 / 服务商差异大",
    "users": "需要办理银行、支付、手机卡、宽带的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "全国通用 / 市区町村差异",
    "users": "需要看病、保险、儿童补助和育儿医疗支持的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
    "docs": "健康保险资料、在留卡、住民票、银行账户、My Number 相关资料等",
    "steps": "确认资格 → 找对应窗口或医疗机构 → 准备资料 → 申请或就诊 → 保存结果",
    "caution": "保险和儿童补助受地区、收入、年龄影响，必须按居住地确认。",
    "link": "https://www.mhlw.go.jp/",
    "tags": [
      "国保",
      "医疗",
      "区役所"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "how-to-see-doctor",
    "title": "日本怎么看病",
    "category": "medical",
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "全国通用 / 市区町村差异",
    "users": "需要看病、保险、儿童补助和育儿医疗支持的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
    "docs": "健康保险资料、在留卡、住民票、银行账户、My Number 相关资料等",
    "steps": "确认资格 → 找对应窗口或医疗机构 → 准备资料 → 申请或就诊 → 保存结果",
    "caution": "保险和儿童补助受地区、收入、年龄影响，必须按居住地确认。",
    "link": "https://www.mhlw.go.jp/",
    "tags": [
      "看病",
      "诊所",
      "药局"
    ],
    "updated": "2026-07-09"
  },
  {
    "id": "child-allowance",
    "title": "儿童手当怎么申请",
    "category": "medical",
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "全国通用 / 市区町村差异",
    "users": "需要看病、保险、儿童补助和育儿医疗支持的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "儿童医疗证是什么",
    "category": "medical",
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "全国通用 / 市区町村差异",
    "users": "需要看病、保险、儿童补助和育儿医疗支持的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "孩子来日本后怎么入学",
    "category": "education",
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "按居住地区教育委员会办理",
    "users": "带孩子来日本、准备入学转学或找日语支援的家庭",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "不会日语能不能上学，日语支援怎么找",
    "category": "education",
    "status": "待地区补充",
    "level": "官方入口 + 编辑整理",
    "area": "按居住地区教育委员会办理",
    "users": "带孩子来日本、准备入学转学或找日语支援的家庭",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "Suica 和定期券怎么理解",
    "category": "car-license",
    "status": "已核验框架",
    "level": "官方入口 + 用户经验",
    "area": "全国通用 / 都道府县差异",
    "users": "需要通勤出行、租车、换驾照、买车的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "共享租车 Times / 三井怎么用",
    "category": "car-license",
    "status": "已核验框架",
    "level": "官方入口 + 用户经验",
    "area": "全国通用 / 都道府县差异",
    "users": "需要通勤出行、租车、换驾照、买车的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
    "title": "日本买车为什么需要停车证明",
    "category": "car-license",
    "status": "已核验框架",
    "level": "官方入口 + 用户经验",
    "area": "全国通用 / 都道府县差异",
    "users": "需要通勤出行、租车、换驾照、买车的人",
    "deadline": "按事项和居住地要求处理，第一版只做流程导航，具体期限以官方说明为准。",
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
