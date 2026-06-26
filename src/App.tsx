/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Activity, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Cpu, Fingerprint, Globe, ImageIcon, Shield, Zap, Sparkles, Coins, Heart, Users, Play, X, BookOpen, HelpCircle, CheckCircle, AlertTriangle, QrCode, Medal, MessageCircle, RefreshCw, Coffee, Camera, FileText, Smile, Gift, Grid, Compass, Edit2, Save, Upload } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import BorderGlow from './components/BorderGlow';
import { FlipCard } from '@/components/animate-ui/components/community/flip-card';
import { persistedImageUrls } from './persistedImageUrls';
import { persistedSlideText } from './persistedSlideText';
// @ts-ignore
import page0Slide0Image from './assets/images/regenerated_image_1781781831485.png';

// Safe localStorage and window.confirm utility functions to prevent iframe SecurityError crashes
const safeLocalStorage = {
  getItem: (key: string): string | null => {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn("localStorage is not accessible in this environment:", e);
      return null;
    }
  },
  setItem: (key: string, value: string): void => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn("localStorage setItem failed:", e);
    }
  },
  removeItem: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.warn("localStorage removeItem failed:", e);
    }
  }
};

const safeConfirm = (msg: string): boolean => {
  try {
    return window.confirm(msg);
  } catch (e) {
    console.warn("window.confirm is blocked in this environment, auto-confirming:", e);
    return true; // Auto-confirm fallback when blocked in sandboxed iframe
  }
};

const getPersistedImageUrl = (key: string, fallback: string) => {
  return persistedImageUrls[key] || fallback;
};

const applyPersistedImageArray = (values: string[], prefix: string) => {
  return values.map((value, index) => getPersistedImageUrl(`${prefix}.${index}`, value));
};

const applyPersistedSlideImages = <T extends { url: string }>(slides: T[], prefix: string): T[] => {
  return slides.map((slide, index) => ({
    ...slide,
    url: getPersistedImageUrl(`${prefix}.${index}`, slide.url),
  }));
};

const applyPersistedSlideText = <T extends { title: string; desc?: string }>(slides: T[], prefix: string): T[] => {
  return slides.map((slide, index) => {
    const text = persistedSlideText[`${prefix}.${index}`];
    if (!text) {
      return slide;
    }

    return {
      ...slide,
      title: typeof text.title === 'string' && text.title.trim() ? text.title : slide.title,
      ...(typeof text.desc === 'string' ? { desc: text.desc } : {}),
    };
  });
};

const applyPersistedBenchmarkImages = <T extends { cards: Array<{ img: string }> }>(tabs: T[]): T[] => {
  return tabs.map((tab, tabIndex) => ({
    ...tab,
    cards: tab.cards.map((card, cardIndex) => ({
      ...card,
      img: getPersistedImageUrl(`benchmark.${tabIndex}.${cardIndex}`, card.img),
    })),
  }));
};

const persistImageSourceInCode = async (key: string, source: string): Promise<string> => {
  const trimmedSource = source.trim();
  if (!trimmedSource) {
    return source;
  }

  try {
    const response = await fetch('/api/persist-image-source', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, source: trimmedSource }),
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const data = await response.json();
    return typeof data.url === 'string' ? data.url : trimmedSource;
  } catch (error) {
    console.warn('Failed to persist image source into app code:', error);
    return trimmedSource;
  }
};

const persistSlideTextInCode = async (key: string, title: string, desc: string) => {
  try {
    const response = await fetch('/api/persist-slide-text', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, title, desc }),
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }
  } catch (error) {
    console.warn('Failed to persist slide text into app code:', error);
  }
};

const getBlueprintImageKey = (mode: 'layout' | 'flow', index: number | null) => {
  return index === null ? `blueprint.${mode}.standalone` : `blueprint.${mode}.${index}`;
};

const getHallSlideImageKey = (pageIndex: number, slideIndex: number) => {
  return `hall.${pageIndex}.${slideIndex}`;
};

const getEnterpriseSlideDescription = (slide: { desc?: string } | undefined) => {
  return slide?.desc || "";
};

const getEnterpriseSlideDisplayDescription = (slide: { desc?: string } | undefined) => {
  const description = getEnterpriseSlideDescription(slide).trim();
  return description || "暂无说明";
};

const ORBIT_ITEMS = [
  { id: 'welcome', icon: Sparkles, label: 'AI智慧迎宾' },
  { id: 'protection', icon: Shield, label: 'AI消保' },
  { id: 'loans', icon: Coins, label: '普惠金融' },
  { id: 'silver', icon: Grid, label: '更多场景' },
  { id: 'alliance', icon: Users, label: '银企智联' },
  { id: 'more_scenes', icon: Coffee, label: '咖啡生活' }
];

const DIGITAL_SLIDES = [
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E6%95%B0%E5%AD%97%E9%87%91%E8%9E%8D%20(2).png",
    title: "本币业务智慧数据全景图"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E6%95%B0%E5%AD%97%E9%87%91%E8%9E%8D%EF%BC%883%EF%BC%89.png",
    title: "智数驾驶舱与指挥中心"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E7%A7%91%E6%8A%80%E9%87%91%E8%9E%8D2.png",
    title: "科创金融数智决策中心"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E5%AE%A2%E6%B5%81%E9%AB%98%E5%B3%B0.png",
    title: "智慧大厅实时客流监测看板"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E7%BD%91%E7%82%B9%E5%AF%BC%E8%A7%88.png",
    title: "网点业务量与流向智能分析"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%93%B6%E5%8F%91-%E9%A6%96%E9%A1%B5.png",
    title: "银发客群智慧金融服务看板"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%85%88%E9%94%8B%E4%BC%81%E4%B8%9A%E5%BF%AB%E9%97%AA-%E5%B0%81.png",
    title: "先锋企业智慧链网看板"
  }
];

const SPACE_SLIDES = [
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%8E%85%E5%A0%82%E7%A9%BA%E9%97%B4.jpg",
    title: "绿色低碳示范展区"
  }
];

const BLANK_ENTERPRISE_SLIDE_IMAGE = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAwIiBoZWlnaHQ9IjkwMCIgdmlld0JveD0iMCAwIDE2MDAgOTAwIj48cmVjdCB3aWR0aD0iMTYwMCIgaGVpZ2h0PSI5MDAiIHJ4PSI0OCIgZmlsbD0iI2Y1ZjVmNSIvPjwvc3ZnPg==";

const ENTERPRISE_SLIDES = [
  {
    url: page0Slide0Image,
    title: "科创生态展示区"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E7%A7%91%E6%8A%80%E9%87%91%E8%9E%8D2.png",
    title: "智慧银企智联匹配区"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%BF%AB%E9%97%AA-%E5%8D%8A%E5%AF%BC%E4%BD%93.png",
    title: "半导体先锋企业展示区"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%BF%AB%E9%97%AA-%E6%96%B0%E8%83%BD%E6%BA%90%20(2).png",
    title: "新能源绿色科技展示区"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%BF%AB%E9%97%AA-%E4%BD%8E%E7%A9%BA.png",
    title: "低空经济与科创成果区"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E7%BD%91%E7%82%B9%E5%AF%BC%E8%A7%88.png",
    title: "科创企业智慧大类导航"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%93%B6%E4%BC%81%E6%99%BA%E8%81%94-%E5%B0%81.png",
    title: "银企智联平台合作体验"
  },
  {
    url: BLANK_ENTERPRISE_SLIDE_IMAGE,
    title: "空白图片 8",
    desc: ""
  },
  {
    url: BLANK_ENTERPRISE_SLIDE_IMAGE,
    title: "空白图片 9",
    desc: ""
  }
];

const ELDERLY_SLIDES = [
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%93%B6%E5%8F%91%E7%A9%BA%E9%97%B41%20(2).png",
    title: "养老金融空间 1"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%93%B6%E5%8F%91%E7%A9%BA%E9%97%B42.png",
    title: "养老金融空间 2"
  }
];

const VIP_SLIDES = [
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%B5%E9%87%91%E5%B1%9E%E7%A9%BA%E9%97%B4.jpg",
    title: "贵宾服务区 1"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%B5%E9%87%91%E5%B1%9E%E7%A9%BA%E9%97%B42.jpg",
    title: "贵宾服务区 2"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%B5%E9%87%91%E5%B1%9E%E7%A9%BA%E9%97%B43.jpg",
    title: "贵宾服务区 3"
  }
];

const LOAN_SLIDES = [
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E4%B8%AA%E8%B4%B71.jpg",
    title: "个贷信用智慧评估中心"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E4%B8%AA%E8%B4%B72.jpg",
    title: "个贷中心产品智慧匹配区"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E4%B8%AA%E8%B4%B73.png",
    title: "自主个贷中心科技体验区"
  }
];

const CAR_LOAN_OPTIONS = [
  {
    id: "discount",
    label: "优惠购车",
    title: "智慧优惠新车购方案",
    desc: "携手顶级车商与主流新能源电驱品牌，专享极低首付贴息。首套利率与银行直联专项贴息深度集成，助您轻松无忧购买爱车。",
    url: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&h=675&q=80",
    tags: ["直客贴息", "限时特惠", "绿色金融"]
  },
  {
    id: "source",
    label: "优选车源",
    title: "海量金牌直供优选车源",
    desc: "全流程数字金服直链车源库。从尖端新能源旗舰、热销SUV到智能轿跑，一指挑选，全系车源配置透明可溯、品质保障。",
    url: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&h=675&q=80",
    tags: ["金牌货源", "厂商直供", "一键锁单"]
  },
  {
    id: "finance",
    label: "金融服务",
    title: "多模态AI自适应车贷金融服务",
    desc: "基于大模型多维自适应评分计算，秒级智能授信计算您的首付与弹性按揭方案。最高授信额度支持，让您享有超低折现还款周转。",
    url: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&h=675&q=80",
    tags: ["AI极速审", "自适应按揭", "利率低至2%起"]
  },
  {
    id: "dealers",
    label: "合作经销商",
    title: "战略合作尊享品牌经销商矩阵",
    desc: "本市超百家星级品质合办经销商专属绿色窗口对接。看车、试驾、合同签署到一站式放款，极快提车全服务链路一网通办。",
    url: "https://images.unsplash.com/photo-1562575214-da9fcf59b907?auto=format&fit=crop&w=1200&h=675&q=80",
    tags: ["VIP窗口", "全城联保", "首单赠豪礼"]
  }
];

const HOME_LOAN_OPTIONS = [
  {
    id: "discount_home",
    label: "优惠购房",
    title: "安居计划政银联合专属优惠购房",
    desc: "深度响应民生刚需及高技能人才，提供首套置业特惠房源对接和政策折扣，享受安居贷款最低专项上浮下调优惠。",
    url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&h=675&q=80",
    tags: ["刚需首套", "人才安居", "专享折扣"]
  },
  {
    id: "source_home",
    label: "优选房源",
    title: "数字大屏幕实景优选房源库",
    desc: "精选资质优异的百强信用房企高完工率宜居生态精品盘。全景环绕展示采光、交通红利及金牌物业细节，让您看房无后顾之忧。",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&h=675&q=80",
    tags: ["实盘严审", "宜居生态", "金牌开发商家"]
  },
  {
    id: "finance_home",
    label: "金融服务",
    title: "置业智慧 mortgage 个贷通道",
    desc: "尊享公积金或银行混合组合轻松按揭。AI理财师精准计算最优供楼周转压力曲线，最大限度合理保护并节约您的日常还贷开支。",
    url: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&h=675&q=80",
    tags: ["公积金轻松贷", "科学省息计", "弹性还贷期"]
  },
  {
    id: "dealers_home",
    label: "合作直营商",
    title: "合办高信用直营经纪商及房协合作方",
    desc: "联通本市前五位实力雄厚的大型品牌经纪平台及保障房承建商矩阵，实现房源信息库与消保过户办证一键联姻，免除中间冗繁程序。",
    url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&h=675&q=80",
    tags: ["绿色过户", "大厂直供", "全流程资金监"]
  }
];

const SILVER_SLIDES = [
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%93%B6%E5%8F%91-%E6%B5%B7%E6%8A%A5.png",
    title: "养老服务"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%93%B6%E5%8F%91-%E9%A6%96%E9%A1%B5.png",
    title: "社保一卡通"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%93%B6%E5%8F%91-%E9%98%B2%E8%AF%88.png",
    title: "银发大学"
  }
];

const IP_SLIDES = [
  {
    id: "profile",
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/IP%E6%A1%A3%E6%A1%88.png",
    title: "“小AI”智能元气代言人档案",
    desc: "AI未来银行官方首个3D超拟真智囊代言人。拥有全息感官应答、大语言模型理智检索、贴心陪伴和多维专业素质，常驻智慧大厅，给客户温暖呵护与科技领航。",
    badge: "IP档案 / BRAND PROFILE",
    details: [
      { label: "IP姓名", value: "小AI / Micro-AI" },
      { label: "形象定位", value: "科技元气、理智高效、温和贴心" },
      { label: "核心职责", value: "金融网点迎宾顾问、多源智能匹配专家、消保安全护卫" }
    ]
  },
  {
    id: "actions",
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/IP%E5%8A%A8%E4%BD%9C.png",
    title: "IP智能自适应交互手势与动作演绎",
    desc: "基于深度动作预测网络和全身触感引擎，精心生成在不同金融推荐场景下的专业交互手势，确保对公/个人柜台的智慧化人际亲和感。",
    badge: "IP动作 / INTERACTIVE ACTIONS",
    details: [
      { label: "技术框架", value: "多模态音视频同频驱动动作模型" },
      { label: "动作响应", value: "实时边缘端对端渲染级响应 (< 110ms)" },
      { label: "物理支持", value: "支持 1D/3D 高清骨骼自适应自振荡纠偏" }
    ]
  },
  {
    id: "emojis",
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/IP%E8%A1%A8%E6%83%85%E5%8C%85.png",
    title: "AI 智慧银行专属元气互动表情包",
    desc: "将小AI的元气活力深度嵌入日常交流、防范诈骗警示、消保常识对答、暖心节日问候等多重暖意表情包。让严肃的金融信息传递充满人情味。",
    badge: "IP表情包 / EXPRESSIONS & EMOJIS",
    details: [
      { label: "表情容量", value: "精创 24 款覆盖全能交流场景" },
      { label: "防诈推广", value: "“消保警示”、“冷静分析”、“理财避雷”强力推荐" },
      { label: "多屏联动", value: "全面适配移动终端、微信公众号、网点物理交互大屏" }
    ]
  },
  {
    id: "merchandising",
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/IP%E6%96%87%E5%88%9B.png",
    title: "“未来之行”AI品牌系列文创延展",
    desc: "将数字化小AI温暖延展至物理生活美学。我们匠心呈现首批概念周边：AI先锋太空保温杯、环保超轻帆布袋、科技流光笔记本、定制纪念流光塑料徽章。",
    badge: "文创延展 / CREATIVE MERCHANDISING",
    details: [
      { label: "设计理念", value: "极简科技实用主义 + 智慧红能量美学" },
      { label: "专属特权", value: "数字人答题通过换取、尊享白金卡高端贵宾积分专属申领" },
      { label: "文创清单", value: "太空杯、质感记事本、潮流背包、金属AR互动徽章" }
    ]
  }
];

const ICBC_SPECIAL_COFFEES = [
  {
    id: 'easy_loan_americano',
    name: '融e借·活力耶加美式',
    enName: 'E-Loan Yirgacheffe Americano',
    price: '¥18',
    originalPrice: '¥28',
    description: '采用精致日晒耶加雪菲咖啡豆，高压瞬时萃取。正如工行“融e借”无感响应、极速到账，瞬间唤醒元气满满的一天。',
    tag: '活力唤醒',
    icon: Zap,
    badgeColor: 'bg-orange-50 text-orange-600 border-orange-100 dark:bg-orange-950/20 dark:text-orange-400 dark:border-orange-900/30',
    btnBg: 'bg-orange-600 hover:bg-orange-700 shadow-orange-100',
    flavorNotes: '明亮柑橘、水蜜桃、白茉莉'
  },
  {
    id: 'wealth_macchiato',
    name: '臻己理财·焦糖玛奇朵',
    enName: 'Wealth Management Macchiato',
    price: '¥26',
    originalPrice: '¥38',
    description: '香浓焦糖层层交织，与绵密厚奶泡深度融合。极富层次感的香醇风味，如工行理财般稳健伴随，让资产甜蜜递增。',
    tag: '稳健财富',
    icon: Coins,
    badgeColor: 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30',
    btnBg: 'bg-amber-600 hover:bg-amber-700 shadow-amber-100',
    flavorNotes: '炙烤焦糖、太妃糖、香草荚'
  },
  {
    id: 'ruyi_gold_foil_latte',
    name: '如意金·奢华金箔拿铁',
    enName: 'Ruyi Gold Foil Latte',
    price: '¥28',
    originalPrice: '¥42',
    description: '精选高品质阿拉比卡浓缩，覆以尊贵食用金箔，融入丝滑全脂牛奶。金光溢彩，承载如意生金、家业兴隆的真诚致意。',
    tag: '尊享黄金',
    icon: Sparkles,
    badgeColor: 'bg-yellow-50 text-yellow-600 border-yellow-100 dark:bg-yellow-950/20 dark:text-yellow-400 dark:border-yellow-900/30',
    btnBg: 'bg-yellow-600 hover:bg-yellow-700 shadow-yellow-100',
    flavorNotes: '醇厚坚果、可可重奏、华丽金屑'
  },
  {
    id: 'global_express_coconut',
    name: '环球运通·极光生椰拿铁',
    enName: 'Global Blue Coconut Latte',
    price: '¥24',
    originalPrice: '¥36',
    description: '冷榨生榨椰乳清甜碰撞意式浓缩。不设地域界限，如工银运通卡环球无阻畅行一般，带您即刻领略热带赤道的阳光海风。',
    tag: '全球无界',
    icon: Compass,
    badgeColor: 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30',
    btnBg: 'bg-blue-600 hover:bg-blue-700 shadow-blue-100',
    flavorNotes: '椰奶清甜、坚果香、柔和回甘'
  },
  {
    id: 'elderly_oat_latte',
    name: '银发岁悦·无糖燕麦拿铁',
    enName: 'Silver Caring Oat Latte',
    price: '¥20',
    originalPrice: '¥32',
    description: '暖心适老特调，严选燕麦植物奶，零蔗糖、低升糖，膳食纤维满载。口感温润丰满、无负担，给长辈最长情的健康陪伴。',
    tag: '银发暖心',
    icon: Heart,
    badgeColor: 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/30',
    btnBg: 'bg-rose-600 hover:bg-rose-700 shadow-rose-100',
    flavorNotes: '浓郁燕麦、谷物余韵、天然醇和'
  },
  {
    id: 'inclusive_star_mocha',
    name: '普惠星光·提拉米苏摩卡',
    enName: 'Inclusive Star Tiramisu Mocha',
    price: '¥22',
    originalPrice: '¥34',
    description: '提拉米苏风味糖浆、醇黑巧克力酱与浓缩牛奶交相辉映。普惠万家创客、折射星光璀璨，为都市筑梦奋斗者送去丝丝甜意。',
    tag: '筑梦普惠',
    icon: Gift,
    badgeColor: 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30',
    btnBg: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100',
    flavorNotes: '黑巧甘苦、朗姆芝士味、可可豆'
  }
];

const WELCOME_SLIDES = [
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E9%A6%96%E9%A1%B5.png",
    title: "智能网点导览"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E7%BD%91%E7%82%B9%E5%AF%BC%E8%A7%88.png",
    title: "智慧网点服务大厅"
  },
  {
    url: "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E5%AE%A2%E6%B5%81%E9%AB%98%E5%B3%B0.png",
    title: "实时客流高峰分析"
  }
];

const BENCHMARK_TABS = [
  {
    id: "I-1",
    name: "环境设施",
    score: "22分",
    cards: [
      {
        title: "外部环境与无障碍通道",
        desc: "提供宽敞便捷的进出通道与清晰亮丽的外部标识引导，确保所有人群均能无障碍进出网点。",
        img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: "智能引导与分区服务",
        desc: "配置智能引导台、电子填单机与合理的业务办理等候分区，引导分流更高效。",
        img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: "绿色环保生态设施",
        desc: "选用高标准环保绿色建材，配备恒温恒湿的高效新风净化系统，打造健康的呼吸微气候。",
        img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=600&auto=format&fit=crop"
      }
    ]
  },
  {
    id: "I-2",
    name: "服务功能",
    score: "20分",
    cards: [
      {
        title: "自助服务终端集成",
        desc: "集成多功能自助终端，提供24小时不打烊的便捷金融业务自助办理，大幅缩短排队等候时间。",
        img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: "智能投顾与财富分区",
        desc: "专属理财私密洽谈空间，融合大屏互动与云端专家视频连线，提供一站式定制化财富管理方案。",
        img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: "便民综合服务专区",
        desc: "设立政务缴费、生活便民缴费及社保卡即时制卡一站式服务，深度融入居民15分钟生活圈。",
        img: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=600&auto=format&fit=crop"
      }
    ]
  },
  {
    id: "I-3",
    name: "服务管理",
    score: "27分",
    cards: [
      {
        title: "规范化服务标准流程",
        desc: "导入每日高效网点晨会、服务手势规范以及标准化亲和力话术，做到网点服务的标准化、精细化与人情味。",
        img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: "网点运营效能监测",
        desc: "实时数字大盘监控网点人流量、窗口平均等候时间以及业务办结率，弹性化、智能化调度服务窗口。",
        img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: "客户声音与满意度管理",
        desc: "推行“一客一评价”即时反馈机制，现场闭环解决客户痛点与不满意项，通过数据分析驱动服务体验持续优化。",
        img: "https://images.unsplash.com/photo-1521791136368-1a46827d0515?q=80&w=600&auto=format&fit=crop"
      }
    ]
  },
  {
    id: "I-4",
    name: "服务质效",
    score: "11分",
    cards: [
      {
        title: "极速业务办理通道",
        desc: "通过智能表单预填、免介质刷脸及无纸化一键审批，单笔常规零售业务平均到店办理时间压缩至3分钟以内。",
        img: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: "线上线下一体化贯通",
        desc: "支持手机银行在线预约、到店扫码直达，提供“线上预审、线下交付”无缝连接的全新智慧银行网点体验。",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: "智能风控与信息安全",
        desc: "深度融合高精度人脸识别、反欺诈特征工程等智能风控，在保障业务极致质效的同时，筑牢全方位的财产信息安全网。",
        img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop"
      }
    ]
  },
  {
    id: "I-5",
    name: "服务文化",
    score: "10.5分",
    cards: [
      {
        title: "标杆匠心传承文化",
        desc: "搭建行业顶尖专家工作室、劳模工匠示范先锋岗，让“以客为尊”的优质金融服务文化基因深植于员工日常行为中。",
        img: "https://images.unsplash.com/photo-1552581230-2640744a7989?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: "适老与温暖关怀服务",
        desc: "深度完善老年人群绿色通道，常态化配备无障碍坡道、多倍率老花镜、盲文/手语导览及爱心助听系统，彰显社会温度。",
        img: "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: "员工心理与成长关爱",
        desc: "打造网点专属减压放松室、匠心图书角，定期开展员工心理咨询辅导与职业规划，以员工的由衷幸福驱动卓越服务。",
        img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop"
      }
    ]
  },
  {
    id: "I-6",
    name: "社会责任",
    score: "7.5分",
    cards: [
      {
        title: "金融知识普及与教育",
        desc: "常态化开展社区及商圈科普教育，推出通俗易懂的理财反诈宣讲、防范洗钱风险专题活动，切实守护好老百姓的资产底线。",
        img: "https://images.unsplash.com/photo-1577416416129-44bb6524e85a?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: "户外劳动者爱心驿站",
        desc: "建立爱心公益港湾，为环卫工、快递员、外卖骑手等辛勤奉献的户外劳动者免费提供饮水、手机充电、纳凉御寒等多维救急关怀。",
        img: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: "绿色公益与低碳实践",
        desc: "深入推进网点日常无纸化办公与低碳绿色运营，支持废旧物品循环公益行动，在细微之处践行大国有行社会价值责任。",
        img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=600&auto=format&fit=crop"
      }
    ]
  }
];

export default function App() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isBenchmarkOpen, setIsBenchmarkOpen] = useState(false);
  const [activeBenchmarkTab, setActiveBenchmarkTab] = useState(0);
  const [benchmarkTabs, setBenchmarkTabs] = useState(() => {
    const saved = safeLocalStorage.getItem("benchmark_tabs_data");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return applyPersistedBenchmarkImages(parsed);
        }
      } catch (e) {
        console.error("Failed to load benchmark tabs from localStorage:", e);
      }
    }
    return applyPersistedBenchmarkImages(BENCHMARK_TABS);
  });

  // Track currently editing card: { tabIdx: number, cardIdx: number } | null
  const [editingCard, setEditingCard] = useState<{ tabIdx: number, cardIdx: number } | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editImg, setEditImg] = useState("");

  const [silverSlideshowOpen, setSilverSlideshowOpen] = useState(false);
  const [activeSilverSlide, setActiveSilverSlide] = useState(0);
  const [drawerPage, setDrawerPage] = useState(0); // 0 = 智慧大厅全景（首家AI银行）, 1 = 科技金融, 2 = 财富头等舱, 3 = 远程服务舱, 4 = 科技未来舱
  const [layoutActiveAccordion, setLayoutActiveAccordion] = useState<number | null>(null); // Active floor plan menu on page 0
  const [blueprintImages, setBlueprintImages] = useState<string[]>(() => {
    const saved = safeLocalStorage.getItem("blueprintImages");
    const defaults = applyPersistedImageArray([
      page0Slide0Image, // 0. 潮涌工行·品牌迎宾 (AI智慧大厅全景图原图)
      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%93%B6%E5%8F%91%E7%A9%BA%E9%97%B41%20(2).png", // 1. 潮润万家·便民服务
      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E4%B8%AA%E8%B4%B71.jpg", // 2. 潮创未来·个贷中心
      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E6%95%B0%E5%AD%97%E9%87%91%E8%9E%8D%20(2).png", // 3. 潮联无界·业务办理
      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E7%A7%91%E6%8A%80%E9%87%91%E8%9E%8D2.png", // 4. 潮起之江·科技金融
      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%8E%85%E5%A0%82%E7%A9%BA%E9%97%B4.jpg", // 5. 潮享生活·咖啡金融
      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%B5%E9%87%91%E5%B1%9E%E7%A9%BA%E9%97%B4.jpg" // 6. 潮聚雅集·贵宾服务
    ], 'blueprint.layout');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const next = [...parsed];
          while (next.length < 7) {
            next.push(defaults[next.length]);
          }
          if (next.length > 7) {
            next.splice(7);
          }
          return applyPersistedImageArray(next, 'blueprint.layout');
        }
      } catch (e) {
        console.error(e);
      }
    }
    return defaults;
  });
  const [blueprintMode, setBlueprintMode] = useState<'layout' | 'flow'>('layout');
  const [standaloneLayoutImg, setStandaloneLayoutImg] = useState<string>(() => {
    return getPersistedImageUrl("blueprint.layout.standalone", safeLocalStorage.getItem("standaloneLayoutImg") || "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%8E%85%E5%A0%82%E7%A9%BA%E9%97%B4.jpg");
  });
  const [standaloneFlowImg, setStandaloneFlowImg] = useState<string>(() => {
    return getPersistedImageUrl("blueprint.flow.standalone", safeLocalStorage.getItem("standaloneFlowImg") || "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E7%BD%91%E7%82%B9%E5%AF%BC%E8%A7%88.png");
  });
  const [blueprintFlowImages, setBlueprintFlowImages] = useState<string[]>(() => {
    const saved = safeLocalStorage.getItem("blueprintFlowImages");
    const defaults = applyPersistedImageArray([
      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E7%BD%91%E7%82%B9%E5%AF%BC%E8%A7%88.png", // 0. 品牌迎宾 动线
      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%93%B6%E5%8F%91-%E9%A6%96%E9%A1%B5.png", // 1. 便民服务 动线
      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E4%B8%AA%E8%B4%B72.jpg", // 2. 个贷中心 动线
      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E5%AE%A2%E6%B5%81%E9%AB%98%E5%B3%B0.png", // 3. 金融服务 动线
      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E7%A7%91%E6%8A%80%E9%87%91%E8%9E%8D2.png", // 4. 科技金融 动线
      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%8E%85%E5%A0%82%E7%A9%BA%E9%97%B4.jpg", // 5. 咖啡金融 动线
      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%B5%E9%87%91%E5%B1%9E%E7%A9%BA%E9%97%B42.jpg" // 6. 贵宾服务 动线
    ], 'blueprint.flow');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const next = [...parsed];
          while (next.length < 7) {
            next.push(defaults[next.length]);
          }
          if (next.length > 7) {
            next.splice(7);
          }
          return applyPersistedImageArray(next, 'blueprint.flow');
        }
      } catch (e) {
        console.error(e);
      }
    }
    return defaults;
  });
  const [isEditingBlueprint, setIsEditingBlueprint] = useState(false);
  const [blueprintPreviewImage, setBlueprintPreviewImage] = useState<string | null>(null);
  const [blueprintUrlInput, setBlueprintUrlInput] = useState("");
  const [blueprintSubmitMessage, setBlueprintSubmitMessage] = useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Stateful slides for Pages 1-6 in Enter Smart Hall
  const [enterpriseSlides, setEnterpriseSlides] = useState(() => {
    const saved = safeLocalStorage.getItem("hall_enterprise_slides");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const next = [...parsed];
          while (next.length < ENTERPRISE_SLIDES.length) {
            next.push(ENTERPRISE_SLIDES[next.length]);
          }
          if (next.length > ENTERPRISE_SLIDES.length) {
            next.splice(ENTERPRISE_SLIDES.length);
          }
          return applyPersistedSlideText(applyPersistedSlideImages(next, 'hall.1'), 'hall.1');
        }
      } catch (e) { console.error(e); }
    }
    return applyPersistedSlideText(applyPersistedSlideImages(ENTERPRISE_SLIDES, 'hall.1'), 'hall.1');
  });

  const [digitalSlides, setDigitalSlides] = useState(() => {
    const saved = safeLocalStorage.getItem("hall_digital_slides");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          if (parsed.length >= 7) {
            return applyPersistedSlideImages(parsed, 'hall.2');
          } else {
            const next = [...parsed];
            while (next.length < 7) {
              next.push(DIGITAL_SLIDES[next.length]);
            }
            return applyPersistedSlideImages(next, 'hall.2');
          }
        }
      } catch (e) { console.error(e); }
    }
    return applyPersistedSlideImages(DIGITAL_SLIDES, 'hall.2');
  });

  const [spaceSlides, setSpaceSlides] = useState(() => {
    const saved = safeLocalStorage.getItem("hall_space_slides");
    if (saved) {
      try { return applyPersistedSlideImages(JSON.parse(saved), 'hall.3'); } catch (e) { console.error(e); }
    }
    return applyPersistedSlideImages(SPACE_SLIDES, 'hall.3');
  });

  const [loanSlides, setLoanSlides] = useState(() => {
    const saved = safeLocalStorage.getItem("hall_loan_slides");
    if (saved) {
      try { return applyPersistedSlideImages(JSON.parse(saved), 'hall.4'); } catch (e) { console.error(e); }
    }
    return applyPersistedSlideImages(LOAN_SLIDES, 'hall.4');
  });

  const [elderlySlides, setElderlySlides] = useState(() => {
    const saved = safeLocalStorage.getItem("hall_elderly_slides");
    if (saved) {
      try { return applyPersistedSlideImages(JSON.parse(saved), 'hall.5'); } catch (e) { console.error(e); }
    }
    return applyPersistedSlideImages(ELDERLY_SLIDES, 'hall.5');
  });

  const [vipSlides, setVipSlides] = useState(() => {
    const saved = safeLocalStorage.getItem("hall_vip_slides");
    if (saved) {
      try { return applyPersistedSlideImages(JSON.parse(saved), 'hall.6'); } catch (e) { console.error(e); }
    }
    return applyPersistedSlideImages(VIP_SLIDES, 'hall.6');
  });

  // Slide editor states
  const [editingSlideInfo, setEditingSlideInfo] = useState<{
    pageIndex: number;
    slideIndex: number;
    title: string;
    desc?: string;
    url: string;
  } | null>(null);
  const [slideEditTitleInput, setSlideEditTitleInput] = useState("");
  const [slideEditDescInput, setSlideEditDescInput] = useState("");
  const [slideEditUrlInput, setSlideEditUrlInput] = useState("");
  const slideFileInputRef = React.useRef<HTMLInputElement>(null);
  const [slideSubmitMessage, setSlideSubmitMessage] = useState<string | null>(null);

  const [activeSlide0, setActiveSlide0] = useState(0); // Enterprise slide index
  const [expandedEnterpriseSlide, setExpandedEnterpriseSlide] = useState<number | null>(null);
  const [activeSlide1, setActiveSlide1] = useState(0); // Loans slide index
  const [activeSlide2, setActiveSlide2] = useState(0); // Slide 2 index
  const [activeSlide3, setActiveSlide3] = useState(0); // Slide 3 index
  const [activeSlide4, setActiveSlide4] = useState(0); // Slide 4 index
  const [activeSlide5, setActiveSlide5] = useState(0); // Digital slide index
  const [isWheeling, setIsWheeling] = useState(false);
  const [selectedSubPage, setSelectedSubPage] = useState<string | null>(null);
  const [coffeeSubTab, setCoffeeSubTab] = useState<'coffee_plus' | 'entrepreneur_camera'>('coffee_plus');
  const [brewingCoffee, setBrewingCoffee] = useState<string | null>(null);
  const [brewProgress, setBrewProgress] = useState(0);
  const [allianceLinkStage, setAllianceLinkStage] = useState<'idle' | 'form' | 'loading' | 'result'>('idle');
  const [allianceLoadingProgress, setAllianceLoadingProgress] = useState(0);
  const [allianceLinkFormData, setAllianceLinkFormData] = useState({
    industry: '',
    years: '',
    revenue: '',
    patents: '',
    needs: ''
  });
  const [expandedResultCard, setExpandedResultCard] = useState<number | null>(null);

  useEffect(() => {
    if (allianceLinkStage === 'loading') {
      const interval = setInterval(() => {
        setAllianceLoadingProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setAllianceLinkStage('result');
              setAllianceLoadingProgress(0);
            }, 300);
            return 100;
          }
          return prev + 5; // increment progress
        });
      }, 50); // fast loading for UX, total time ~1 second
      return () => clearInterval(interval);
    }
  }, [allianceLinkStage]);

  useEffect(() => {
    if (brewingCoffee) {
      setBrewProgress(0);
      const interval = setInterval(() => {
        setBrewProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2;
        });
      }, 70); // 3.5 seconds to complete brewing
      return () => clearInterval(interval);
    } else {
      setBrewProgress(0);
    }
  }, [brewingCoffee]);

  const [selectedProtectionCard, setSelectedProtectionCard] = useState<'perspective' | 'energy' | 'cases' | null>(null);
  
  // Consumer protection interactive states
  const [selectedRightIndex, setSelectedRightIndex] = useState<number | null>(null);
  
  // IP Interactive Quiz states
  const [isIpQuizOpen, setIsIpQuizOpen] = useState(false);
  const [ipQuizStage, setIpQuizStage] = useState<'greeting' | 'quiz' | 'feedback' | 'success'>('greeting');
  const [ipQuizCurrentQ, setIpQuizCurrentQ] = useState(0);
  const [ipQuizSelectedOpt, setIpQuizSelectedOpt] = useState<number | null>(null);

  const ipQuizQuestions = [
    {
      question: "您收到一条短信，说您的ETC已过期，需要点击链接重新激活，否则将影响高速通行。您会怎么做？",
      options: [
        { text: "马上点击链接办理", isCorrect: false, feedback: "江潮儿着急地说：“等等！这是钓鱼链接，点了钱就没了！正规机构不会用短信链接要您填银行卡信息。”" },
        { text: "先拨打官方客服电话核实", isCorrect: true, feedback: "江潮儿点赞：“太棒了！先核实永远是第一原则。”" },
        { text: "转发给家人帮忙看看", isCorrect: false, feedback: "江潮儿温和提示：“转发是好事，但更好的做法是先自己核实再提醒家人。”" }
      ]
    },
    {
      question: "有人拉您进了一个宣称‘高回报，零风险’的投资理财群，群里的‘老师’每天都在发别人的赚钱截图。您会怎么做？",
      options: [
        { text: "跟着‘老师’试投一点点看", isCorrect: false, feedback: "江潮儿着急地说：“警惕‘杀猪盘’！一开始让你尝甜头，最后就是血本无归！”" },
        { text: "果断退群并向相关部门举报", isCorrect: true, feedback: "江潮儿点赞：“火眼金睛！面对‘天上掉馅饼’的诱惑，保持清醒最关键。”" },
        { text: "找朋友借钱追加投资", isCorrect: false, feedback: "江潮儿赶紧阻拦：“千万别！这就是典型的理财诈骗套路，越陷越深！”" }
      ]
    },
    {
      question: "您的手机突然接到自称是‘公安机关办理案件’的电话，对方能准确说出您的身份信息，要求您把钱转到‘安全账户’配合调查。您怎么做？",
      options: [
        { text: "在电话中核实对方警号后转账", isCorrect: false, feedback: "江潮儿严肃提示：“公检法机关绝对不会通过电话办案，更没所谓的‘安全账户’！”" },
        { text: "觉得害怕，赶紧转账保平安", isCorrect: false, feedback: "江潮儿着急地说：“别慌！这正是骗子利用恐吓心理的惯用伎俩。”" },
        { text: "立即挂断电话，拨打110核实", isCorrect: true, feedback: "江潮儿点赞：“满分操作！遇事不慌，找真警察核实才是王道。”" }
      ]
    }
  ];

  const [quizCurrentQuestion, setQuizCurrentQuestion] = useState(0);
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [selectedCaseTab, setSelectedCaseTab] = useState<'scam' | 'defense'>('scam');
  const [activeLoanTab, setActiveLoanTab] = useState<'home' | 'car'>('car');
  const [selectedCarOption, setSelectedCarOption] = useState<number>(0);
  const [selectedHomeOption, setSelectedHomeOption] = useState<number>(0);

  const [rightSideMode, setRightSideMode] = useState<'mascot' | 'orbit'>('mascot');
  const [activeWelcomeSlide, setActiveWelcomeSlide] = useState(0);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [introStage, setIntroStage] = useState<'playing' | 'contracting' | 'completed'>('completed');
  const [showCarVideo, setShowCarVideo] = useState(false);
  const [showHomeVideo, setShowHomeVideo] = useState(false);

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ sender: 'ai' | 'user'; text: string }[]>([]);
  const [chatInputText, setChatInputText] = useState('');
  const [isTypingSimulated, setIsTypingSimulated] = useState(false);
  const [highlightRoute, setHighlightRoute] = useState(false);

  const [isManagementOpen, setIsManagementOpen] = useState(false);
  const [managementTab, setManagementTab] = useState(0);

  useEffect(() => {
    setSelectedProtectionCard(null);
    setSelectedRightIndex(null);
    setQuizCurrentQuestion(0);
    setQuizSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
    setActiveCaseIndex(0);
    setSelectedCaseTab('scam');
    setIsIpQuizOpen(false);
    setIpQuizStage('greeting');
    setIpQuizCurrentQ(0);
    setIpQuizSelectedOpt(null);
    if (!selectedSubPage) {
      setIsChatOpen(false);
      setChatMessages([]);
      setChatInputText('');
      setHighlightRoute(false);
      setIsTypingSimulated(false);
    }
  }, [selectedSubPage]);

  const startChatSimulation = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsChatOpen(true);
    setChatMessages([]);
    setChatInputText('');
    setIsTypingSimulated(true);
    setHighlightRoute(false);

    // 1. IP sends message "您好，我是江潮儿，有什么可以帮助您？" after 600ms
    setTimeout(() => {
      setChatMessages(prev => [...prev, { sender: 'ai', text: '您好，我是江潮儿，有什么可以帮助您？' }]);
      setChatInputText('');

      // 2. Start typing user message after 800ms
      setTimeout(() => {
        const fullTxt = '我想办理对公业务';
        let currentIdx = 1;

        const interval = setInterval(() => {
          if (currentIdx <= fullTxt.length) {
            setChatInputText(fullTxt.slice(0, currentIdx));
            currentIdx++;
          } else {
            clearInterval(interval);

            // 3. Wait 800ms, then "send" user message
            setTimeout(() => {
              setChatMessages(prev => [...prev, { sender: 'user', text: fullTxt }]);
              setChatInputText('');

              // 4. Wait 1000ms, then IP replies "正在为您提供路线指引..."
              setTimeout(() => {
                setChatMessages(prev => [...prev, { sender: 'ai', text: '正在为您提供路线指引...' }]);
                
                // Switch slide to "网点导览" (index 0)
                setActiveWelcomeSlide(0);
                setHighlightRoute(true);
                setIsTypingSimulated(false);
              }, 1000);

            }, 800);
          }
        }, 150); // typing speed

      }, 800);

    }, 600);
  };

  const handleMascotClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsChatOpen(true);
    setChatMessages([
      { sender: 'ai', text: '你好，我是江潮儿，有什么可以帮助您？' }
    ]);
    setChatInputText('');
    setIsTypingSimulated(false);
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    setChatMessages(prev => [...prev, { sender: 'user', text }]);
    setChatInputText('');
    setIsTypingSimulated(true);

    // AI typing delay then answers
    setTimeout(() => {
      setChatMessages(prev => [...prev, { sender: 'ai', text: '正在为您查找...' }]);
      setIsTypingSimulated(false);

      // After answer, auto-switch to "网点信息" tab (slide 1) under welcome page
      setTimeout(() => {
        setSelectedSubPage('welcome');
        setActiveWelcomeSlide(1);
      }, 1000);
    }, 1200);
  };

  const nextSlide0 = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide0((prev) => (prev + 1) % enterpriseSlides.length);
  };

  const prevSlide0 = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide0((prev) => (prev - 1 + enterpriseSlides.length) % enterpriseSlides.length);
  };

  const nextSlide1 = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide1((prev) => (prev + 1) % loanSlides.length);
  };

  const prevSlide1 = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide1((prev) => (prev - 1 + loanSlides.length) % loanSlides.length);
  };

  const nextSlide2 = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide2((prev) => (prev + 1) % elderlySlides.length);
  };

  const prevSlide2 = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide2((prev) => (prev - 1 + elderlySlides.length) % elderlySlides.length);
  };

  const nextSlide3 = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide3((prev) => (prev + 1) % vipSlides.length);
  };

  const prevSlide3 = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide3((prev) => (prev - 1 + vipSlides.length) % vipSlides.length);
  };

  const nextSlide4 = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide4((prev) => (prev + 1) % spaceSlides.length);
  };

  const prevSlide4 = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide4((prev) => (prev - 1 + spaceSlides.length) % spaceSlides.length);
  };

  const nextSlide5 = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide5((prev) => (prev + 1) % digitalSlides.length);
  };

  const prevSlide5 = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide5((prev) => (prev - 1 + digitalSlides.length) % digitalSlides.length);
  };

  const handleDrawerWheel = (e: React.WheelEvent) => {
    if (isWheeling) return;
    if (e.deltaY > 40) {
      if (drawerPage < 4) {
        setIsWheeling(true);
        setDrawerPage(prev => prev + 1);
        setTimeout(() => setIsWheeling(false), 900);
      }
    } else if (e.deltaY < -40) {
      if (drawerPage > 0) {
        setIsWheeling(true);
        setDrawerPage(prev => prev - 1);
        setTimeout(() => setIsWheeling(false), 900);
      }
    }
  };

  const [zoomFactor, setZoomFactor] = useState(1);
  useEffect(() => {
    const updateZoom = () => {
      // Scale based on both width and height to fit screen proportionally
      setZoomFactor(Math.max(window.innerWidth / 960, window.innerHeight / 540));
    };
    updateZoom();
    window.addEventListener('resize', updateZoom);
    return () => window.removeEventListener('resize', updateZoom);
  }, []);

  return (
    <div style={{ zoom: zoomFactor, width: '100%', height: `${100 / zoomFactor}vh` }} className={`flex items-center justify-center font-sans transition-all duration-500 selection:bg-red-100 overflow-hidden ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-[#0A0A0C] via-[#121215] to-[#18181C] text-white' 
        : 'bg-gradient-to-br from-[#F5F5F7] via-[#EAEFF4] to-[#F2F6F9] text-[#1D1D1F]'
    }`}>
      
      {/* 
        Full Screen Landscape Dashboard Container
        Refactored with high-precision Apple design standards.
      */}
      <div className={`relative w-full h-full transition-all duration-500 overflow-hidden flex flex-col z-10 ${
        theme === 'dark'
          ? 'bg-[#121214]/85 backdrop-blur-3xl'
          : 'bg-white/45 backdrop-blur-3xl'
      }`}>
        
        {/* Soft Ambient Light Gradient Backgrounds (Ultra-premium, technology focus) */}
        <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: theme === 'dark' ? [0.1, 0.18, 0.1] : [0.18, 0.28, 0.18], x: [0, 8, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute -top-[15%] -left-[15%] w-[550px] h-[550px] rounded-full blur-[130px] pointer-events-none z-0 ${
              theme === 'dark' ? 'bg-red-900/15 mix-blend-screen' : 'bg-blue-100/40 mix-blend-multiply'
            }`}
        />
        <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: theme === 'dark' ? [0.07, 0.12, 0.07] : [0.08, 0.14, 0.08] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className={`absolute top-[25%] -right-[20%] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none z-0 ${
              theme === 'dark' ? 'bg-blue-950/20 mix-blend-screen' : 'bg-red-100/25 mix-blend-multiply'
            }`}
        />

        {/* Homepage Background Image */}
        {!isExpanded && rightSideMode !== 'orbit' && (
          <img 
            src={theme === 'dark' ? "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%A6%96%E9%A1%B5%E6%B7%B1%E8%89%B2.png" : "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%A6%96%E9%A1%B5.png"}
            alt="Homepage Background"
            className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
          />
        )}

        {/* ==================== Master Header Layout ==================== */}
        <header 
          style={{ 
            opacity: introStage === 'playing' ? 0 : 1, 
            transition: 'opacity 1.5s cubic-bezier(0.16, 1, 0.3, 1)',
            pointerEvents: introStage === 'playing' ? 'none' : 'auto'
          }}
          className="w-full pt-8 px-10 flex justify-between items-center z-30 relative shrink-0"
        >
          {/* Brand Logo Group */}
          <div className="flex items-center gap-2.5 select-none">
            <span className={`font-sans font-semibold tracking-tight text-[15px] transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-[#1D1D1F]'}`}>
              全国首家AI银行<span className="text-[#E30013] font-black">.</span>
            </span>
            <span className={`text-[9px] font-semibold tracking-[0.1em] border shadow-inner px-2.5 py-0.5 rounded-full backdrop-blur-md transition-all duration-300 ${
              theme === 'dark' 
                ? 'bg-neutral-800/40 border-neutral-700/50 text-[#E30013]' 
                : 'bg-white/40 border-white/70 text-[#E30013]'
            }`}>
              LAB
            </span>
          </div>

          {/* Action and Control Section - Swapped Positions */}
          <div className="flex items-center gap-3.5">
            {/* Top-Right "更多场景" Button - Swapped to the LEFT, BorderGlow dynamic edge aura */}
            <BorderGlow
              className="hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_24px_rgba(227,0,19,0.05)] z-30"
              edgeSensitivity={30}
              glowColor="359 100 45"
              backgroundColor={theme === 'dark' ? 'rgba(25, 25, 28, 0.65)' : 'rgba(255, 255, 255, 0.4)'}
              borderRadius={9999}
              glowRadius={24}
              glowIntensity={1.0}
              colors={rightSideMode === 'orbit' ? ['#E30013', '#E30013', '#FF2D55'] : ['#E30013', '#FFFFFF', '#FF8E53']}
            >
              <button 
                onClick={() => setRightSideMode(prev => prev === 'mascot' ? 'orbit' : 'mascot')}
                className={`text-[11px] font-bold px-5 py-2 flex items-center gap-1.5 cursor-pointer font-sans bg-transparent outline-none border-0 transition-colors duration-300 ${
                  rightSideMode === 'orbit' ? 'text-[#E30013]' : theme === 'dark' ? 'text-white hover:text-[#E30013]' : 'text-[#1D1D1F] hover:text-[#E30013]'
                }`}
              >
                <Globe size={12} strokeWidth={1.3} className={`${rightSideMode === 'orbit' ? 'text-[#E30013]' : theme === 'dark' ? 'text-slate-400' : 'text-slate-500'} hover:text-[#E30013] transition-colors`} />
                <span>更多场景</span>
              </button>
            </BorderGlow>
          </div>
        </header>

        {/* ==================== Main Viewport Layout (Hero Left side + Orbiting System Right side) ==================== */}
        <main className="flex-1 w-full relative z-10">
          
          {/* 1. Left Hero-Style Action Block */}
          <div 
            style={{ 
              opacity: introStage === 'playing' ? 0 : 1, 
              transition: 'opacity 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
              pointerEvents: introStage === 'playing' ? 'none' : 'auto'
            }}
            className="absolute left-10 top-[60px] w-[355px] flex flex-col items-start text-left z-10"
          >
            {/* Extremely refined category badge referencing premium tech designs - enlarged sizes */}
            <div 
              onClick={() => setIsManagementOpen(true)}
              className={`flex items-center gap-3 px-6 py-2.5 rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_24px_rgba(227,0,19,0.12)] border mb-6 select-none transition-all duration-300 cursor-pointer hover:scale-[1.02] active:scale-[0.98] ${
                theme === 'dark' 
                  ? 'bg-neutral-800/50 border-neutral-700/60 hover:bg-neutral-800/70 hover:border-[#E30013]/60' 
                  : 'bg-white/65 hover:bg-white/90 border-white/80 hover:border-[#E30013]/60'
              }`}
            >
              <span className="relative flex h-2.5 w-2.5 animate-pulse">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
              </span>
              <span className={`text-[15px] tracking-[0.12em] font-medium leading-none transition-colors duration-300 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                AI智慧管理后台
              </span>
            </div>

            {/* Premium primary text-based headline with dynamic cyber styling, Chinese and English versions */}
            <div className="flex flex-col items-center justify-center text-center select-none py-10 transition-transform duration-500 hover:scale-[1.01]">
              <div className="flex items-center justify-center gap-3.5 md:gap-4.5">
                <span className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-[0.2em] font-sans text-transparent bg-clip-text bg-gradient-to-r from-[#FF1E27] to-[#E30013] font-display select-none">
                  AI
                </span>
                <span className={`text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-[0.2em] font-sans ${theme === 'dark' ? 'text-white' : 'text-[#1D1D1F]'} select-none`}>
                  未来银行
                </span>
              </div>
              <div className="flex items-center gap-2 mt-4 select-none opacity-50">
                <span className="w-1 h-[1px] bg-[#FF1E27]" />
                <span className={`text-[10px] md:text-xs font-bold tracking-[0.35em] uppercase font-mono ${theme === 'dark' ? 'text-red-400' : 'text-[#E30013]'}`}>
                  AI Future Bank
                </span>
                <span className="w-1 h-[1px] bg-[#E30013]" />
              </div>
            </div>

            {/* Action Buttons styled with high-end BorderGlow dynamic edge pointer-sensing hover gradients - aligned nicely below the header */}
            <div className="flex items-center gap-4 mt-4">
              <BorderGlow
                className="hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_8px_24px_rgba(227,0,19,0.18)] hover:shadow-[0_12px_32px_rgba(227,0,19,0.32)]"
                edgeSensitivity={35}
                glowColor="359 100 50"
                backgroundColor="linear-gradient(to right, #FF1E27, #E30013)"
                borderRadius={9999}
                glowRadius={24}
                glowIntensity={1.2}
                colors={['#FF1E27', '#E30013', '#FF8E53']}
              >
                <button 
                  onClick={() => {
                    setIsExpanded(true);
                    setBlueprintMode('layout');
                    setLayoutActiveAccordion(null);
                  }}
                  className="h-12 px-7 text-white flex items-center gap-2 cursor-pointer font-sans bg-transparent outline-none border-0"
                >
                  <Sparkles size={13} strokeWidth={1.5} className="text-white/90 hover:rotate-12 transition-transform duration-300" />
                  <span className="text-[13px] font-bold tracking-wide text-white">进入智慧大厅</span>
                </button>
              </BorderGlow>

              <BorderGlow
                className="hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_24px_rgba(227,0,19,0.05)]"
                edgeSensitivity={35}
                glowColor="200 10 90"
                backgroundColor={theme === 'dark' ? 'rgba(25, 25, 28, 0.45)' : 'rgba(255, 255, 255, 0.35)'}
                borderRadius={9999}
                glowRadius={24}
                glowIntensity={1.0}
                colors={['#E30013', '#C0C0C0', '#FFFFFF']}
              >
                <button 
                  onClick={() => setIsBenchmarkOpen(true)}
                  className={`h-12 px-7 flex items-center gap-2 cursor-pointer font-sans bg-transparent outline-none border-0 transition-colors duration-300 ${
                    theme === 'dark' ? 'text-zinc-100 hover:text-[#E30013]' : 'text-[#1D1D1F] hover:text-[#E30013]'
                  }`}
                >
                  <Cpu size={13} strokeWidth={1.5} className="text-slate-500 hover:text-[#E30013] transition-colors" />
                  <span className="text-[13px] font-bold tracking-wide">百佳银行标杆</span>
                </button>
              </BorderGlow>
            </div>
          </div>

          {/* Trust and status assurance overlay relocated to bottom-left corner of page */}
          <div 
            style={{ 
              opacity: introStage === 'playing' ? 0 : 1, 
              transition: 'opacity 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.2s'
            }}
            className="absolute left-10 bottom-6 flex flex-col items-start gap-1 pointer-events-none select-none z-25"
          >
            <div className="flex items-center text-[#E30013]">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-2.5 h-2.5 fill-current opacity-85" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-[10px] font-medium text-slate-400 tracking-wider">
              金融高标准·百佳银行规范设计
            </span>
          </div>






          {/* 4. Elegant Orbiting Core System & Mascot Space offset to the right column center (center at left = 680px, top = 220px) */}
          <div 
            style={{ 
              opacity: introStage === 'playing' ? 0 : 1, 
              transition: 'opacity 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.15s',
              pointerEvents: introStage === 'playing' ? 'none' : 'auto'
            }}
            className="absolute top-[0px] left-[460px] w-[440px] h-[440px] flex items-center justify-center z-20"
          >
            <AnimatePresence mode="wait">
              {rightSideMode === 'mascot' ? (
                <motion.div
                  key="mascot-view"
                  initial={{ opacity: 0, scale: 0.92, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-full flex flex-col items-center justify-center select-none"
                >
                  {/* Premium Ambient circular auras matching standard financial styles */}
                  <div className="absolute w-[460px] h-[460px] rounded-full bg-gradient-to-tr from-red-500/5 via-transparent to-red-500/5 blur-3xl animate-pulse" />
                  <div className="absolute w-[360px] h-[360px] rounded-full border border-red-500/5 dark:border-red-500/10 animate-duration-[4000ms] animate-pulse" />
                  <div className="absolute w-[240px] h-[240px] rounded-full border border-dashed border-red-500/10 animate-spin" style={{ animationDuration: '40s' }} />
                  
                  {/* Waving Mascot Image deleted per user request */}

                </motion.div>
              ) : (
                <motion.div
                  key="orbit-view"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  {/* Rotation containment ring wrapper */}
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="absolute flex items-center justify-center"
                  >
                    {/* Concentric Soft Satin Rings with tech highlights */}
                    <div 
                      className={`absolute w-[240px] h-[240px] rounded-full border shadow-inner transition-all duration-500 ${
                        theme === 'dark' ? 'border-neutral-800 bg-neutral-950/20' : 'border-white/50'
                      }`} 
                    />
                    <div 
                      className="absolute w-[360px] h-[360px] rounded-full border border-red-500/15 border-dashed animate-pulse transition-all" 
                    />
                    <div 
                      className="absolute w-[480px] h-[480px] rounded-full border border-blue-200/10 transition-all" 
                    />

                    {/* Orbiting buttons centered on the r=180px dashed circle */}
                    {ORBIT_ITEMS.map((item, i) => {
                      const angle = (Math.PI * 2 / ORBIT_ITEMS.length) * i - Math.PI / 2;
                      const r = 180; 
                      const x = Math.cos(angle) * r;
                      const y = Math.sin(angle) * r;

                      return (
                        <div 
                          key={item.id} 
                          className="absolute z-20"
                          style={{ left: x, top: y, transform: 'translate(-50%, -50%)' }}
                        >
                          {/* Counter-rotation keeps icon label perfectly readable & upright */}
                          <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                            onClick={() => {
                              setSelectedSubPage(item.id);
                            }}
                            className="flex flex-col items-center gap-2 group cursor-pointer relative scale-[1.21]"
                          >
                            {/* Translucent premium liquid glass interactive bubble beads */}
                            <div className={`rounded-2xl backdrop-blur-xl flex items-center justify-center transition-all duration-300 relative overflow-hidden ${
                              item.id === 'alliance'
                                ? 'w-15 h-15 text-white shadow-[0_8px_24px_rgba(227,0,19,0.25)] bg-gradient-to-br from-[#E30013] to-[#FF2D55] border border-red-400/30 scale-110 hover:scale-115'
                                : `w-13 h-13 border flex items-center justify-center shadow-sm relative transition-all duration-300 ${
                                  theme === 'dark'
                                    ? 'border-neutral-800 text-slate-300 bg-neutral-900/55 hover:text-[#E30013] hover:border-red-500/30 hover:bg-neutral-900/80 shadow-[0_4px_16px_rgba(0,0,0,0.15)]'
                                    : 'border-white/60 text-slate-600 bg-white/40 hover:text-[#E30013] hover:border-red-500/30 shadow-[0_4px_16px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_24px_rgba(227,0,19,0.06)] hover:bg-white/60'
                                }`
                            }`}>
                              {/* Subtle light sweep */}
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none" />
                              <item.icon strokeWidth={1.3} size={item.id === 'alliance' ? 22 : 18} className="group-hover:scale-110 transition-all duration-300 z-10" />
                              
                              {/* Ring highlight container */}
                              {item.id !== 'alliance' && (
                                 <div className="absolute inset-0 rounded-2xl border border-red-500/20 scale-[1.12] opacity-0 group-hover:opacity-100 transition-all duration-300" />
                              )}
                            </div>
                            
                            {/* Standard small titles under bubble rings */}
                            <span className={`absolute top-full mt-1.5 text-[10px] tracking-wide whitespace-nowrap transition-all duration-300 font-bold orbit-label ${
                                item.id === 'alliance' ? 'text-[#E30013]' : 'text-[#1D1D1F] dark:text-zinc-100 group-hover:text-[#E30013] group-hover:scale-105'
                            }`}>
                                {item.label}
                            </span>
                          </motion.div>
                        </div>
                      );
                    })}
                  </motion.div>

                  {/* Central Holographic Sphere (stays stationary at exact center) - Enlarged with liquid glow */}
                  <div className="absolute z-30 pointer-events-auto flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [0.97, 1.03, 0.97] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      onClick={() => {
                        setSelectedSubPage('ip_features');
                        setActiveWelcomeSlide(0);
                      }}
                      className="relative w-[202px] h-[202px] flex items-center justify-center group/center cursor-pointer hover:scale-[1.04] active:scale-[0.96] transition-all duration-300"
                    >
                      {/* Soft ambient red backlight matching floating holographic sphere */}
                      <div className="absolute inset-0 rounded-full bg-red-400/20 blur-3xl animate-pulse animate-duration-[3000ms] group-hover/center:bg-red-500/35 transition-colors" />
                      
                      {/* Refined core glass overlay with silver-white and red highlights */}
                      <div className={`absolute inset-2 rounded-full shadow-[0_10px_40px_rgba(227,0,19,0.06)] border overflow-hidden backdrop-blur-2xl transition-all duration-500 group-hover/center:shadow-[0_12px_48px_rgba(227,0,19,0.25)] ${
                        theme === 'dark' 
                          ? 'bg-gradient-to-br from-neutral-800/90 via-neutral-900/85 to-neutral-950/25 border-neutral-700/60 group-hover/center:border-red-500/30' 
                          : 'bg-gradient-to-br from-white/90 via-[#F5F5F7]/85 to-blue-50/25 border-white group-hover/center:border-red-500/30'
                      }`}>
                        
                        {/* Decorative internal swirling plasma contours */}
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          className={`absolute -inset-4 rounded-full border-[1px] blur-[0.5px] ${theme === 'dark' ? 'border-white/20' : 'border-white/60'}`}
                          style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }}
                        />
                        <motion.div 
                          animate={{ rotate: -360 }}
                          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                          className="absolute -inset-2 rounded-full border-[1.5px] border-red-500/10 blur-[0.5px]"
                          style={{ borderRadius: '60% 40% 30% 70% / 50% 50% 40% 60%' }}
                        />
+
                        {/* Character Avatar Mascot Model */}
                        <img 
                          src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/IP-%E6%89%93%E6%8B%9B%E5%91%BC.png"
                          alt="AI Assistant IP Mascot"
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-contain object-center z-10 transition-transform duration-500 scale-[1.20] translate-y-[26px] origin-center opacity-95 group-hover/center:scale-[1.30] group-hover/center:translate-y-[26px]"
                        />

                        {/* Elegant interactive look overlay on hover */}
                        <div className="absolute inset-0 bg-red-950/40 opacity-0 group-hover/center:opacity-100 transition-opacity duration-300 z-20 flex flex-col items-center justify-center gap-1.5 backdrop-blur-[1.5px]">
                          <div className="w-9 h-9 rounded-full bg-white/25 border border-white/40 flex items-center justify-center shadow-[0_4px_12px_rgba(227,0,19,0.3)] backdrop-blur-md animate-bounce animate-duration-[2000ms]">
                            <Sparkles className="text-white w-4.5 h-4.5" />
                          </div>
                          <span className="text-[10px] text-white font-extrabold tracking-widest select-none font-sans uppercase">
                            品牌IP空间
                          </span>
                        </div>
                      </div>
                      
                      {/* Internal dynamic lighting bloom lens */}
                      <div className="absolute w-20 h-20 rounded-full bg-white/70 blur-xl mix-blend-overlay pointer-events-none" />
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 5. Right Margin decorative visual feedback handles - Exquisite liquid glass micro-pills */}
          <div 
            style={{ 
              opacity: introStage === 'playing' ? 0 : 1, 
              transition: 'opacity 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
              pointerEvents: introStage === 'playing' ? 'none' : 'auto'
            }}
            className="absolute right-8 bottom-6 flex flex-col gap-2 z-25 select-none animate-fade-in"
          >
            <button
              onClick={() => setTheme('light')}
              className={`w-8 h-8 rounded-full border text-[9px] font-bold tracking-wider transition-all duration-300 hover:scale-[1.08] cursor-pointer flex items-center justify-center font-sans ${
                theme === 'light'
                  ? 'bg-white border-white text-slate-900 font-bold shadow-md'
                  : theme === 'dark'
                    ? 'bg-neutral-950/40 border-neutral-800 text-slate-400 hover:text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)]'
                    : 'bg-white/40 border-white/60 text-slate-400 hover:text-[#1D1D1F] shadow-[0_4px_12px_rgba(0,0,0,0.02)]'
              }`}
            >
              明亮
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`w-8 h-8 rounded-full border text-[9px] font-bold tracking-wider transition-all duration-300 hover:scale-[1.08] cursor-pointer flex items-center justify-center font-sans ${
                theme === 'dark'
                  ? 'bg-[#E30013] border-[#E30013] text-white font-bold shadow-[0_2px_8px_rgba(227,0,19,0.5)]'
                  : 'bg-white/40 border-white/60 text-slate-400 hover:text-[#E30013] shadow-[0_4px_12px_rgba(0,0,0,0.02)]'
              }`}
            >
              深色
            </button>
          </div>

        </main>

        {/* ==================== AI智慧管理后台 ==================== */}
        <AnimatePresence>
          {isManagementOpen && (
            <>
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsManagementOpen(false)}
                className="absolute inset-0 bg-black/40 backdrop-blur-md z-[60] cursor-pointer"
              />

              {/* Management Layout Wrapper */}
              <div className="absolute inset-x-8 top-24 bottom-8 z-[70] flex gap-5 pointer-events-none">
                
                {/* Left Side: Dropdown Catalog Bar from Top */}
                <motion.div
                  initial={{ y: -60, opacity: 0, scale: 0.98 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: -40, opacity: 0, scale: 0.98 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                  className={`w-[280px] p-4 rounded-[28px] pointer-events-auto flex flex-col gap-2 shadow-[0_24px_64px_rgba(0,0,0,0.4)] border ${
                    theme === 'dark'
                      ? 'bg-[#151518]/95 border-neutral-800 backdrop-blur-2xl'
                      : 'bg-white/95 border-slate-200/80 backdrop-blur-2xl'
                  }`}
                >
                  <div className={`px-4 py-4 border-b mb-4 ${theme === 'dark' ? 'border-white/5' : 'border-slate-100'}`}>
                    <div className="flex items-center gap-2">
                      <Cpu size={18} className="text-[#E30013]" />
                      <h2 className={`font-extrabold tracking-tight text-xl ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                        AI智慧管理后台
                      </h2>
                    </div>
                  </div>
                  
                  {[
                    { title: '网点数据总览', icon: <Activity size={18} /> },
                    { title: '场景效能分析', icon: <Zap size={18} /> },
                    { title: '内容运营中心', icon: <BookOpen size={18} /> },
                    { title: '设备健康与管理', icon: <Cpu size={18} /> }
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => setManagementTab(idx)}
                      className={`w-full text-left px-5 py-4 rounded-2xl transition-all duration-300 flex items-center gap-3.5 cursor-pointer origin-left ${
                        managementTab === idx
                          ? `${theme === 'dark' ? 'bg-gradient-to-r from-[#E30013]/15 to-[#E30013]/5 text-[#E30013] border border-[#E30013]/20 shadow-lg shadow-[#E30013]/5' : 'bg-gradient-to-r from-[#E30013]/10 to-transparent text-[#E30013] border border-[#E30013]/10 shadow-lg shadow-[#E30013]/5'} scale-[1.04]`
                          : `${theme === 'dark' ? 'text-zinc-400 hover:bg-white/5 hover:text-white' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'} border border-transparent`
                      }`}
                    >
                      <span className={`transition-transform duration-300 ${managementTab === idx ? 'scale-110' : ''}`}>
                        {item.icon}
                      </span>
                      <span className={`tracking-wide transition-all duration-300 ${managementTab === idx ? 'font-bold text-[16px]' : 'font-medium text-[13.5px]'}`}>
                        {item.title}
                      </span>
                    </button>
                  ))}
                  
                  <div className="mt-auto pt-4">
                    <button
                      onClick={() => setIsManagementOpen(false)}
                      className={`w-full py-2 rounded-xl border text-[10px] uppercase tracking-widest font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        theme === 'dark' ? 'border-neutral-800 text-neutral-400 hover:bg-neutral-800 hover:text-white' : 'border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <X size={12} /> 返回智慧大厅
                    </button>
                  </div>
                </motion.div>

                {/* Right Side: Content Box */}
                <motion.div
                  key={`content-${managementTab}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className={`flex-1 rounded-[32px] pointer-events-auto p-12 overflow-y-auto shadow-[0_24px_64px_rgba(0,0,0,0.4)] border ${
                    theme === 'dark'
                      ? 'bg-[#151518]/95 border-neutral-800 backdrop-blur-2xl'
                      : 'bg-white/95 border-slate-200/80 backdrop-blur-2xl'
                  }`}
                >
                  {/* Content blocks corresponding to managementTab */}
                  {managementTab === 0 && (
                    <div className="h-full w-full flex flex-col pt-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="flex justify-between items-center mb-6">
                        <div>
                          <h1 className={`text-2xl md:text-3xl font-extrabold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>网点数据总览</h1>
                          <p className={`mt-1 text-xs font-medium ${theme === 'dark' ? 'text-zinc-500' : 'text-slate-500'}`}>实时客流与服务监测体系</p>
                        </div>
                        <div className={`text-[10px] uppercase font-mono tracking-widest font-bold flex items-center gap-2 px-3 py-1.5 rounded-full border ${theme === 'dark' ? 'text-zinc-400 border-neutral-800 bg-[#151518]/60' : 'text-slate-500 border-slate-200 bg-white'}`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          REAL-TIME ACTIVE
                        </div>
                      </div>
                      
                      {/* Main Chart - Takes up entire remaining space */}
                      <div className={`flex-1 rounded-[24px] border flex flex-col overflow-hidden relative shadow-sm ${theme === 'dark' ? 'bg-[#151518]/60 border-neutral-800' : 'bg-white border-slate-200'}`}>
                        <div className={`p-4 px-6 flex justify-between items-center border-b z-10 ${theme === 'dark' ? 'border-neutral-800 bg-[#0f0f12]/80 backdrop-blur-md' : 'border-slate-100 bg-white/80 backdrop-blur-md'}`}>
                          <h3 className={`text-[11px] uppercase tracking-widest font-bold flex items-center gap-2 ${theme === 'dark' ? 'text-zinc-400' : 'text-slate-500'}`}>
                            <Activity size={14} className={theme === 'dark' ? 'text-zinc-500' : 'text-slate-400'} />
                            网点实时客流密度图
                          </h3>
                          <div className="flex gap-4 text-[10px] font-bold font-mono tracking-widest uppercase">
                            <span className="flex items-center gap-1.5 text-blue-500"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" />IDLE</span>
                            <span className="flex items-center gap-1.5 text-emerald-500"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />NORMAL</span>
                            <span className="flex items-center gap-1.5 text-orange-500"><div className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)] animate-pulse" />BUSY</span>
                          </div>
                        </div>
                        
                        <div className={`flex-1 relative w-full h-full p-4 md:p-8 flex items-center justify-center overflow-hidden ${theme === 'dark' ? 'bg-[#0A0A0C]' : 'bg-zinc-50'}`}>
                          <div className={`flex flex-col items-center justify-center border-2 border-dashed rounded-3xl w-full h-full opacity-60 ${theme === 'dark' ? 'border-neutral-800 text-neutral-500' : 'border-slate-300 text-slate-400'}`}>
                            <Activity size={48} className="mb-4 opacity-40" />
                            <span className="font-mono text-sm tracking-widest uppercase">Data Chart Deleted</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {managementTab === 1 && (
                    <div className="h-full w-full flex flex-col pt-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
                       <h1 className={`text-4xl font-extrabold tracking-tight mb-8 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>场景效能分析</h1>
                        <div className={`flex-1 flex flex-col items-center justify-center border-2 border-dashed rounded-3xl opacity-60 ${theme === 'dark' ? 'border-neutral-700' : 'border-slate-300'}`}>
                          <Zap size={48} className={`mb-4 opacity-40 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`} />
                          <span className={`font-mono text-sm tracking-widest uppercase ${theme === 'dark' ? 'text-neutral-400' : 'text-slate-500'}`}>Performance Analytics Dashboard</span>
                        </div>
                    </div>
                  )}
                  {managementTab === 2 && (
                    <div className="h-full w-full flex flex-col pt-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
                       <h1 className={`text-4xl font-extrabold tracking-tight mb-8 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>内容运营中心</h1>
                        <div className={`flex-1 flex flex-col items-center justify-center border-2 border-dashed rounded-3xl opacity-60 ${theme === 'dark' ? 'border-neutral-700' : 'border-slate-300'}`}>
                          <BookOpen size={48} className={`mb-4 opacity-40 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`} />
                          <span className={`font-mono text-sm tracking-widest uppercase ${theme === 'dark' ? 'text-neutral-400' : 'text-slate-500'}`}>Content Operations & Scheduling</span>
                        </div>
                    </div>
                  )}
                  {managementTab === 3 && (
                    <div className="h-full w-full flex flex-col pt-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
                       <h1 className={`text-4xl font-extrabold tracking-tight mb-8 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>设备健康与管理</h1>
                        <div className={`flex-1 flex flex-col items-center justify-center border-2 border-dashed rounded-3xl opacity-60 ${theme === 'dark' ? 'border-neutral-700' : 'border-slate-300'}`}>
                          <Cpu size={48} className={`mb-4 opacity-40 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`} />
                          <span className={`font-mono text-sm tracking-widest uppercase ${theme === 'dark' ? 'text-neutral-400' : 'text-slate-500'}`}>Hardware Fleet Telemetry</span>
                        </div>
                    </div>
                  )}
                </motion.div>

              </div>
            </>
          )}
        </AnimatePresence>

        {/* ==================== Slide-out Drawer Panel: Click trigger to explore spaces ==================== */}
        <AnimatePresence>
          {isExpanded && (
            <>
              {/* Click-away Backdrop Layer */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsExpanded(false)}
                className="absolute inset-0 bg-black/10 backdrop-blur-xs z-35 cursor-pointer"
              />

              {/* Drawer Content Area */}
              <motion.div
                onWheel={handleDrawerWheel}
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 220 }}
                className={`absolute inset-0 w-full h-full flex flex-col z-40 overflow-hidden transition-all duration-500 ${
                  theme === 'dark'
                    ? 'bg-[#151518]/96 shadow-2xl backdrop-blur-3xl text-white'
                    : 'bg-white/85 backdrop-blur-3xl shadow-2xl text-slate-900'
                }`}
              >
                {/* Global Close Button in Magazine style */}
                <button 
                  onClick={() => setIsExpanded(false)}
                  className={`absolute right-8 top-8 z-50 p-2.5 rounded-full border transition-all duration-300 backdrop-blur-md cursor-pointer ${
                    theme === 'dark'
                      ? 'text-neutral-400 hover:text-white bg-neutral-900/60 border-neutral-800 hover:border-neutral-700 hover:scale-105 shadow-lg'
                      : 'text-slate-500 hover:text-slate-900 bg-white/70 border-slate-200 hover:border-slate-300 hover:scale-105 shadow-md'
                  }`}
                  aria-label="Close panel"
                >
                  <X size={15} strokeWidth={2} />
                </button>

                {/* Sliding inner container */}
                <motion.div
                  animate={{ y: `-${drawerPage * (100 / 5)}%` }}
                  transition={{ type: "spring", damping: 28, stiffness: 180 }}
                  className="w-full h-[500%] flex flex-col items-center"
                >
                  {/* ================= PAGE 0: 智慧大厅全景（首家AI银行） ================= */}
                  <div className="w-full h-1/5 flex flex-row relative select-none overflow-hidden">
                    {/* Left Side: Scaled elegant containing layout for the floor plan image and the title */}
                    <div className="w-[68%] h-full flex flex-col justify-between pl-14 pr-6 py-12 relative">
                      {/* Top Header Labeling Section (Moved to the left-hand column) */}
                      <div className="shrink-0 mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E30013]"></span>
                          <span className={`text-[10px] uppercase font-bold tracking-[0.25em] ${theme === 'dark' ? 'text-neutral-400' : 'text-slate-500'}`}>
                            ARCHITECTURAL BLUEPRINT
                          </span>
                        </div>
                        <h2 className={`text-3xl font-bold tracking-widest transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                          <span className="text-[#E30013]">7</span>大区域，<span className="text-[#E30013]">20＋</span>智慧场景
                        </h2>
                        <div className="h-px bg-gradient-to-r from-neutral-200 dark:from-neutral-800 to-transparent mt-3 w-48" />
                        
                        {/* Interactive Toggle Buttons for Plan Layout & Movement Line */}
                        <div className="flex items-center gap-2.5 mt-4">
                          <button
                            onClick={() => {
                              setBlueprintMode('layout');
                              setLayoutActiveAccordion(null);
                            }}
                            className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                              blueprintMode === 'layout' && layoutActiveAccordion === null
                                ? 'bg-[#E30013] text-white shadow-md'
                                : theme === 'dark'
                                  ? 'bg-neutral-800/80 text-neutral-400 hover:bg-neutral-700 hover:text-white'
                                  : 'bg-neutral-100 text-slate-600 hover:bg-neutral-200/80 hover:text-slate-900'
                            }`}
                          >
                            平面布局
                          </button>
                          <button
                            onClick={() => {
                              setBlueprintMode('flow');
                              setLayoutActiveAccordion(null);
                            }}
                            className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                              blueprintMode === 'flow' && layoutActiveAccordion === null
                                ? 'bg-[#E30013] text-white shadow-md'
                                : theme === 'dark'
                                  ? 'bg-neutral-800/80 text-neutral-400 hover:bg-neutral-700 hover:text-white'
                                  : 'bg-neutral-100 text-slate-600 hover:bg-neutral-200/80 hover:text-slate-900'
                            }`}
                          >
                            平面动线
                          </button>
                        </div>
                      </div>

                      <div className="flex-1 w-full flex items-center justify-center overflow-hidden relative group/imgcontainer">
                        {(() => {
                          const activeFloorIdx = layoutActiveAccordion ?? 0;
                          const currentImgSrc = (isEditingBlueprint && blueprintPreviewImage)
                            ? blueprintPreviewImage
                            : (layoutActiveAccordion !== null
                              ? (blueprintMode === 'layout'
                                ? (blueprintImages[layoutActiveAccordion] || page0Slide0Image)
                                : (blueprintFlowImages[layoutActiveAccordion] || "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E7%BD%91%E7%82%B9%E5%AF%BC%E8%A7%88.png"))
                              : (blueprintMode === 'layout'
                                ? standaloneLayoutImg
                                : standaloneFlowImg));
                          return (
                            <>
                              <img 
                                src={currentImgSrc} 
                                alt="National First AI Bank Hall Blueprint" 
                                className="max-w-full max-h-[95%] object-contain rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 shadow-[0_12px_32px_rgba(0,0,0,0.04)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.35)] select-none transition-transform duration-500 hover:scale-[1.01]"
                                referrerPolicy="no-referrer"
                              />

                              {/* Floating feedback message toast */}
                              <AnimatePresence>
                                {blueprintSubmitMessage && (
                                  <motion.div
                                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                    className="absolute top-4 left-1/2 -translate-x-1/2 z-50 px-4.5 py-2.5 bg-neutral-900/95 dark:bg-neutral-800/95 text-white text-[11px] font-medium rounded-full shadow-xl border border-neutral-700/50 flex items-center gap-2 backdrop-blur-sm"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping"></span>
                                    {blueprintSubmitMessage}
                                  </motion.div>
                                )}
                              </AnimatePresence>

                              {/* Interactive Edit/Pen Floating Controls Overlay on Hover */}
                              {!isEditingBlueprint && (
                                <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/15 opacity-0 group-hover/imgcontainer:opacity-100 transition-opacity duration-300 rounded-2xl">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setBlueprintPreviewImage(null);
                                      setIsEditingBlueprint(true);
                                    }}
                                    className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-[#E30013]/90 hover:bg-[#E30013] text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                                  >
                                    <Camera size={13} />
                                    编辑当前{blueprintMode === 'layout' ? '平面布局' : '平面动线'}图片
                                  </button>
                                </div>
                              )}

                              {/* Elegant Magazine-style Blueprint Editor Panel */}
                              <AnimatePresence>
                                {isEditingBlueprint && (
                                  <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    onClick={(e) => e.stopPropagation()}
                                    className="absolute inset-4 z-50 flex flex-col items-center justify-start p-4 bg-white/95 dark:bg-[#0e0e11]/95 backdrop-blur-md rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 shadow-2xl overflow-y-auto scrollbar-none"
                                  >
                                    <div className="w-full max-w-sm min-h-min space-y-4">
                                      <div className="text-center space-y-1">
                                        <h3 className={`text-md font-light tracking-widest ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                                          {layoutActiveAccordion !== null
                                            ? `编辑第 ${layoutActiveAccordion + 1} 区域 ${blueprintMode === 'layout' ? '平面布局' : '平面动线'} 展现图`
                                            : `编辑总体 ${blueprintMode === 'layout' ? '平面布局' : '平面动线'} 展现图`
                                          }
                                        </h3>
                                        <p className="text-[9px] text-neutral-400 font-mono uppercase tracking-wider">
                                          {layoutActiveAccordion !== null
                                            ? `Edit Area ${layoutActiveAccordion + 1} ${blueprintMode === 'layout' ? 'Plan Layout' : 'Plan Movement Flow'} Image`
                                            : `Edit Overall ${blueprintMode === 'layout' ? 'Plan Layout' : 'Plan Movement Flow'} Image`
                                          }
                                        </p>
                                      </div>

                                      <div className="space-y-3.5">
                                        {/* Upload local image */}
                                        <div className="space-y-1">
                                          <label className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider">
                                            本地文件上传
                                          </label>
                                          <button
                                            onClick={() => fileInputRef.current?.click()}
                                            className="w-full flex flex-col items-center justify-center py-3 px-3 border border-dashed border-neutral-300 dark:border-neutral-700 hover:border-[#E30013]/60 dark:hover:border-[#E30013]/60 rounded-xl transition-colors bg-neutral-50/50 dark:bg-neutral-900/30 cursor-pointer text-neutral-600 dark:text-neutral-400 group"
                                          >
                                            <Camera className="w-5 h-5 text-neutral-400 group-hover:text-[#E30013] mb-1 transition-colors" />
                                            <span className="text-[11px] font-medium">选择本地图片文件</span>
                                            <span className="text-[8px] text-neutral-400 mt-0.5">选择后可在背景中实时预览</span>
                                          </button>
                                          <input
                                            type="file"
                                            ref={fileInputRef}
                                            onChange={(e) => {
                                              const file = e.target.files?.[0];
                                              if (file) {
                                                const reader = new FileReader();
                                                reader.onload = (event) => {
                                                  if (event.target?.result) {
                                                    const rawVal = event.target!.result as string;
                                                    const img = new Image();
                                                    img.src = rawVal;
                                                    img.onload = () => {
                                                      const canvas = document.createElement('canvas');
                                                      let width = img.width;
                                                      let height = img.height;
                                                      const MAX_DIM = 1024;
                                                      if (width > MAX_DIM || height > MAX_DIM) {
                                                        if (width > height) {
                                                          height = Math.round((height * MAX_DIM) / width);
                                                          width = MAX_DIM;
                                                        } else {
                                                          width = Math.round((width * MAX_DIM) / height);
                                                          height = MAX_DIM;
                                                        }
                                                      }
                                                      canvas.width = width;
                                                      canvas.height = height;
                                                      const ctx = canvas.getContext('2d');
                                                      if (ctx) {
                                                        ctx.drawImage(img, 0, 0, width, height);
                                                        const newVal = canvas.toDataURL('image/jpeg', 0.7);
                                                        setBlueprintPreviewImage(newVal);
                                                        if (blueprintMode === 'layout') {
                                                          if (layoutActiveAccordion !== null) {
                                                            setBlueprintImages(prev => {
                                                              const next = [...prev];
                                                              next[layoutActiveAccordion] = newVal;
                                                              safeLocalStorage.setItem("blueprintImages", JSON.stringify(next));
                                                              return next;
                                                            });
                                                          } else {
                                                            setStandaloneLayoutImg(newVal);
                                                            safeLocalStorage.setItem("standaloneLayoutImg", newVal);
                                                          }
                                                        } else {
                                                          if (layoutActiveAccordion !== null) {
                                                            setBlueprintFlowImages(prev => {
                                                              const next = [...prev];
                                                              next[layoutActiveAccordion] = newVal;
                                                              safeLocalStorage.setItem("blueprintFlowImages", JSON.stringify(next));
                                                              return next;
                                                            });
                                                          } else {
                                                            setStandaloneFlowImg(newVal);
                                                            safeLocalStorage.setItem("standaloneFlowImg", newVal);
                                                          }
                                                        }
                                                      }
                                                    };
                                                    img.onerror = () => {
                                                      setBlueprintPreviewImage(rawVal);
                                                      if (blueprintMode === 'layout') {
                                                        if (layoutActiveAccordion !== null) {
                                                          setBlueprintImages(prev => {
                                                            const next = [...prev];
                                                            next[layoutActiveAccordion] = rawVal;
                                                            safeLocalStorage.setItem("blueprintImages", JSON.stringify(next));
                                                            return next;
                                                          });
                                                        } else {
                                                          setStandaloneLayoutImg(rawVal);
                                                          safeLocalStorage.setItem("standaloneLayoutImg", rawVal);
                                                        }
                                                      } else {
                                                        if (layoutActiveAccordion !== null) {
                                                          setBlueprintFlowImages(prev => {
                                                            const next = [...prev];
                                                            next[layoutActiveAccordion] = rawVal;
                                                            safeLocalStorage.setItem("blueprintFlowImages", JSON.stringify(next));
                                                            return next;
                                                          });
                                                        } else {
                                                          setStandaloneFlowImg(rawVal);
                                                          safeLocalStorage.setItem("standaloneFlowImg", rawVal);
                                                        }
                                                      }
                                                    };
                                                  }
                                                };
                                                reader.readAsDataURL(file);
                                              }
                                            }}
                                            className="hidden"
                                            accept="image/*"
                                          />
                                        </div>

                                        {/* Link image from internet */}
                                        <div className="space-y-1">
                                          <label className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider block">
                                            {layoutActiveAccordion !== null
                                              ? `输入网络图片 URL (第 ${layoutActiveAccordion + 1} 区域)`
                                              : "输入网络图片 URL (总体)"
                                            }
                                          </label>
                                          <div className="flex gap-2">
                                            <input
                                              type="text"
                                              placeholder="https://example.com/image.png"
                                              value={blueprintUrlInput}
                                              onChange={(e) => setBlueprintUrlInput(e.target.value)}
                                              className="flex-1 px-2.5 py-1 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 focus:outline-none focus:border-[#E30013] text-neutral-800 dark:text-neutral-200"
                                            />
                                            <button
                                              onClick={() => {
                                                if (blueprintUrlInput.trim()) {
                                                  const url = blueprintUrlInput.trim();
                                                  setBlueprintPreviewImage(url);
                                                }
                                              }}
                                              className="px-3 py-1 text-xs font-semibold bg-[#E30013] hover:bg-[#ff1e32] text-white rounded-lg transition-colors cursor-pointer"
                                            >
                                              预览
                                            </button>
                                          </div>
                                        </div>

                                        {/* Quick Presets / Selection */}
                                        <div className="space-y-1">
                                          <label className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider block">
                                            预设图快速恢复
                                          </label>
                                          <div className="grid grid-cols-2 gap-2">
                                            <button
                                              onClick={() => {
                                                const alternateImg = blueprintMode === 'layout'
                                                  ? "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E7%A7%91%E6%8A%80%E9%87%91%E8%9E%8D2.png"
                                                  : "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E5%AE%A2%E6%B5%81%E9%AB%98%E5%B3%B0.png";
                                                setBlueprintPreviewImage(alternateImg);
                                              }}
                                              className="p-1.5 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-lg hover:border-[#E30013]/60 text-left text-[10px] font-medium text-neutral-700 dark:text-neutral-300 cursor-pointer flex items-center gap-1.5"
                                            >
                                              <div className="w-4 h-4 rounded bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-[8px] font-bold text-neutral-400">01</div>
                                              <span>{blueprintMode === 'layout' ? '科创金融平面' : '客流动线图'}</span>
                                            </button>
                                          </div>
                                        </div>
                                      </div>

                                      {/* Action Buttons: Submit (Save Pinned) / Cancel / Restore Defaults */}
                                      <div className="sticky bottom-0 flex flex-col gap-2 pt-3 pb-1 border-t border-neutral-100 dark:border-neutral-900 bg-white/95 dark:bg-[#0e0e11]/95 backdrop-blur-md">
                                        <button
                                          onClick={async () => {
                                            const finalImg = blueprintPreviewImage || blueprintUrlInput.trim();
                                            if (finalImg) {
                                              const persistedImg = await persistImageSourceInCode(
                                                getBlueprintImageKey(blueprintMode, layoutActiveAccordion),
                                                finalImg,
                                              );
                                              if (blueprintMode === 'layout') {
                                                if (layoutActiveAccordion !== null) {
                                                  setBlueprintImages(prev => {
                                                    const next = [...prev];
                                                    next[layoutActiveAccordion] = persistedImg;
                                                    safeLocalStorage.setItem("blueprintImages", JSON.stringify(next));
                                                    return next;
                                                  });
                                                } else {
                                                  setStandaloneLayoutImg(persistedImg);
                                                  safeLocalStorage.setItem("standaloneLayoutImg", persistedImg);
                                                }
                                              } else {
                                                if (layoutActiveAccordion !== null) {
                                                  setBlueprintFlowImages(prev => {
                                                    const next = [...prev];
                                                    next[layoutActiveAccordion] = persistedImg;
                                                    safeLocalStorage.setItem("blueprintFlowImages", JSON.stringify(next));
                                                    return next;
                                                  });
                                                } else {
                                                  setStandaloneFlowImg(persistedImg);
                                                  safeLocalStorage.setItem("standaloneFlowImg", persistedImg);
                                                }
                                              }
                                            }
                                            setBlueprintUrlInput("");
                                            setBlueprintPreviewImage(null);
                                            const displayTitle = layoutActiveAccordion !== null
                                              ? `区域 ${layoutActiveAccordion + 1}`
                                              : `总体`;
                                            setBlueprintSubmitMessage(`🎉 ${displayTitle} 的 ${blueprintMode === 'layout' ? '平面布局' : '平面动线'}图片已提交并成功固定！`);
                                            setTimeout(() => setBlueprintSubmitMessage(null), 3000);
                                            setIsEditingBlueprint(false);
                                          }}
                                          className="w-full flex items-center justify-center gap-2 py-2 px-4 text-xs font-bold rounded-xl bg-gradient-to-r from-[#E30013] to-[#ff2c3b] hover:from-[#ff1a2e] hover:to-[#ff4553] text-white shadow-md hover:shadow-lg active:scale-[0.98] transition-all duration-200 cursor-pointer border-0 outline-none"
                                        >
                                          <span>确认提交该图片 (永久固定)</span>
                                        </button>

                                        <div className="flex gap-2">
                                          <button
                                            onClick={async () => {
                                              setBlueprintUrlInput("");
                                              setBlueprintPreviewImage(null);
                                              setIsEditingBlueprint(false);
                                            }}
                                            className="flex-1 py-1.5 px-3 text-[10px] font-medium border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 text-neutral-500 dark:text-neutral-400 rounded-lg transition-colors cursor-pointer text-center outline-none bg-transparent"
                                          >
                                            取消返回 (不保存)
                                          </button>
                                          
                                          <button
                                            onClick={async () => {
                                              const confirmMsg = layoutActiveAccordion !== null
                                                ? "确定要清除该区域自定义设置，恢复初始预设吗？"
                                                : "确定要清除总体自定义设置，恢复初始预设吗？";
                                              if (safeConfirm(confirmMsg)) {
                                                if (blueprintMode === 'layout') {
                                                  if (layoutActiveAccordion !== null) {
                                                    const defaultLayoutImg = [
                                                      page0Slide0Image,
                                                      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%93%B6%E5%8F%91%E7%A9%BA%E9%97%B41%20(2).png",
                                                      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E4%B8%AA%E8%B4%B71.jpg",
                                                      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E6%95%B0%E5%AD%97%E9%87%91%E8%9E%8D%20(2).png",
                                                      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E7%A7%91%E6%8A%80%E9%87%91%E8%9E%8D2.png",
                                                      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%8E%85%E5%A0%82%E7%A9%BA%E9%97%B4.jpg",
                                                      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%B5%E9%87%91%E5%B1%9E%E7%A9%BA%E9%97%B4.jpg"
                                                    ][layoutActiveAccordion];
                                                    const persistedDefaultLayoutImg = await persistImageSourceInCode(
                                                      getBlueprintImageKey('layout', layoutActiveAccordion),
                                                      defaultLayoutImg,
                                                    );
                                                    setBlueprintImages(prev => {
                                                      const next = [...prev];
                                                      next[layoutActiveAccordion] = persistedDefaultLayoutImg;
                                                      safeLocalStorage.setItem("blueprintImages", JSON.stringify(next));
                                                      return next;
                                                    });
                                                  } else {
                                                    const defaultImg = "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%8E%85%E5%A0%82%E7%A9%BA%E9%97%B4.jpg";
                                                    const persistedDefaultImg = await persistImageSourceInCode(getBlueprintImageKey('layout', null), defaultImg);
                                                    setStandaloneLayoutImg(persistedDefaultImg);
                                                    safeLocalStorage.setItem("standaloneLayoutImg", persistedDefaultImg);
                                                  }
                                                } else {
                                                  if (layoutActiveAccordion !== null) {
                                                    const defaultFlowImg = [
                                                      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E7%BD%91%E7%82%B9%E5%AF%BC%E8%A7%88.png",
                                                      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%93%B6%E5%8F%91-%E9%A6%96%E9%A1%B5.png",
                                                      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E4%B8%AA%E8%B4%B72.jpg",
                                                      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E5%AE%A2%E6%B5%81%E9%AB%98%E5%B3%B0.png",
                                                      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E7%A7%91%E6%8A%80%E9%87%91%E8%9E%8D2.png",
                                                      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%8E%85%E5%A0%82%E7%A9%BA%E9%97%B4.jpg",
                                                      "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%B5%E9%87%91%E5%B1%9E%E7%A9%BA%E9%97%B42.jpg"
                                                    ][layoutActiveAccordion];
                                                    const persistedDefaultFlowImg = await persistImageSourceInCode(
                                                      getBlueprintImageKey('flow', layoutActiveAccordion),
                                                      defaultFlowImg,
                                                    );
                                                    setBlueprintFlowImages(prev => {
                                                      const next = [...prev];
                                                      next[layoutActiveAccordion] = persistedDefaultFlowImg;
                                                      safeLocalStorage.setItem("blueprintFlowImages", JSON.stringify(next));
                                                      return next;
                                                    });
                                                  } else {
                                                    const defaultImg = "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%BF%8E%E5%AE%BE-%E7%BD%91%E7%82%B9%E5%AF%BC%E8%A7%88.png";
                                                    const persistedDefaultImg = await persistImageSourceInCode(getBlueprintImageKey('flow', null), defaultImg);
                                                    setStandaloneFlowImg(persistedDefaultImg);
                                                    safeLocalStorage.setItem("standaloneFlowImg", persistedDefaultImg);
                                                  }
                                                }
                                                const resetLabel = layoutActiveAccordion !== null ? "该区域" : "总体";
                                                setBlueprintSubmitMessage(`已重置${resetLabel}为默认预设`);
                                                setTimeout(() => setBlueprintSubmitMessage(null), 3000);
                                                setIsEditingBlueprint(false);
                                              }
                                            }}
                                            className="py-1.5 px-2.5 text-[10px] font-medium text-[#E30013] hover:bg-red-50 dark:hover:bg-red-950/20 border border-transparent rounded-lg transition-colors cursor-pointer text-center outline-none bg-transparent"
                                          >
                                            恢复默认
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </>
                          );
                        })()}
                      </div>
                    </div>

                    {/* Right Side: Editorial Layout Column, menus shifted to start strictly at the top */}
                    <div className="w-[32%] h-full flex flex-col pl-6 pr-12 py-12 relative overflow-hidden select-none">
                      {/* Scrollable list of 6 menus in Minimalist Journal index style starting directly at top */}
                      <div className="flex-1 overflow-y-auto pr-1 space-y-0 divide-y divide-neutral-100 dark:divide-neutral-800/60 max-h-full scrollbar-none">
                        {[
                          {
                            title: "潮涌工行·品牌迎宾",
                            subItems: [
                              { name: "1. AI智慧迎宾" },
                              { name: "2. 品牌流媒体" },
                              { name: "3. 信用卡漂流" },
                              { name: "4. 数智浙江" }
                            ]
                          },
                          {
                            title: "潮润万家·便民服务",
                            subItems: [
                              { name: "5. 公示公告" },
                              { name: "6. 公众教育" },
                              { name: "7. 工行驿站" },
                              { name: "8. 礼品兑换" }
                            ]
                          },
                          {
                            title: "潮创未来·个贷中心",
                            subItems: [
                              { name: "9. 普惠金融" },
                              { name: "10. 财富头等舱" }
                            ]
                          },
                          {
                            title: "潮联无界·业务办理",
                            subItems: [
                              { name: "11. 非现金服务区" },
                              { name: "12. 现金服务区" },
                              { name: "13. 生态休闲绿岛" },
                              { name: "14. 远程服务舱" },
                              { name: "15. 智能服务区" }
                            ]
                          },
                          {
                            title: "潮起之江·科技金融",
                            subItems: [
                              { name: "16. 企业快闪区" },
                              { name: "17. 科技未来舱" },
                              { name: "18. 星轨展台" }
                            ]
                          },
                          {
                            title: "潮享生活·咖啡金融",
                            subItems: [
                              { name: "19. 咖啡生活" },
                              { name: "20. 金融会客厅" }
                            ]
                          },
                          {
                            title: "潮聚雅集·贵宾服务",
                            subItems: [
                              { name: "21. 贵金属展示区" }
                            ]
                          }
                        ].map((menu, index) => {
                          const isOpen = layoutActiveAccordion === index;
                          const serialStr = `0${index + 1}`;
                          return (
                            <div 
                              key={index} 
                              className={`py-4 transition-all duration-300 ${
                                isOpen ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                              }`}
                            >
                              {/* Index Header Row */}
                              <button
                                onClick={() => setLayoutActiveAccordion(isOpen ? null : index)}
                                className="w-full flex items-baseline text-left cursor-pointer group py-1.5"
                              >
                                <div className="flex items-baseline gap-4">
                                  <span className={`text-[10px] font-mono tracking-wider font-semibold transition-colors duration-300 ${
                                    isOpen ? 'text-[#E30013]' : 'text-neutral-400 dark:text-neutral-500'
                                  }`}>
                                    {serialStr}
                                  </span>
                                  <span className={`text-[13px] font-semibold tracking-widest transition-colors duration-300 ${
                                    isOpen 
                                      ? 'text-[#E30013]' 
                                      : (theme === 'dark' ? 'text-neutral-200 group-hover:text-white' : 'text-slate-800 group-hover:text-slate-950')
                                  }`}>
                                    {menu.title}
                                  </span>
                                </div>
                              </button>

                              {/* Magazine Accordion Sub-items List */}
                              <AnimatePresence initial={false}>
                                {isOpen && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.25, ease: "easeInOut" }}
                                    className="overflow-hidden"
                                  >
                                    <div className="pt-3 pb-1 pl-8 space-y-3">
                                      {menu.subItems.map((sub, sIdx) => (
                                        <div 
                                          key={sIdx} 
                                          className="group border-l border-neutral-200 dark:border-neutral-800 hover:border-[#E30013]/60 pl-3 transition-colors duration-300"
                                        >
                                          <div className={`text-[11px] font-semibold transition-colors flex items-center gap-1.5 ${
                                            theme === 'dark' ? 'text-neutral-200 group-hover:text-white' : 'text-slate-800 group-hover:text-[#E30013]'
                                          }`}>
                                            {sub.name}
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* ================= PAGE 1: 科技金融 ================= */}
                  <div className="w-full h-1/5 relative select-none overflow-hidden flex flex-col">
                    {/* Full-bleed Slideshow Component */}
                    <div className="absolute inset-0 w-full h-full z-0">
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="w-full h-full relative group transition-all duration-500"
                      >
                        {/* Image array containers */}
                        <div className="absolute inset-0 w-full h-full">
                          {enterpriseSlides.map((slide, index) => (
                            <motion.div
                               key={index}
                               initial={false}
                               animate={{
                                 opacity: activeSlide0 === index ? 1 : 0,
                                 x: activeSlide0 === index ? '0%' : (index < activeSlide0 ? '-105%' : '105%')
                               }}
                               transition={{ type: 'spring', damping: 26, stiffness: 170 }}
                               className="absolute inset-0 w-full h-full"
                               style={{ pointerEvents: activeSlide0 === index ? 'auto' : 'none' }}
                            >
                              <img 
                                src={slide.url}
                                alt={slide.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </motion.div>
                          ))}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none z-10" />
                        </div>

                        {/* Interactive Edit Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                          <button
                            onClick={() => {
                              const currentSlide = enterpriseSlides[activeSlide0];
                              const currentDesc = getEnterpriseSlideDescription(currentSlide);
                              setEditingSlideInfo({
                                pageIndex: 1,
                                slideIndex: activeSlide0,
                                title: currentSlide.title,
                                desc: currentDesc,
                                url: currentSlide.url
                              });
                              setSlideEditTitleInput(currentSlide.title);
                              setSlideEditDescInput(currentDesc);
                              setSlideEditUrlInput(currentSlide.url);
                            }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-[#E30013]/90 hover:bg-[#E30013] text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                          >
                            <Camera size={13} />
                            编辑当前图片
                          </button>
                        </div>

                        {/* Navigation layout controls */}
                        <button 
                          onClick={prevSlide0}
                          aria-label="Previous Slide"
                          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-all duration-300 cursor-pointer border border-white/10 outline-none"
                        >
                          <ChevronLeft size={16} strokeWidth={2} />
                        </button>

                        <button 
                          onClick={nextSlide0}
                          aria-label="Next Slide"
                          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-all duration-300 cursor-pointer border border-white/10 outline-none"
                        >
                          <ChevronRight size={16} strokeWidth={2} />
                        </button>

                        {/* Left overlay slide action and transparent description */}
                        <div className="absolute top-6 left-6 z-20 w-[150px]">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedEnterpriseSlide((prev) => prev === activeSlide0 ? null : activeSlide0);
                            }}
                            className="w-full h-8 flex items-center justify-between gap-2 bg-neutral-900/78 hover:bg-neutral-900/88 text-white backdrop-blur-md px-3.5 rounded-full text-[11px] font-bold tracking-wider shadow-md border border-white/10 transition-all duration-300 cursor-pointer"
                          >
                            <span className="truncate">{enterpriseSlides[activeSlide0]?.title}</span>
                            {expandedEnterpriseSlide === activeSlide0 ? (
                              <ChevronUp size={13} strokeWidth={2.5} className="shrink-0 text-white/95" />
                            ) : (
                              <ChevronDown size={13} strokeWidth={2.5} className="shrink-0 text-white/95" />
                            )}
                          </button>
                          <AnimatePresence>
                            {expandedEnterpriseSlide === activeSlide0 && (
                              <motion.div
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.18 }}
                                className="mt-2 min-h-10 w-full rounded-xl bg-neutral-500/45 backdrop-blur-md px-3.5 py-2.5 text-[11px] leading-relaxed text-white/95 font-medium shadow-md border border-white/5"
                              >
                                {getEnterpriseSlideDisplayDescription(enterpriseSlides[activeSlide0])}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Numeric tracking dots */}
                        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-black/30 px-3 py-1.5 rounded-full backdrop-blur-sm">
                          {enterpriseSlides.map((_, index) => (
                            <button
                              key={index}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSlide0(index);
                              }}
                              className={`transition-all duration-300 rounded-full h-1 ${
                                activeSlide0 === index ? 'w-4 bg-[#E30013]' : 'w-1 bg-white/50 hover:bg-white'
                              }`}
                              aria-label={`Go to slide ${index + 1}`}
                            />
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    {/* Floating Close Button */}
                    <div className="absolute top-6 right-8 z-30">
                      <button 
                        onClick={() => setIsExpanded(false)}
                        className="px-4 py-1.5 text-[10px] font-bold border border-white/15 bg-black/55 text-white/90 hover:text-white hover:bg-[#E30013] rounded-full transition-all duration-300 uppercase tracking-widest cursor-pointer font-sans shadow-lg backdrop-blur-md outline-none"
                      >
                        ✕ 关闭
                      </button>
                    </div>


                  </div>

                  {/* ================= PAGE 2: 业务办理 ================= */}
                  <div className="w-full max-w-5xl h-1/5 flex flex-col justify-start gap-3 p-8 relative select-none overflow-hidden">
                    {/* Drawer Heading Segment */}
                    <div className="shrink-0 pr-6">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h1 className={`font-extralight tracking-tight text-2xl leading-none transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                            财富头等舱
                          </h1>
                          <p className={`text-[10px] uppercase tracking-[0.25em] font-bold mt-2 transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-500' : 'text-gray-400'}`}>
                            Wealth First Class
                          </p>
                        </div>
                        
                        {/* Close action button inside drawer - Liquid and Red themed */}
                        <button 
                          onClick={() => setIsExpanded(false)}
                          className={`px-3.5 py-1.5 text-[9px] font-bold border rounded-full transition-all duration-300 uppercase tracking-widest cursor-pointer font-sans ${
                            theme === 'dark'
                              ? 'text-neutral-400 hover:text-[#E30013] bg-neutral-900/40 hover:bg-neutral-900/80 border-neutral-700/60 hover:border-red-500/20 shadow-[0_2px_8px_rgba(0,0,0,0.2)]'
                              : 'text-slate-500 hover:text-[#E30013] bg-white/40 hover:bg-white/70 border border-white/75 hover:border-red-500/20 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_12px_rgba(227,0,19,0.06)]'
                          }`}
                        >
                          ✕ 关闭
                        </button>
                      </div>

                      <p className={`text-xs mt-3 font-normal leading-relaxed transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-400' : 'text-gray-500'}`}>
                        聚焦财富管理与贵宾服务体验，呈现专属咨询、资产配置与智能化服务场景。
                      </p>
                    </div>

                    {/* Slider Component embedding slideshow display */}
                    <div className="w-full max-w-[880px] h-[42vh] max-h-[420px] min-h-[300px] relative my-2 shrink pr-6 mx-auto">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`w-full h-full rounded-3xl border shadow-inner overflow-hidden relative group transition-all duration-500 ${
                          theme === 'dark'
                            ? 'bg-gradient-to-b from-neutral-900/40 to-neutral-950/40 border-neutral-800'
                            : 'bg-gradient-to-b from-gray-50/50 to-white/50 border-white/60'
                        }`}
                      >
                        {/* Image array containers */}
                        <div className="absolute inset-0 w-full h-full">
                          {digitalSlides.map((slide, index) => (
                            <motion.div
                               key={index}
                               initial={false}
                               animate={{
                                 opacity: activeSlide5 === index ? 1 : 0,
                                 x: activeSlide5 === index ? '0%' : (index < activeSlide5 ? '-105%' : '105%')
                               }}
                               transition={{ type: 'spring', damping: 26, stiffness: 170 }}
                               className="absolute inset-0 w-full h-full"
                               style={{ pointerEvents: activeSlide5 === index ? 'auto' : 'none' }}
                            >
                              <img 
                                src={slide.url}
                                alt={slide.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain rounded-[22px] transition-opacity duration-700"
                              />
                            </motion.div>
                          ))}
                        </div>

                        {/* Interactive Edit Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                          <button
                            onClick={() => {
                              const currentSlide = digitalSlides[activeSlide5];
                              setEditingSlideInfo({
                                pageIndex: 2,
                                slideIndex: activeSlide5,
                                title: currentSlide.title,
                                url: currentSlide.url
                              });
                              setSlideEditUrlInput(currentSlide.url);
                            }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-[#E30013]/90 hover:bg-[#E30013] text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                          >
                            <Camera size={13} />
                            编辑当前图片
                          </button>
                        </div>

                        {/* Navigation layout controls - Refined liquid frosted style */}
                        <button 
                          onClick={prevSlide5}
                          aria-label="Previous Slide"
                          className={`absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 cursor-pointer ${
                            theme === 'dark'
                              ? 'bg-neutral-800/55 hover:bg-neutral-800/85 text-white border border-neutral-700/60 shadow-[0_4px_16px_rgba(0,0,0,0.3)]'
                              : 'bg-white/45 hover:bg-white/80 text-[#1D1D1F] hover:text-[#E30013] border border-white/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)]'
                          }`}
                        >
                          <ChevronLeft size={13} strokeWidth={1.5} />
                        </button>

                        <button 
                          onClick={nextSlide5}
                          aria-label="Next Slide"
                          className={`absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 cursor-pointer ${
                            theme === 'dark'
                              ? 'bg-neutral-800/55 hover:bg-neutral-800/85 text-white border border-neutral-700/60 shadow-[0_4px_16px_rgba(0,0,0,0.3)]'
                              : 'bg-white/45 hover:bg-white/80 text-[#1D1D1F] hover:text-[#E30013] border border-white/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)]'
                          }`}
                        >
                          <ChevronRight size={13} strokeWidth={1.5} />
                        </button>

                        {/* Left overlay slide descriptions */}
                        <div className={`absolute top-3.5 left-3.5 z-20 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase shadow-sm border transition-colors duration-300 ${
                          theme === 'dark'
                            ? 'bg-neutral-900/80 text-white border-neutral-800/80'
                            : 'bg-white/60 text-slate-800 border-white/50'
                        }`}>
                          {digitalSlides[activeSlide5]?.title}
                        </div>

                        {/* Numeric tracking dots */}
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
                          {digitalSlides.map((_, index) => (
                            <button
                              key={index}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSlide5(index);
                              }}
                              className={`transition-all duration-300 rounded-full h-1 ${
                                activeSlide5 === index ? 'w-3.5 bg-[#E30013]' : 'w-1 bg-white/60 hover:bg-white/90'
                              }`}
                              aria-label={`Go to slide ${index + 1}`}
                            />
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    {/* Drag / Scroll prompt button bar */}
                    <div className="w-full flex justify-center gap-4 py-1.5 shrink-0 pr-6">
                      <button 
                        onClick={() => setDrawerPage(0)}
                        className={`flex items-center gap-1.5 px-3.5 py-1 text-[9px] font-bold border rounded-full transition-all duration-300 tracking-wider cursor-pointer font-sans select-none animate-bounce hover:scale-[1.03] ${
                          theme === 'dark'
                            ? 'text-neutral-400 hover:text-[#E30013] bg-neutral-900/30 border-neutral-800/60 hover:border-red-500/25 shadow-sm'
                            : 'text-slate-500 hover:text-[#E30013] bg-white/35 border border-white/60 hover:border-red-500/20 shadow-sm'
                        }`}
                      >
                        <ChevronUp size={11} strokeWidth={2.5} className="text-[#E30013]" />
                        <span>向上滑动或点击：科技金融</span>
                      </button>
                    </div>

                    {/* Laser scan divider bar and telemetry signals */}
                    <div className="w-full flex flex-col gap-1 pr-6 shrink-0">
                      {/* Decorative Scan line */}
                      <div className={`w-full h-[1px] relative overflow-hidden rounded-full ${theme === 'dark' ? 'bg-neutral-800' : 'bg-gray-150'}`}>
                        <motion.div 
                          className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#E30013]/60 to-transparent"
                          animate={{ x: ['-200%', '300%'] }}
                          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                        />
                      </div>
                    </div>

                    {/* Footer Brand Line replaced with clean spacing padding */}
                    <div className="pt-2 pr-6" />
                  </div>

                  {/* ================= PAGE 3: 远程服务舱 ================= */}
                  <div className="w-full max-w-5xl h-1/5 flex flex-col justify-start gap-3 p-8 relative select-none overflow-hidden">
                    {/* Drawer Heading Segment */}
                    <div className="shrink-0 pr-6">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h1 className={`font-extralight tracking-tight text-2xl leading-none transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                            远程服务舱
                          </h1>
                          <p className={`text-[10px] uppercase tracking-[0.25em] font-bold mt-2 transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-500' : 'text-gray-400'}`}>
                            Remote Service Cabin
                          </p>
                        </div>
                        
                        {/* Close action button inside drawer - Liquid and Red themed */}
                        <button 
                          onClick={() => setIsExpanded(false)}
                          className={`px-3.5 py-1.5 text-[9px] font-bold border rounded-full transition-all duration-300 uppercase tracking-widest cursor-pointer font-sans ${
                            theme === 'dark'
                              ? 'text-neutral-400 hover:text-[#E30013] bg-neutral-900/40 hover:bg-neutral-900/80 border-neutral-700/60 hover:border-red-500/20 shadow-[0_2px_8px_rgba(0,0,0,0.2)]'
                              : 'text-slate-500 hover:text-[#E30013] bg-white/40 hover:bg-white/70 border border-white/75 hover:border-red-500/20 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_12px_rgba(227,0,19,0.06)]'
                          }`}
                        >
                          ✕ 关闭
                        </button>
                      </div>

                      <p className={`text-xs mt-3 font-normal leading-relaxed transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-400' : 'text-gray-500'}`}>
                        集成远程柜员、视频连线与智能协同服务，提供跨空间、高效率的金融办理体验。
                      </p>
                    </div>

                    {/* Slider Component embedding slideshow display */}
                    <div className="w-full max-w-[880px] h-[42vh] max-h-[420px] min-h-[300px] relative my-2 shrink pr-6 mx-auto">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`w-full h-full rounded-3xl border shadow-inner overflow-hidden relative group transition-all duration-500 ${
                          theme === 'dark'
                            ? 'bg-gradient-to-b from-neutral-900/40 to-neutral-950/40 border-neutral-800'
                            : 'bg-gradient-to-b from-gray-50/50 to-white/50 border-white/60'
                        }`}
                      >
                        {/* Image array containers */}
                        <div className="absolute inset-0 w-full h-full">
                          {spaceSlides.map((slide, index) => (
                            <motion.div
                               key={index}
                               initial={false}
                               animate={{
                                 opacity: activeSlide4 === index ? 1 : 0,
                                 x: activeSlide4 === index ? '0%' : (index < activeSlide4 ? '-105%' : '105%')
                               }}
                               transition={{ type: 'spring', damping: 26, stiffness: 170 }}
                               className="absolute inset-0 w-full h-full"
                               style={{ pointerEvents: activeSlide4 === index ? 'auto' : 'none' }}
                            >
                              <img 
                                src={slide.url}
                                alt={slide.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain rounded-[22px] transition-opacity duration-700"
                              />
                            </motion.div>
                          ))}
                        </div>

                        {/* Interactive Edit Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                          <button
                            onClick={() => {
                              const currentSlide = spaceSlides[activeSlide4];
                              if (currentSlide) {
                                setEditingSlideInfo({
                                  pageIndex: 3,
                                  slideIndex: activeSlide4,
                                  title: currentSlide.title,
                                  url: currentSlide.url
                                });
                                setSlideEditUrlInput(currentSlide.url);
                              }
                            }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-[#E30013]/90 hover:bg-[#E30013] text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                          >
                            <Camera size={13} />
                            编辑当前图片
                          </button>
                        </div>

                        {/* Navigation layout controls - Refined liquid frosted style */}
                        {spaceSlides.length > 1 && (
                          <>
                            <button 
                              onClick={prevSlide4}
                              aria-label="Previous Slide"
                              className={`absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 cursor-pointer ${
                                theme === 'dark'
                                  ? 'bg-neutral-800/55 hover:bg-neutral-800/85 text-white border border-neutral-700/60 shadow-[0_4px_16px_rgba(0,0,0,0.3)]'
                                  : 'bg-white/45 hover:bg-white/80 text-[#1D1D1F] hover:text-[#E30013] border border-white/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)]'
                              }`}
                            >
                              <ChevronLeft size={13} strokeWidth={1.5} />
                            </button>

                            <button 
                              onClick={nextSlide4}
                              aria-label="Next Slide"
                              className={`absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 cursor-pointer ${
                                theme === 'dark'
                                  ? 'bg-neutral-800/55 hover:bg-neutral-800/85 text-white border border-neutral-700/60 shadow-[0_4px_16px_rgba(0,0,0,0.3)]'
                                  : 'bg-white/45 hover:bg-white/80 text-[#1D1D1F] hover:text-[#E30013] border border-white/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)]'
                              }`}
                            >
                              <ChevronRight size={13} strokeWidth={1.5} />
                            </button>
                          </>
                        )}

                        {/* Left overlay slide descriptions */}
                        <div className={`absolute top-3.5 left-3.5 z-20 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase shadow-sm border transition-colors duration-300 ${
                          theme === 'dark'
                            ? 'bg-neutral-900/80 text-white border-neutral-800/80'
                            : 'bg-white/60 text-slate-800 border-white/50'
                        }`}>
                          {spaceSlides[activeSlide4]?.title}
                        </div>

                        {/* Numeric tracking dots */}
                        {spaceSlides.length > 1 && (
                          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
                            {spaceSlides.map((_, index) => (
                              <button
                                key={index}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveSlide4(index);
                                }}
                                className={`transition-all duration-300 rounded-full h-1 ${
                                  activeSlide4 === index ? 'w-3.5 bg-[#E30013]' : 'w-1 bg-white/60 hover:bg-white/90'
                                }`}
                                aria-label={`Go to slide ${index + 1}`}
                              />
                            ))}
                          </div>
                        )}
                      </motion.div>
                    </div>

                    {/* Drag / Scroll prompt button bar */}
                    <div className="w-full flex justify-center gap-4 py-1.5 shrink-0 pr-6">
                      <button 
                        onClick={() => setDrawerPage(1)}
                        className={`flex items-center gap-1.5 px-3.5 py-1 text-[9px] font-bold border rounded-full transition-all duration-300 tracking-wider cursor-pointer font-sans select-none animate-bounce hover:scale-[1.03] ${
                          theme === 'dark'
                            ? 'text-neutral-400 hover:text-[#E30013] bg-neutral-900/30 border-neutral-800/60 hover:border-red-500/25 shadow-sm'
                            : 'text-slate-500 hover:text-[#E30013] bg-white/35 border border-white/60 hover:border-red-500/20 shadow-sm'
                        }`}
                      >
                        <ChevronUp size={11} strokeWidth={2.5} className="text-[#E30013]" />
                        <span>向上滑动或点击：财富头等舱</span>
                      </button>
                    </div>

                    {/* Laser scan divider bar and telemetry signals */}
                    <div className="w-full flex flex-col gap-1 pr-6 shrink-0">
                      {/* Decorative Scan line */}
                      <div className={`w-full h-[1px] relative overflow-hidden rounded-full ${theme === 'dark' ? 'bg-neutral-800' : 'bg-gray-150'}`}>
                        <motion.div 
                          className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#E30013]/60 to-transparent"
                          animate={{ x: ['-200%', '300%'] }}
                          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                        />
                      </div>
                    </div>

                    {/* Footer Brand Line replaced with clean spacing padding */}
                    <div className="pt-2 pr-6" />
                  </div>

                  {/* ================= PAGE 4: 科技未来舱 ================= */}
                  <div className="w-full max-w-5xl h-1/5 flex flex-col justify-start gap-3 p-8 relative select-none overflow-hidden">
                    {/* Drawer Heading Segment */}
                    <div className="shrink-0 pr-6">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h1 className={`font-extralight tracking-tight text-2xl leading-none transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                            科技未来舱
                          </h1>
                          <p className={`text-[10px] uppercase tracking-[0.25em] font-bold mt-2 transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-500' : 'text-gray-400'}`}>
                            Future Technology Cabin
                          </p>
                        </div>
                        
                        {/* Close action button inside drawer - Liquid and Red themed */}
                        <button 
                          onClick={() => setIsExpanded(false)}
                          className={`px-3.5 py-1.5 text-[9px] font-bold border rounded-full transition-all duration-300 uppercase tracking-widest cursor-pointer font-sans ${
                            theme === 'dark'
                              ? 'text-neutral-400 hover:text-[#E30013] bg-neutral-900/40 hover:bg-neutral-900/80 border-neutral-700/60 hover:border-red-500/20 shadow-[0_2px_8px_rgba(0,0,0,0.2)]'
                              : 'text-slate-500 hover:text-[#E30013] bg-white/40 hover:bg-white/70 border border-white/75 hover:border-red-500/20 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_12px_rgba(227,0,19,0.06)]'
                          }`}
                        >
                          ✕ 关闭
                        </button>
                      </div>

                      <p className={`text-xs mt-3 font-normal leading-relaxed transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-400' : 'text-gray-500'}`}>
                        展示科技金融创新场景、智能服务终端与未来化交互体验，呈现面向未来的金融服务空间。
                      </p>
                    </div>

                    {/* Slider Component embedding slideshow display */}
                    <div className="w-full max-w-[880px] h-[42vh] max-h-[420px] min-h-[300px] relative my-2 shrink pr-6 mx-auto">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`w-full h-full rounded-3xl border shadow-inner overflow-hidden relative group transition-all duration-500 ${
                          theme === 'dark'
                            ? 'bg-gradient-to-b from-neutral-900/40 to-neutral-950/40 border-neutral-800'
                            : 'bg-gradient-to-b from-gray-50/50 to-white/50 border-white/60'
                        }`}
                      >
                        {/* Image array containers */}
                        <div className="absolute inset-0 w-full h-full">
                          {loanSlides.map((slide, index) => (
                            <motion.div
                               key={index}
                               initial={false}
                               animate={{
                                 opacity: activeSlide1 === index ? 1 : 0,
                                 x: activeSlide1 === index ? '0%' : (index < activeSlide1 ? '-105%' : '105%')
                               }}
                               transition={{ type: 'spring', damping: 26, stiffness: 170 }}
                               className="absolute inset-0 w-full h-full"
                               style={{ pointerEvents: activeSlide1 === index ? 'auto' : 'none' }}
                            >
                              <img 
                                src={slide.url}
                                alt={slide.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain rounded-[22px] transition-opacity duration-700"
                              />
                            </motion.div>
                          ))}
                        </div>

                        {/* Interactive Edit Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                          <button
                            onClick={() => {
                              const currentSlide = loanSlides[activeSlide1];
                              if (currentSlide) {
                                setEditingSlideInfo({
                                  pageIndex: 4,
                                  slideIndex: activeSlide1,
                                  title: currentSlide.title,
                                  url: currentSlide.url
                                });
                                setSlideEditUrlInput(currentSlide.url);
                              }
                            }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-[#E30013]/90 hover:bg-[#E30013] text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                          >
                            <Camera size={13} />
                            编辑当前图片
                          </button>
                        </div>

                        {/* Navigation layout controls - Refined liquid frosted style */}
                        <button 
                          onClick={prevSlide1}
                          aria-label="Previous Slide"
                          className={`absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 cursor-pointer ${
                            theme === 'dark'
                              ? 'bg-neutral-800/55 hover:bg-neutral-800/85 text-white border border-neutral-700/60 shadow-[0_4px_16px_rgba(0,0,0,0.3)]'
                              : 'bg-white/45 hover:bg-white/80 text-[#1D1D1F] hover:text-[#E30013] border border-white/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)]'
                          }`}
                        >
                          <ChevronLeft size={13} strokeWidth={1.5} />
                        </button>

                        <button 
                          onClick={nextSlide1}
                          aria-label="Next Slide"
                          className={`absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 cursor-pointer ${
                            theme === 'dark'
                              ? 'bg-neutral-800/55 hover:bg-neutral-800/85 text-white border border-neutral-700/60 shadow-[0_4px_16px_rgba(0,0,0,0.3)]'
                              : 'bg-white/45 hover:bg-white/80 text-[#1D1D1F] hover:text-[#E30013] border border-white/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)]'
                          }`}
                        >
                          <ChevronRight size={13} strokeWidth={1.5} />
                        </button>

                        {/* Left overlay slide descriptions */}
                        <div className={`absolute top-3.5 left-3.5 z-20 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase shadow-sm border transition-colors duration-300 ${
                          theme === 'dark'
                            ? 'bg-neutral-900/80 text-white border-neutral-800/80'
                            : 'bg-white/60 text-slate-800 border-white/50'
                        }`}>
                          {loanSlides[activeSlide1]?.title}
                        </div>

                        {/* Numeric tracking dots */}
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
                          {loanSlides.map((_, index) => (
                            <button
                              key={index}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSlide1(index);
                              }}
                              className={`transition-all duration-300 rounded-full h-1 ${
                                activeSlide1 === index ? 'w-3.5 bg-[#E30013]' : 'w-1 bg-white/60 hover:bg-white/90'
                              }`}
                              aria-label={`Go to slide ${index + 1}`}
                            />
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    {/* Drag / Scroll prompt button bar */}
                    <div className="w-full flex justify-center gap-4 py-1.5 shrink-0 pr-6">
                      <button 
                        onClick={() => setDrawerPage(2)}
                        className={`flex items-center gap-1.5 px-3.5 py-1 text-[9px] font-bold border rounded-full transition-all duration-300 tracking-wider cursor-pointer font-sans select-none animate-bounce hover:scale-[1.03] ${
                          theme === 'dark'
                            ? 'text-neutral-400 hover:text-[#E30013] bg-neutral-900/30 border-neutral-800/60 hover:border-red-500/25 shadow-sm'
                            : 'text-slate-500 hover:text-[#E30013] bg-white/35 border border-white/60 hover:border-red-500/20 shadow-sm'
                        }`}
                      >
                        <ChevronUp size={11} strokeWidth={2.5} className="text-[#E30013]" />
                        <span>向上滑动或点击：远程服务舱</span>
                      </button>
                    </div>

                    {/* Laser scan divider bar and telemetry signals */}
                    <div className="w-full flex flex-col gap-1 pr-6 shrink-0">
                      {/* Decorative Scan line */}
                      <div className={`w-full h-[1px] relative overflow-hidden rounded-full ${theme === 'dark' ? 'bg-neutral-800' : 'bg-gray-150'}`}>
                        <motion.div 
                          className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#E30013]/60 to-transparent"
                          animate={{ x: ['-200%', '300%'] }}
                          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                        />
                      </div>
                    </div>

                    {/* Footer Brand Line replaced with clean spacing padding */}
                    <div className="pt-2 pr-6" />
                  </div>

                  {/* ================= PAGE 5: 养老金融 ================= */}
                  <div className="hidden">
                    {/* Drawer Heading Segment */}
                    <div className="shrink-0 pr-6">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h1 className={`font-extralight tracking-tight text-2xl leading-none transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                            养老金融
                          </h1>
                          <p className={`text-[10px] uppercase tracking-[0.25em] font-bold mt-2 transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-500' : 'text-gray-400'}`}>
                            Elderly Finance Space
                          </p>
                        </div>
                        
                        {/* Close action button inside drawer - Liquid and Red themed */}
                        <button 
                          onClick={() => setIsExpanded(false)}
                          className={`px-3.5 py-1.5 text-[9px] font-bold border rounded-full transition-all duration-300 uppercase tracking-widest cursor-pointer font-sans ${
                            theme === 'dark'
                              ? 'text-neutral-400 hover:text-[#E30013] bg-neutral-900/40 hover:bg-neutral-900/80 border-neutral-700/60 hover:border-red-500/20 shadow-[0_2px_8px_rgba(0,0,0,0.2)]'
                              : 'text-slate-500 hover:text-[#E30013] bg-white/40 hover:bg-white/70 border border-white/75 hover:border-red-500/20 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_12px_rgba(227,0,19,0.06)]'
                          }`}
                        >
                          ✕ 关闭
                        </button>
                      </div>

                      <p className={`text-xs mt-3 font-normal leading-relaxed transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-400' : 'text-gray-500'}`}>
                        打造适老化的智慧金融体验空间，提供便捷、温馨的专属金融服务。
                      </p>
                    </div>

                    {/* Slider Component embedding slideshow display */}
                    <div className="w-full aspect-video relative my-4 shrink-0 pr-6">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`w-full h-full rounded-3xl border shadow-inner overflow-hidden relative group transition-all duration-500 ${
                          theme === 'dark'
                            ? 'bg-gradient-to-b from-neutral-900/40 to-neutral-950/40 border-neutral-800'
                            : 'bg-gradient-to-b from-gray-50/50 to-white/50 border-white/60'
                        }`}
                      >
                        {/* Image array containers */}
                        <div className="absolute inset-0 w-full h-full">
                          {elderlySlides.map((slide, index) => (
                            <motion.div
                               key={index}
                               initial={false}
                               animate={{
                                 opacity: activeSlide2 === index ? 1 : 0,
                                 x: activeSlide2 === index ? '0%' : (index < activeSlide2 ? '-105%' : '105%')
                               }}
                               transition={{ type: 'spring', damping: 26, stiffness: 170 }}
                               className="absolute inset-0 w-full h-full"
                               style={{ pointerEvents: activeSlide2 === index ? 'auto' : 'none' }}
                            >
                              <img 
                                src={slide.url}
                                alt={slide.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                            </motion.div>
                          ))}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none z-10" />
                        </div>

                        {/* Interactive Edit Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                          <button
                            onClick={() => {
                              const currentSlide = elderlySlides[activeSlide2];
                              if (currentSlide) {
                                setEditingSlideInfo({
                                  pageIndex: 5,
                                  slideIndex: activeSlide2,
                                  title: currentSlide.title,
                                  url: currentSlide.url
                                });
                                setSlideEditUrlInput(currentSlide.url);
                              }
                            }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-[#E30013]/90 hover:bg-[#E30013] text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                          >
                            <Camera size={13} />
                            编辑当前图片
                          </button>
                        </div>

                        {/* Navigation layout controls - Refined liquid frosted style */}
                        <button 
                          onClick={prevSlide2}
                          aria-label="Previous Slide"
                          className={`absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 cursor-pointer ${
                            theme === 'dark'
                              ? 'bg-neutral-800/55 hover:bg-neutral-800/85 text-white border border-neutral-700/60 shadow-[0_4px_16px_rgba(0,0,0,0.3)]'
                              : 'bg-white/45 hover:bg-white/80 text-[#1D1D1F] hover:text-[#E30013] border border-white/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)]'
                          }`}
                        >
                          <ChevronLeft size={13} strokeWidth={1.5} />
                        </button>

                        <button 
                          onClick={nextSlide2}
                          aria-label="Next Slide"
                          className={`absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 cursor-pointer ${
                            theme === 'dark'
                              ? 'bg-neutral-800/55 hover:bg-neutral-800/85 text-white border border-neutral-700/60 shadow-[0_4px_16px_rgba(0,0,0,0.3)]'
                              : 'bg-white/45 hover:bg-white/80 text-[#1D1D1F] hover:text-[#E30013] border border-white/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)]'
                          }`}
                        >
                          <ChevronRight size={13} strokeWidth={1.5} />
                        </button>

                        {/* Left overlay slide descriptions */}
                        <div className={`absolute top-3.5 left-3.5 z-20 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase shadow-sm border transition-colors duration-300 ${
                          theme === 'dark'
                            ? 'bg-neutral-900/80 text-white border-neutral-800/80'
                            : 'bg-white/60 text-slate-800 border-white/50'
                        }`}>
                          {elderlySlides[activeSlide2]?.title}
                        </div>

                        {/* Numeric tracking dots */}
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
                          {elderlySlides.map((_, index) => (
                            <button
                              key={index}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSlide2(index);
                              }}
                              className={`transition-all duration-300 rounded-full h-1 ${
                                activeSlide2 === index ? 'w-3.5 bg-[#E30013]' : 'w-1 bg-white/60 hover:bg-white/90'
                              }`}
                              aria-label={`Go to slide ${index + 1}`}
                            />
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    {/* Drag / Scroll prompt button bar */}
                    <div className="w-full flex justify-center gap-4 py-1.5 shrink-0 pr-6">
                      <button 
                        onClick={() => setDrawerPage(3)}
                        className={`flex items-center gap-1.5 px-3.5 py-1 text-[9px] font-bold border rounded-full transition-all duration-300 tracking-wider cursor-pointer font-sans select-none animate-bounce hover:scale-[1.03] ${
                          theme === 'dark'
                            ? 'text-neutral-400 hover:text-[#E30013] bg-neutral-900/30 border-neutral-800/60 hover:border-red-500/25 shadow-sm'
                            : 'text-slate-500 hover:text-[#E30013] bg-white/35 border border-white/60 hover:border-red-500/20 shadow-sm'
                        }`}
                      >
                        <ChevronUp size={11} strokeWidth={2.5} className="text-[#E30013]" />
                        <span>向上滑动或点击：科技未来舱</span>
                      </button>
                    </div>

                    {/* Laser scan divider bar and telemetry signals */}
                    <div className="w-full flex flex-col gap-1 pr-6 shrink-0">
                      {/* Decorative Scan line */}
                      <div className={`w-full h-[1px] relative overflow-hidden rounded-full ${theme === 'dark' ? 'bg-neutral-800' : 'bg-gray-150'}`}>
                        <motion.div 
                          className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#E30013]/60 to-transparent"
                          animate={{ x: ['-200%', '300%'] }}
                          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                        />
                      </div>
                    </div>

                    {/* Footer Brand Line replaced with clean spacing padding */}
                    <div className="pt-2 pr-6" />
                  </div>

                  {/* ================= PAGE 6: 贵宾服务区 ================= */}
                  <div className="hidden">
                    {/* Drawer Heading Segment */}
                    <div className="shrink-0 pr-6">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h1 className={`font-extralight tracking-tight text-2xl leading-none transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                            贵宾服务区
                          </h1>
                          <p className={`text-[10px] uppercase tracking-[0.25em] font-bold mt-2 transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-500' : 'text-gray-400'}`}>
                            VIP Service Area
                          </p>
                        </div>
                        
                        {/* Close action button inside drawer - Liquid and Red themed */}
                        <button 
                          onClick={() => setIsExpanded(false)}
                          className={`px-3.5 py-1.5 text-[9px] font-bold border rounded-full transition-all duration-300 uppercase tracking-widest cursor-pointer font-sans ${
                            theme === 'dark'
                              ? 'text-neutral-400 hover:text-[#E30013] bg-neutral-900/40 hover:bg-neutral-900/80 border-neutral-700/60 hover:border-red-500/20 shadow-[0_2px_8px_rgba(0,0,0,0.2)]'
                              : 'text-slate-500 hover:text-[#E30013] bg-white/40 hover:bg-white/70 border border-white/75 hover:border-red-500/20 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_12px_rgba(227,0,19,0.06)]'
                          }`}
                        >
                          ✕ 关闭
                        </button>
                      </div>

                      <p className={`text-xs mt-3 font-normal leading-relaxed transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-400' : 'text-gray-500'}`}>
                        尊享私密专属的高端金融服务体验，提供专业财富管理与全方位贵宾礼遇。
                      </p>
                    </div>

                    {/* Slider Component embedding slideshow display */}
                    <div className="w-full aspect-video relative my-4 shrink-0 pr-6">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`w-full h-full rounded-3xl border shadow-inner overflow-hidden relative group transition-all duration-500 ${
                          theme === 'dark'
                            ? 'bg-gradient-to-b from-neutral-900/40 to-neutral-950/40 border-neutral-800'
                            : 'bg-gradient-to-b from-gray-50/50 to-white/50 border-white/60'
                        }`}
                      >
                        {/* Image array containers */}
                        <div className="absolute inset-0 w-full h-full">
                          {vipSlides.map((slide, index) => (
                            <motion.div
                               key={index}
                               initial={false}
                               animate={{
                                 opacity: activeSlide3 === index ? 1 : 0,
                                 x: activeSlide3 === index ? '0%' : (index < activeSlide3 ? '-105%' : '105%')
                               }}
                               transition={{ type: 'spring', damping: 26, stiffness: 170 }}
                               className="absolute inset-0 w-full h-full"
                               style={{ pointerEvents: activeSlide3 === index ? 'auto' : 'none' }}
                            >
                              <img 
                                src={slide.url}
                                alt={slide.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                            </motion.div>
                          ))}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none z-10" />
                        </div>

                        {/* Interactive Edit Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                          <button
                            onClick={() => {
                              const currentSlide = vipSlides[activeSlide3];
                              if (currentSlide) {
                                setEditingSlideInfo({
                                  pageIndex: 6,
                                  slideIndex: activeSlide3,
                                  title: currentSlide.title,
                                  url: currentSlide.url
                                });
                                setSlideEditUrlInput(currentSlide.url);
                              }
                            }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-[#E30013]/90 hover:bg-[#E30013] text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                          >
                            <Camera size={13} />
                            编辑当前图片
                          </button>
                        </div>

                        {/* Navigation layout controls - Refined liquid frosted style */}
                        <button 
                          onClick={prevSlide3}
                          aria-label="Previous Slide"
                          className={`absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 cursor-pointer ${
                            theme === 'dark'
                              ? 'bg-neutral-800/55 hover:bg-neutral-800/85 text-white border border-neutral-700/60 shadow-[0_4px_16px_rgba(0,0,0,0.3)]'
                              : 'bg-white/45 hover:bg-white/80 text-[#1D1D1F] hover:text-[#E30013] border border-white/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)]'
                          }`}
                        >
                          <ChevronLeft size={13} strokeWidth={1.5} />
                        </button>

                        <button 
                          onClick={nextSlide3}
                          aria-label="Next Slide"
                          className={`absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 cursor-pointer ${
                            theme === 'dark'
                              ? 'bg-neutral-800/55 hover:bg-neutral-800/85 text-white border border-neutral-700/60 shadow-[0_4px_16px_rgba(0,0,0,0.3)]'
                              : 'bg-white/45 hover:bg-white/80 text-[#1D1D1F] hover:text-[#E30013] border border-white/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)]'
                          }`}
                        >
                          <ChevronRight size={13} strokeWidth={1.5} />
                        </button>

                        {/* Left overlay slide descriptions */}
                        <div className={`absolute top-3.5 left-3.5 z-20 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase shadow-sm border transition-colors duration-300 ${
                          theme === 'dark'
                            ? 'bg-neutral-900/80 text-white border-neutral-800/80'
                            : 'bg-white/60 text-slate-800 border-white/50'
                        }`}>
                          {vipSlides[activeSlide3]?.title}
                        </div>

                        {/* Numeric tracking dots */}
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
                          {vipSlides.map((_, index) => (
                            <button
                              key={index}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSlide3(index);
                              }}
                              className={`transition-all duration-300 rounded-full h-1 ${
                                activeSlide3 === index ? 'w-3.5 bg-[#E30013]' : 'w-1 bg-white/60 hover:bg-white/90'
                              }`}
                              aria-label={`Go to slide ${index + 1}`}
                            />
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    {/* Drag / Scroll prompt button bar */}
                    <div className="w-full flex justify-center py-1.5 shrink-0 pr-6">
                      <button 
                        onClick={() => setDrawerPage(4)}
                        className={`flex items-center gap-1.5 px-3.5 py-1 text-[9px] font-bold border rounded-full transition-all duration-300 tracking-wider cursor-pointer font-sans select-none animate-bounce hover:scale-[1.03] ${
                          theme === 'dark'
                            ? 'text-neutral-400 hover:text-[#E30013] bg-neutral-900/30 border-neutral-800/60 hover:border-red-500/25 shadow-sm'
                            : 'text-slate-500 hover:text-[#E30013] bg-white/35 border border-white/60 hover:border-red-500/20 shadow-sm'
                        }`}
                      >
                        <ChevronUp size={11} strokeWidth={2.5} className="text-[#E30013]" />
                        <span>向上滑动或点击：养老金融</span>
                      </button>
                    </div>

                    {/* Laser scan divider bar and telemetry signals */}
                    <div className="w-full flex flex-col gap-1 pr-6 shrink-0">
                      {/* Decorative Scan line */}
                      <div className={`w-full h-[1px] relative overflow-hidden rounded-full ${theme === 'dark' ? 'bg-neutral-800' : 'bg-gray-150'}`}>
                        <motion.div 
                          className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#E30013]/60 to-transparent"
                          animate={{ x: ['-200%', '300%'] }}
                          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                        />
                      </div>
                    </div>

                    {/* Footer Brand Line replaced with clean spacing padding */}
                    <div className="pt-2 pr-6" />
                  </div>
                </motion.div>
              </motion.div>

              {/* Conditional Slide Editing Modal Overlay */}
              <AnimatePresence>
                {editingSlideInfo && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-start justify-center p-3 overflow-hidden"
                    onClick={() => setEditingSlideInfo(null)}
                  >
                    <motion.div
                      initial={{ scale: 0.95, y: 15 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.95, y: 15 }}
                      transition={{ type: "spring", damping: 25, stiffness: 220 }}
                      className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl w-full max-w-md h-[92vh] max-h-[720px] shadow-2xl relative overflow-hidden text-left flex flex-col"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Close modal button */}
                      <button
                        onClick={() => setEditingSlideInfo(null)}
                        className="absolute top-4 right-4 z-20 p-1.5 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors cursor-pointer"
                      >
                        <X size={15} />
                      </button>

                      <div className="shrink-0 p-4 pb-2">
                        <h2 className="text-sm font-semibold tracking-tight text-neutral-800 dark:text-neutral-200 flex items-center gap-2 mb-1 pr-8">
                          <Camera size={14} className="text-[#E30013]" />
                          编辑当前幻灯片图片
                        </h2>
                        <p className="text-[10px] text-neutral-400 dark:text-neutral-500">
                          修改幻灯片：<span className="font-semibold text-neutral-600 dark:text-neutral-300">{editingSlideInfo.title}</span>
                        </p>
                      </div>

                      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-24">
                        {/* Preview Image */}
                        <div className="relative h-32 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800/80 bg-neutral-100 dark:bg-neutral-950 mb-3 shadow-sm group">
                          <img
                            src={slideEditUrlInput}
                            alt="Preview"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-[10px] text-white font-medium bg-black/50 px-2 py-1 rounded-md">实时预览</span>
                          </div>
                        </div>

                        <div className="space-y-4">
                          {editingSlideInfo.pageIndex === 1 && (
                            <div className="space-y-3">
                              <div className="space-y-1.5">
                                <label className="text-[9px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest block">
                                  按钮标题
                                </label>
                                <input
                                  type="text"
                                  value={slideEditTitleInput}
                                  onChange={(e) => setSlideEditTitleInput(e.target.value)}
                                  placeholder="输入按钮标题"
                                  className="w-full text-xs px-3 py-2 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:border-[#E30013]/60 dark:focus:border-[#E30013]/60 text-neutral-800 dark:text-neutral-100"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[9px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest block">
                                  展开说明文字
                                </label>
                                <textarea
                                  value={slideEditDescInput}
                                  onChange={(e) => setSlideEditDescInput(e.target.value)}
                                  placeholder="输入点击按钮后展开的小字说明"
                                  rows={3}
                                  className="w-full text-xs px-3 py-2 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:border-[#E30013]/60 dark:focus:border-[#E30013]/60 text-neutral-800 dark:text-neutral-100 resize-none leading-relaxed"
                                />
                              </div>
                            </div>
                          )}

                          {/* Local Upload Section */}
                          <div className="space-y-1.5">
                            <label className="text-[9px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest block">
                              本地上传
                            </label>
                            <button
                              onClick={() => slideFileInputRef.current?.click()}
                              className="w-full flex flex-col items-center justify-center py-3 px-3 border border-dashed border-neutral-300 dark:border-neutral-700 hover:border-[#E30013]/60 dark:hover:border-[#E30013]/60 rounded-xl transition-colors bg-neutral-50/50 dark:bg-neutral-900/30 cursor-pointer text-neutral-600 dark:text-neutral-400 group"
                            >
                              <Camera className="w-5 h-5 text-neutral-400 group-hover:text-[#E30013] mb-1.5 transition-colors" />
                              <span className="text-[11px] font-semibold text-neutral-700 dark:text-neutral-300">选择本地图片文件</span>
                              <span className="text-[8px] text-neutral-400 mt-1">支持常见图片格式，自动转换为内联数据</span>
                            </button>
                            <input
                              type="file"
                              ref={slideFileInputRef}
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  const reader = new FileReader();
                                  reader.onload = (event) => {
                                    if (event.target?.result) {
                                      setSlideEditUrlInput(event.target.result as string);
                                    }
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                              className="hidden"
                              accept="image/*"
                            />
                          </div>

                          {/* Network Link Section */}
                          <div className="space-y-1.5">
                            <label className="text-[9px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest block">
                              或者：使用网络图片 URL
                            </label>
                            <input
                              type="text"
                              value={slideEditUrlInput}
                              onChange={(e) => setSlideEditUrlInput(e.target.value)}
                              placeholder="https://example.com/image.png"
                              className="w-full text-xs px-3 py-2 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:border-[#E30013]/60 dark:focus:border-[#E30013]/60 text-neutral-800 dark:text-neutral-100"
                            />
                          </div>
                        </div>

                        {/* Submitting Message Success Toast inside Modal */}
                        {slideSubmitMessage && (
                          <div className="mt-4 p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] text-center rounded-xl font-medium animate-pulse">
                            {slideSubmitMessage}
                          </div>
                        )}
                      </div>

                      {/* Footer Buttons */}
                      <div className="absolute inset-x-0 bottom-0 z-30 flex gap-2.5 p-4 border-t border-neutral-100 dark:border-neutral-800 bg-white/98 dark:bg-neutral-900/98 backdrop-blur-md shadow-[0_-8px_24px_rgba(0,0,0,0.12)]">
                        <button
                          onClick={() => setEditingSlideInfo(null)}
                          className="flex-1 px-4 py-2 text-xs font-semibold text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 rounded-xl border border-neutral-200 dark:border-neutral-800 transition-all cursor-pointer text-center"
                        >
                          取消
                        </button>
                        <button
                          onClick={async () => {
                            const { pageIndex, slideIndex } = editingSlideInfo;
                            const persistedUrl = await persistImageSourceInCode(
                              getHallSlideImageKey(pageIndex, slideIndex),
                              slideEditUrlInput,
                            );
                            if (pageIndex === 1) {
                              const next = [...enterpriseSlides];
                              const persistedTitle = slideEditTitleInput.trim() || next[slideIndex].title;
                              const persistedDesc = slideEditDescInput.trim();
                              await persistSlideTextInCode(
                                getHallSlideImageKey(pageIndex, slideIndex),
                                persistedTitle,
                                persistedDesc,
                              );
                              next[slideIndex] = {
                                ...next[slideIndex],
                                title: persistedTitle,
                                desc: persistedDesc,
                                url: persistedUrl
                              };
                              setEnterpriseSlides(next);
                              safeLocalStorage.setItem("hall_enterprise_slides", JSON.stringify(next));
                            } else if (pageIndex === 2) {
                              const next = [...digitalSlides];
                              next[slideIndex] = { ...next[slideIndex], url: persistedUrl };
                              setDigitalSlides(next);
                              safeLocalStorage.setItem("hall_digital_slides", JSON.stringify(next));
                            } else if (pageIndex === 3) {
                              const next = [...spaceSlides];
                              next[slideIndex] = { ...next[slideIndex], url: persistedUrl };
                              setSpaceSlides(next);
                              safeLocalStorage.setItem("hall_space_slides", JSON.stringify(next));
                            } else if (pageIndex === 4) {
                              const next = [...loanSlides];
                              next[slideIndex] = { ...next[slideIndex], url: persistedUrl };
                              setLoanSlides(next);
                              safeLocalStorage.setItem("hall_loan_slides", JSON.stringify(next));
                            } else if (pageIndex === 5) {
                              const next = [...elderlySlides];
                              next[slideIndex] = { ...next[slideIndex], url: persistedUrl };
                              setElderlySlides(next);
                              safeLocalStorage.setItem("hall_elderly_slides", JSON.stringify(next));
                            } else if (pageIndex === 6) {
                              const next = [...vipSlides];
                              next[slideIndex] = { ...next[slideIndex], url: persistedUrl };
                              setVipSlides(next);
                              safeLocalStorage.setItem("hall_vip_slides", JSON.stringify(next));
                            }
                            setSlideSubmitMessage("编辑成功，图片已成功提交并永久固定保存！");
                            setTimeout(() => {
                              setSlideSubmitMessage(null);
                              setEditingSlideInfo(null);
                            }, 1200);
                          }}
                          className="flex-1 px-4 py-2 text-xs font-semibold text-white bg-[#E30013]/90 hover:bg-[#E30013] rounded-xl shadow-md transition-all cursor-pointer text-center"
                        >
                          提交保存
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </AnimatePresence>

        {/* Selected Sub-page overlay with beautiful visual guidelines with widescreen design */}
        <AnimatePresence>
          {selectedSubPage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className={`absolute inset-0 z-50 flex flex-col overflow-y-auto transition-all duration-500 ${
                selectedSubPage === 'loans' ? 'p-0' : 'p-8'
              } ${
                theme === 'dark'
                  ? 'bg-gradient-to-br from-[#08080a] via-[#0f0f12] to-[#050506] text-zinc-100'
                  : 'bg-gradient-to-br from-[#FAFBFD] via-[#F4F6FA] to-[#FFFFFF] text-slate-800'
              }`}
            >
              {(selectedSubPage === 'welcome' || selectedSubPage === 'ip_features') ? (
                <div className="flex-1 w-full flex flex-col">
                  {/* Header/Title Area */}
                  <div className="flex items-center justify-between mb-8 z-10 shrink-0">
                    <div className="flex flex-col text-left">
                      <h2 className={`text-2xl font-normal tracking-tight leading-none mb-1.5 transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                        {selectedSubPage === 'welcome' ? 'AI智慧迎宾' : '品牌IP空间'}
                      </h2>
                      <p className={`text-[10px] tracking-[0.15em] uppercase font-bold leading-none font-mono transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-500' : 'text-[#86868B]'}`}>
                        {selectedSubPage === 'welcome' ? 'AI GREETING CENTER' : 'BRAND IP SPACE'}
                      </p>
                    </div>
                    <button 
                      onClick={() => setSelectedSubPage(null)}
                      className="flex items-center gap-1.5 bg-red-500/5 hover:bg-red-500/10 px-3 py-1 rounded-full border border-red-500/15 select-none transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
                    >
                      <span className="w-1.5 h-1.5 bg-[#E30013] rounded-full animate-pulse" />
                      <span className="text-[9px] font-bold text-[#E30013] uppercase tracking-widest font-mono">返回</span>
                    </button>
                  </div>

                  {/* 16:9 Carousel Area */}
                  <div className="w-full flex-1 flex flex-col items-center justify-center min-h-0 mb-6">
                    <div className="relative w-full max-w-[800px] h-[340px] flex items-center justify-center overflow-hidden">
                      {[-1, 0, 1].map((offset) => {
                        const slidesArray = selectedSubPage === 'ip_features'
                          ? IP_SLIDES
                          : WELCOME_SLIDES;
                        const totalSlides = slidesArray.length;
                        const slideIndex = (activeWelcomeSlide + offset + totalSlides) % totalSlides;
                        
                        let xOffset = offset * 70; // 70% width offset
                        let scale = offset === 0 ? 1 : 0.85;
                        let opacity = offset === 0 ? 1 : 0.4; // 被选中的透明度为0% (opacity 1.0)，不被选中时透明度为60% (opacity 0.4)
                        let zIndex = offset === 0 ? 20 : 10;
                        const slide = slidesArray[slideIndex] as any;

                        return (
                          <motion.div
                            key={slideIndex}
                            animate={{ 
                              x: `${xOffset}%`,
                              scale,
                              opacity,
                              zIndex
                            }}
                            transition={{ type: "spring", stiffness: 200, damping: 25 }}
                            className={`absolute w-[600px] aspect-video border-[1.5px] rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.06)] overflow-hidden flex items-center justify-center transition-all duration-500 ${
                              theme === 'dark'
                                ? 'bg-neutral-900/40 backdrop-blur-md border-neutral-800'
                                : 'bg-white/40 backdrop-blur-md border-white/80'
                            }`}
                          >
                            {slide ? (
                              <div className="relative w-full h-full">
                                {selectedSubPage === 'ip_features' ? (
                                  (slide.id === 'profile' || slide.id === 'actions' || slide.id === 'emojis' || slide.id === 'merchandising') ? (
                                    /* IP档案, IP动作, IP表情包, or 文创延展: Show pure image frame display box */
                                    <div className="w-full h-full relative overflow-hidden bg-[#0c0c0e]">
                                      <img 
                                        src={slide.url}
                                        alt={slide.id === 'profile' ? "IP档案" : slide.id === 'actions' ? "IP动作" : slide.id === 'emojis' ? "IP表情包" : "文创延展"}
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-500"
                                      />
                                    </div>
                                  ) : (
                                    /* Highly-polished dashboard design specifically for transparent-background mascot */
                                    <div className="w-full h-full flex relative overflow-hidden bg-gradient-to-br from-[#0c0c0e] via-[#141418] to-[#070709] text-white">
                                      {/* Tech grid backing */}
                                      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]" />
                                      
                                      {/* Left text deck */}
                                      <div className="w-[58%] h-full p-6 flex flex-col justify-between text-left relative z-10">
                                        <div>
                                          <div className="flex items-center gap-2 mb-2">
                                            <span className="text-[9px] font-extrabold px-2.5 py-0.5 rounded-full bg-red-400/10 border border-red-500/25 text-[#E30013] tracking-widest uppercase font-mono shadow-sm">
                                              {slide.badge || "IP FEATURE"}
                                            </span>
                                          </div>
                                          <h3 className="text-base font-bold text-white tracking-wide mb-2 pt-0.5 leading-tight">
                                            {slide.title}
                                          </h3>
                                          <p className="text-[11px] leading-relaxed text-zinc-400 font-light pr-2 border-none">
                                            {slide.desc}
                                          </p>
                                        </div>

                                        {/* Key Value specs list */}
                                        <div className="flex flex-col gap-1.5 pt-3 border-t border-zinc-800/60">
                                          {slide.details?.map((detail, idx) => (
                                            <div key={idx} className="flex items-start text-[10px] tracking-wide">
                                              <span className="text-zinc-500 font-bold shrink-0 min-w-[70px] uppercase font-mono">{detail.label}：</span>
                                              <span className="text-zinc-300 font-medium">{detail.value}</span>
                                            </div>
                                          ))}
                                        </div>
                                      </div>

                                      {/* Right visual asset holder */}
                                      <div className="w-[42%] h-full relative flex items-end justify-center overflow-hidden bg-gradient-to-l from-red-500/[0.02] to-transparent">
                                        {/* Pulsing circular halo backing */}
                                        <div className="absolute w-[220px] h-[220px] bg-red-500/10 rounded-full blur-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                                        {slide.id === 'emojis' ? (
                                          <img 
                                            src={slide.url}
                                            alt={slide.title}
                                            referrerPolicy="no-referrer"
                                            className="h-[105%] object-contain object-bottom select-none filter drop-shadow-[0_12px_32px_rgba(227,0,19,0.3)] pointer-events-none z-10 transition-transform duration-500"
                                          />
                                        ) : (
                                          <img 
                                            src={slide.url}
                                            alt={slide.title}
                                            referrerPolicy="no-referrer"
                                            className="h-[130%] object-contain object-bottom select-none translate-y-[32px] filter drop-shadow-[0_12px_32px_rgba(227,0,19,0.3)] pointer-events-none z-10 transition-transform duration-500"
                                          />
                                        )}
                                      </div>
                                    </div>
                                  )
                                ) : (
                                  /* Original full-bleed image welcome/silver slide */
                                  <img 
                                    src={slide.url}
                                    alt={slide.title}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                )}
                                {selectedSubPage !== 'ip_features' && highlightRoute && slideIndex === 0 && (
                                  <div className="absolute inset-0 bg-black/35 backdrop-blur-[1px] z-10 flex flex-col justify-between p-4 pointer-events-none transition-all duration-300">
                                    <style>{`
                                      @keyframes routeDash {
                                        to {
                                          stroke-dashoffset: -36;
                                        }
                                      }
                                    `}</style>
                                    <div className="absolute top-4 left-4 bg-gradient-to-r from-red-600 to-red-500 text-white font-sans text-[10px] font-semibold tracking-widest px-2 py-1 rounded-full uppercase flex items-center gap-1.5 shadow-[0_4px_12px_rgba(227,0,19,0.35)] border border-red-400/20">
                                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                                      对公专区指引 / Corporate Counter Route Guidance
                                    </div>
                                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 338" fill="none">
                                      {/* Outer ambient route support glow */}
                                      <path 
                                        d="M 120,240 Q 220,120 340,190 T 485,95" 
                                        stroke="#E30013" 
                                        strokeWidth="5" 
                                        strokeLinecap="round" 
                                        strokeLinejoin="round" 
                                        className="opacity-40"
                                      />
                                      {/* Animated running glow segment */}
                                      <path 
                                        d="M 120,240 Q 220,120 340,190 T 485,95" 
                                        stroke="#FF8E53" 
                                        strokeWidth="3.5" 
                                        strokeLinecap="round" 
                                        strokeLinejoin="round" 
                                        strokeDasharray="10, 8" 
                                        style={{
                                          animation: "routeDash 1.2s linear infinite",
                                        }}
                                      />
                                      {/* Start node */}
                                      <circle cx="120" cy="240" r="5" fill="#FFFFFF" stroke="#E30013" strokeWidth="2.5" />
                                      {/* Target node with interactive elements */}
                                      <g transform="translate(485, 95)">
                                        <circle cx="0" cy="0" r="10" fill="#E30013" fillOpacity="0.3" className="animate-ping" />
                                        <circle cx="0" cy="0" r="6" fill="#E30013" />
                                        <circle cx="0" cy="0" r="2.5" fill="#FFFFFF" />
                                        <foreignObject x="-40" y="-35" width="80" height="24">
                                          <div className="bg-neutral-900/90 border border-red-500/30 text-[9px] text-white font-medium text-center py-0.5 px-1 rounded-md shadow-md">
                                            对公柜台 ⑥
                                          </div>
                                        </foreignObject>
                                      </g>
                                    </svg>
                                    <div className="absolute bottom-16 left-4 right-4 bg-zinc-950/95 border-l-2 border-[#E30013] p-2.5 rounded shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
                                      <p className="text-white text-[11px] font-medium leading-normal">您好！请沿主通道 right turn，前往前方 6号对公窗口 办理业务。</p>
                                      <p className="text-slate-400 text-[9px] mt-0.5 leading-normal">Please turn right on general corridor to reach Corporate Desk 6.</p>
                                    </div>
                                  </div>
                                )}
                                {/* Bottom label overlay */}
                                {selectedSubPage !== 'ip_features' && (
                                  <div className="absolute bottom-0 left-0 right-0 p-4 pt-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end text-left select-none">
                                    <span className="text-[10px] font-extrabold tracking-widest text-[#E30013] uppercase mb-0.5">
                                      {selectedSubPage === 'welcome' ? 'WELCOME PRESENTATION' : 'SILVER PRESENTATION'} {slideIndex + 1}
                                    </span>
                                    <h3 className="text-sm font-light text-white tracking-wide">
                                      {slide.title}
                                    </h3>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div className="text-slate-500/60 flex flex-col items-center justify-center">
                                <ImageIcon strokeWidth={1} size={48} className="mb-2 opacity-50 text-[#E30013]" />
                                <span className={`text-xs tracking-wider opacity-60 font-sans ${theme === 'dark' ? 'text-slate-300' : 'text-slate-500'}`}>展示图片 {slideIndex + 1}</span>
                              </div>
                            )}
                          </motion.div>
                        );
                      })}
                      
                      {/* Nav Controls overlaying Carousel */}
                      <button 
                        onClick={() => {
                          const limit = selectedSubPage === 'ip_features' ? 4 : 3;
                          setActiveWelcomeSlide((prev) => (prev - 1 + limit) % limit);
                        }}
                        className={`absolute left-4 z-30 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-xl border shadow-[0_4px_16px_rgba(0,0,0,0.05)] transition-all cursor-pointer ${
                          theme === 'dark'
                            ? 'bg-neutral-800/60 text-white hover:bg-neutral-800/90 border-neutral-700/65'
                            : 'bg-white/60 text-slate-700 hover:text-[#E30013] hover:bg-white/95 border-white/80'
                        }`}
                      >
                        <ChevronLeft size={16} strokeWidth={1.5} />
                      </button>
                      <button 
                        onClick={() => {
                          const limit = selectedSubPage === 'ip_features' ? 4 : 3;
                          setActiveWelcomeSlide((prev) => (prev + 1) % limit);
                        }}
                        className={`absolute right-4 z-30 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-xl border shadow-[0_4px_16px_rgba(0,0,0,0.05)] transition-all cursor-pointer ${
                          theme === 'dark'
                            ? 'bg-neutral-800/60 text-white hover:bg-neutral-800/90 border-neutral-700/65'
                            : 'bg-white/60 text-slate-700 hover:text-[#E30013] hover:bg-white/95 border-white/80'
                        }`}
                      >
                        <ChevronRight size={16} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>

                  {/* Bottom Navigation Buttons */}
                  <div className="w-full flex justify-center gap-4 pb-2 z-10 relative">
                    {(selectedSubPage === 'ip_features' ? [
                      { icon: FileText, label: 'IP档案' },
                      { icon: Activity, label: 'IP动作' },
                      { icon: Smile, label: 'IP表情包' },
                      { icon: Gift, label: '文创延展' }
                    ] : selectedSubPage === 'silver' ? [
                      { icon: Heart, label: '养老服务' },
                      { icon: Activity, label: '社保一卡通' },
                      { icon: Users, label: '银发大学' }
                    ] : [
                      { icon: Globe, label: '网点导览' },
                      { icon: Activity, label: '网点信息' },
                      { icon: Users, label: '客流高峰' }
                    ]).map((btn, i) => {
                      const isActive = activeWelcomeSlide === i;
                      return (
                        <BorderGlow
                          key={i}
                          className={`hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 ${
                            isActive 
                              ? 'shadow-[0_8px_24px_rgba(227,0,19,0.18)] hover:shadow-[0_12px_32px_rgba(227,0,19,0.32)] md:-translate-y-0.5' 
                              : 'shadow-[0_4px_16px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_24px_rgba(227,0,19,0.05)]'
                          }`}
                          edgeSensitivity={35}
                          glowColor="359 100 50"
                          backgroundColor={isActive ? "linear-gradient(to right, #FF1E27, #E30013)" : (theme === 'dark' ? 'rgba(25, 25, 28, 0.45)' : 'rgba(255, 255, 255, 0.35)')}
                          borderRadius={9999}
                          glowRadius={24}
                          glowIntensity={isActive ? 1.2 : 0.8}
                          colors={['#FF1E27', '#E30013', '#FF8E53']}
                        >
                          <button 
                            onClick={() => setActiveWelcomeSlide(i)}
                            className={`h-10 px-6 flex items-center gap-2 cursor-pointer font-sans bg-transparent outline-none border-0 transition-colors duration-300 ${
                              isActive 
                                ? 'text-white' 
                                : theme === 'dark' ? 'text-slate-300 hover:text-[#E30013]' : 'text-slate-700 hover:text-[#E30013]'
                            }`}
                          >
                            <btn.icon size={13} strokeWidth={isActive ? 2 : 1.5} className={isActive ? "text-white/90" : "text-slate-400 group-hover:text-[#E30013]"} />
                            <span className="text-[11px] font-medium tracking-wide">{btn.label}</span>
                          </button>
                        </BorderGlow>
                      );
                    })}
                  </div>

                  {/* Absolute IP Mascot in bottom right with floating interactive chat */}
                  {selectedSubPage !== 'silver' && selectedSubPage !== 'ip_features' && (
                    <div className="absolute bottom-4 right-6 z-50 flex flex-col items-end pointer-events-none">
                      {/* Floating Chat Dialog */}
                      <AnimatePresence>
                        {isChatOpen && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 15 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 15 }}
                            className={`pointer-events-auto w-80 rounded-2xl border shadow-2xl p-4 mb-3 flex flex-col gap-3 font-sans relative ${
                              theme === 'dark'
                                ? 'bg-neutral-950/95 border-neutral-800/80 text-white backdrop-blur-xl shadow-red-950/10'
                                : 'bg-white/95 border-slate-100 text-slate-800 backdrop-blur-xl shadow-slate-200/50'
                            }`}
                            id="floating-mascot-chat-box"
                          >
                            {/* Header */}
                            <div className="flex items-center justify-between border-b pb-1.5 border-slate-100 dark:border-neutral-800/60">
                              <div className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-[11px] font-bold tracking-wide text-red-500">江潮儿 · 智能代言人</span>
                              </div>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setIsChatOpen(false);
                                }}
                                className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors cursor-pointer"
                              >
                                <X size={13} />
                              </button>
                            </div>

                            {/* Messages Body */}
                            <div className="flex-1 overflow-y-auto flex flex-col gap-2 p-0.5 text-xs max-h-[160px] min-h-[90px] scrollbar-thin">
                              {chatMessages.map((msg, i) => (
                                <div
                                  key={i}
                                  className={`flex gap-2 max-w-[85%] ${
                                    msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'
                                  }`}
                                >
                                  {/* Avatar */}
                                  {msg.sender === 'ai' ? (
                                    <div className="w-6 h-6 rounded-full overflow-hidden border border-red-500/20 bg-red-500/5 flex items-center justify-center shrink-0">
                                      <img
                                        src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/IP-%E6%89%93%E6%8B%9B%E5%91%BC.png"
                                        alt="Avatar"
                                        className="w-full h-full object-cover scale-125 translate-y-0.5"
                                      />
                                    </div>
                                  ) : (
                                    <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-neutral-800 flex items-center justify-center text-[10px] font-bold text-slate-650 dark:text-neutral-350 shrink-0 uppercase">
                                      ME
                                    </div>
                                  )}

                                  {/* Bubble */}
                                  <div
                                    className={`p-2 rounded-xl text-[10.5px] leading-relaxed ${
                                      msg.sender === 'user'
                                        ? 'bg-red-500 text-white rounded-tr-none'
                                        : theme === 'dark'
                                        ? 'bg-neutral-900 border border-neutral-800 text-neutral-200 rounded-tl-none'
                                        : 'bg-slate-100 text-slate-700 rounded-tl-none'
                                    }`}
                                  >
                                    {msg.text}
                                  </div>
                                </div>
                              ))}

                              {isTypingSimulated && (
                                <div className="self-start flex gap-1.5 items-center text-zinc-400 text-[10px] pl-8">
                                  <span className="flex gap-1">
                                    <span className="w-1 h-1 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-1 h-1 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <span className="w-1 h-1 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                  </span>
                                  <span>江潮儿正在查找...</span>
                                </div>
                              )}
                            </div>

                            {/* Suggestion Chips */}
                            <div className="flex flex-wrap gap-1.5 pt-1 border-t border-slate-100 dark:border-neutral-800/60">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSendMessage('我想查询网点信息。');
                                }}
                                className="text-[9.5px] font-medium px-2.5 py-1 rounded-full border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 text-red-500 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer select-none text-left"
                              >
                                💡 我想查询网点信息。
                              </button>
                            </div>

                            {/* Action Input form */}
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                handleSendMessage(chatInputText);
                              }}
                              className="flex gap-1.5 items-center bg-slate-50 dark:bg-neutral-900 px-2 py-1 rounded-lg border border-slate-100 dark:border-neutral-800/40"
                              id="chat-input-form"
                            >
                              <input
                                type="text"
                                placeholder="输入消息，如“我想查询网点信息。”"
                                value={chatInputText}
                                onChange={(e) => setChatInputText(e.target.value)}
                                className={`flex-1 min-w-0 bg-transparent border-none outline-none text-[10.5px] py-0.5 ${
                                  theme === 'dark' ? 'text-white placeholder-zinc-600' : 'text-slate-800 placeholder-slate-400'
                                }`}
                              />
                              <button
                                type="submit"
                                className="px-2.5 py-1 bg-red-500 hover:bg-red-650 text-white rounded-md text-[10px] font-bold transition-all hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
                              >
                                发送
                              </button>
                            </form>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Scaled Mascot Image (120% of previous size: w-36 md:w-44 -> w-[172px] md:w-[211px]) */}
                      <motion.div 
                        initial={{ opacity: 0, y: 25, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ delay: 0.2, duration: 0.5, type: 'spring' }}
                        onClick={handleMascotClick}
                        className="w-[172px] h-[172px] md:w-[211px] md:h-[211px] pointer-events-auto cursor-pointer select-none group/mascot"
                        id="mascot-avatar-scaled-trigger"
                      >
                        <img 
                          src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/IP-%E6%89%93%E6%8B%9B%E5%91%BC.png"
                          alt="AI Welcome Mascot"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain filter drop-shadow-[0_8px_32px_rgba(227,0,19,0.15)] group-hover/mascot:brightness-105 transition-all"
                        />
                      </motion.div>
                    </div>
                  )}
                </div>
              ) : selectedSubPage === 'silver' ? (
                <div className="flex-1 w-full flex flex-col h-full relative">
                  {/* Header/Title Area */}
                  <div className="flex items-center justify-between mb-6 z-10 shrink-0">
                    <div className="flex flex-col text-left">
                      <h2 className={`text-2xl font-normal tracking-tight leading-none mb-1.5 transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                        更多场景
                      </h2>
                      <p className={`text-[10px] tracking-[0.15em] uppercase font-bold leading-none font-mono transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-500' : 'text-[#86868B]'}`}>
                        MORE DIGITAL DIGITAL BANKING SCENARIOS
                      </p>
                    </div>
                    <button 
                      onClick={() => setSelectedSubPage(null)}
                      className="flex items-center gap-1.5 bg-red-500/5 hover:bg-red-500/10 px-3 py-1 rounded-full border border-red-500/15 select-none transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
                    >
                      <span className="w-1.5 h-1.5 bg-[#E30013] rounded-full animate-pulse" />
                      <span className="text-[9px] font-bold text-[#E30013] uppercase tracking-widest font-mono">返回</span>
                    </button>
                  </div>

                  {/* Intro text */}
                  <p className={`text-xs text-left mb-8 max-w-2xl font-light leading-relaxed transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-400' : 'text-gray-600'}`}>
                    探索AI未来网点中包含智能导览、消保知识、普惠测算、银发关怀及咖啡生活在内的丰富数字化智慧场景。点击下方卡片即可直接穿梭切换至指定区域：
                  </p>

                  {/* High end grid card-based scenarios launcher layout */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1 min-h-0 overflow-y-auto pr-2 pb-6 scrollbar-thin">
                    {[
                      {
                        id: 'welcome',
                        title: 'AI智慧迎宾专区',
                        subtitle: '智能测算 · 网点导览',
                        desc: '搭载全新3D数字代言人江潮儿，实现智慧迎宾导览、实时客流走势分析，动态规划最佳业务承载服务窗口。',
                        icon: Sparkles,
                        btnText: '体验迎宾场景',
                        img: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&w=600&q=80',
                        action: () => setSelectedSubPage('welcome'),
                        badge: 'AI导览'
                      },
                      {
                        id: 'protection',
                        title: 'AI消保科普特区',
                        subtitle: '防反诈 · 知识能量站',
                        desc: '置身趣味三维互动消保舱，跟随江潮儿讲解开启趣味金融防诈关卡测验，学习网点硬核权益保护小百科。',
                        icon: Shield,
                        btnText: '进入消保学堂',
                        img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
                        action: () => { setSelectedSubPage('protection'); setSelectedProtectionCard(null); },
                        badge: '防诈百科'
                      },
                      {
                        id: 'loans',
                        title: '普惠金融智慧计算',
                        subtitle: '房贷车贷 · 极速预评估',
                        desc: '提供精准契合按揭试算。对接大型经纪商及绿色资金渠道，秒级测算最优综合省息方案与还本付息贴心管家。',
                        icon: Coins,
                        btnText: '进行额度测算',
                        img: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80',
                        action: () => setSelectedSubPage('loans'),
                        badge: '智慧测额'
                      },
                      {
                        id: 'alliance',
                        title: '科技兴企·银企智联',
                        subtitle: '深度链匹配 · 专利增信',
                        desc: '通过专精特新多维度信用模型算法，对中小民营科技领头雁企业开启全方位无缝高信用贷款与政府合办政策扶持。',
                        icon: Users,
                        btnText: '启动银企智联',
                        img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80',
                        action: () => setSelectedSubPage('alliance'),
                        badge: '专精特新'
                      },
                      {
                        id: 'more_scenes',
                        title: '江潮儿咖啡美学空间',
                        subtitle: '精品现磨 · 社交沙龙',
                        desc: '网点特设数字化休闲生活绿岛，拥有双臂机器人全自动极速现场研磨特调咖啡，体验纯正都市美学与高端对话。',
                        icon: Coffee,
                        btnText: '前往咖啡生活',
                        img: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=600&q=80',
                        action: () => setSelectedSubPage('more_scenes'),
                        badge: '休闲美学'
                      },
                      {
                        id: 'elderly_care',
                        title: '银发岁悦养老金融',
                        subtitle: '适老关怀 · 极速一卡通',
                        desc: '打造最懂老年客群的清溪适老化版面。无忧办理综合社保一卡通、体验网点专属银发大学健康国学名家沙龙。',
                        icon: Heart,
                        btnText: '启动适老看台',
                        img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
                        action: () => {
                          setSilverSlideshowOpen(true);
                          setActiveSilverSlide(0);
                        },
                        badge: '暖心适老'
                      }
                    ].map((card, idx) => (
                      <motion.div
                        key={card.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05, duration: 0.4 }}
                        className={`group relative flex flex-col rounded-2xl border overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ${
                          theme === 'dark'
                            ? 'bg-neutral-900/40 border-neutral-800'
                            : 'bg-white border-slate-200/80'
                        }`}
                      >
                        {/* Card Top Image Header with high contrast hover zoom */}
                        <div className="w-full h-32 relative overflow-hidden shrink-0">
                          <img 
                            src={card.img}
                            alt={card.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                          <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-red-650 border border-red-500/30 text-white font-sans text-[9px] font-bold tracking-widest uppercase">
                            {card.badge}
                          </span>
                        </div>

                        {/* Card Metadata info */}
                        <div className="p-5 flex-1 flex flex-col justify-between text-left">
                          <div>
                            <span className={`text-[10px] font-extrabold tracking-widest uppercase ${theme === 'dark' ? 'text-red-400' : 'text-[#E30013]'}`}>
                              {card.subtitle}
                            </span>
                            <h3 className={`text-base font-bold mt-1 mb-2 tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
                              {card.title}
                            </h3>
                            <p className={`text-[11.5px] leading-relaxed line-clamp-3 ${theme === 'dark' ? 'text-zinc-400' : 'text-slate-500'}`}>
                              {card.desc}
                            </p>
                          </div>

                          {/* Trigger card navigation bottom button */}
                          <div className="mt-4 pt-3 border-t border-dashed border-slate-200 dark:border-neutral-800">
                            <button
                              onClick={card.action}
                              className={`w-full py-2 px-4 rounded-xl border font-sans text-xs font-semibold tracking-wide flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                                theme === 'dark'
                                  ? 'border-neutral-800 hover:border-red-500/25 text-slate-300 hover:text-white bg-neutral-950/40 hover:bg-[#E30013]'
                                  : 'border-slate-200 hover:border-red-500/20 text-slate-600 hover:text-white bg-slate-50 hover:bg-[#E30013]'
                              }`}
                            >
                              <span>{card.btnText}</span>
                              <ChevronRight size={13} strokeWidth={2.5} className="group-hover:translate-x-0.5 transition-transform" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* SILVER COOP SLIDESHOW POPUP MODAL */}
                  {silverSlideshowOpen && (
                    <div className="absolute inset-0 z-[70] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`w-full max-w-xl p-6 rounded-3xl border shadow-2xl relative pointer-events-auto flex flex-col gap-4 transition-all duration-300 ${
                          theme === 'dark' ? 'bg-[#151518]/98 border-neutral-800' : 'bg-white border-slate-250'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <div className="flex flex-col text-left">
                            <h3 className={`text-base font-bold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                              银发岁悦适老金融看台
                            </h3>
                            <p className="text-[9px] text-[#E30013] font-bold uppercase tracking-widest font-mono">
                              Elderly Care Slides
                            </p>
                          </div>
                          <button 
                            onClick={() => setSilverSlideshowOpen(false)}
                            className="p-1 px-3 text-[9px] font-bold text-[#E30013] border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 rounded-full transition-all cursor-pointer"
                          >
                            ✕ 关闭
                          </button>
                        </div>

                        {/* Content Slider */}
                        <div className="aspect-video relative rounded-2xl overflow-hidden border border-red-500/10 bg-neutral-950">
                          <img 
                            src={SILVER_SLIDES[activeSilverSlide].url}
                            alt={SILVER_SLIDES[activeSilverSlide].title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent pointer-events-none" />
                          
                          {/* Slide Description Overlay */}
                          <div className="absolute bottom-4 left-4 right-4 text-left">
                            <span className="text-[9px] text-[#E30013] font-bold tracking-widest uppercase">
                              CARING MODULE {activeSilverSlide + 1}
                            </span>
                            <h4 className="text-sm font-bold text-white mt-0.5">
                              {SILVER_SLIDES[activeSilverSlide].title}
                            </h4>
                          </div>

                          {/* Navigation Arrows */}
                          <button
                            onClick={() => setActiveSilverSlide((prev) => (prev + 2) % 3)}
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-[#E30013] text-white flex items-center justify-center border border-white/10 cursor-pointer"
                          >
                            <ChevronLeft size={14} />
                          </button>
                          <button
                            onClick={() => setActiveSilverSlide((prev) => (prev + 1) % 3)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-[#E30013] text-white flex items-center justify-center border border-white/10 cursor-pointer"
                          >
                            <ChevronRight size={14} />
                          </button>
                        </div>

                        {/* Step Buttons indicators */}
                        <div className="flex gap-2 justify-center">
                          {SILVER_SLIDES.map((slide, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActiveSilverSlide(idx)}
                              className={`px-3 py-1.5 rounded-xl text-[10px] font-bold border transition-all cursor-pointer ${
                                activeSilverSlide === idx
                                  ? 'bg-[#E30013] text-white border-red-500 shadow-md animate-none'
                                  : theme === 'dark'
                                    ? 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              {slide.title}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  )}
                </div>
              ) : selectedSubPage === 'protection' ? (
                <div className="flex-1 w-full flex flex-col h-full relative pb-14">
                  {/* Header/Title Area */}
                  <div className="flex items-center justify-between mb-5 z-10 shrink-0">
                    <div className="flex flex-col text-left">
                      <h2 className={`text-[48px] font-bold font-sans tracking-tight leading-[1.15] mb-1.5 transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-[#1D1D1F]'}`}>
                        {selectedProtectionCard === 'perspective' && "权益保护舱"}
                        {selectedProtectionCard === 'energy' && "消保知识能量站"}
                        {selectedProtectionCard === 'cases' && "消保案例解读"}
                        {!selectedProtectionCard && (
                          <>AI 消保<span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#FF1E27] to-[#E30013] ml-1">专区</span></>
                        )}
                      </h2>
                      <p className={`text-[10px] tracking-[0.15em] uppercase font-bold leading-[1] font-mono transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-500' : 'text-[#86868B]'}`}>
                        {selectedProtectionCard === 'perspective' && "CONSUMER RIGHTS PERSPECTIVE"}
                        {selectedProtectionCard === 'energy' && "KNOWLEDGE ENERGY STATION"}
                        {selectedProtectionCard === 'cases' && "CASE INTERPRETATION"}
                        {!selectedProtectionCard && "AI CONSUMER PROTECTION CENTER"}
                      </p>
                    </div>
                    
                    <button 
                      onClick={() => {
                        if (selectedProtectionCard) {
                          setSelectedProtectionCard(null);
                        } else {
                          setSelectedSubPage(null);
                        }
                      }}
                      className="flex items-center gap-1.5 bg-red-500/5 hover:bg-red-500/10 px-3 py-1 rounded-full border border-red-500/15 select-none transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
                    >
                      <span className="w-1.5 h-1.5 bg-[#E30013] rounded-full animate-pulse" />
                      <span className="text-[9px] font-bold text-[#E30013] uppercase tracking-widest font-mono">
                        {selectedProtectionCard ? "返回消保专区" : "返回"}
                      </span>
                    </button>
                  </div>

                  {/* Main content: Wide centered panels and cards */}
                  <div className="flex-1 w-full flex flex-col justify-center items-center min-h-0 pb-4">
                    {/* Expanded content wrapper */}
                    <div className="w-full h-full flex items-center justify-center min-h-0">
                      <AnimatePresence mode="wait">
                        {!selectedProtectionCard ? (
                          /* Three Same Sized 3:4 Cards */
                          <motion.div 
                            key="grid"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="flex items-center justify-center gap-5 w-full transition-all duration-500"
                          >
                            {/* Card 1: 权益保护舱 */}
                            <motion.div
                              whileHover={{ scale: 1.04, y: -4 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setSelectedProtectionCard('perspective')}
                              className="h-[240px] w-[180px] shrink-0 cursor-pointer group"
                            >
                              <BorderGlow
                                className="w-full h-full shadow-[0_8px_24px_rgba(227,0,19,0.06)] hover:shadow-[0_16px_40px_rgba(227,0,19,0.18)] transition-shadow duration-300"
                                edgeSensitivity={35}
                                glowColor="359 100 50"
                                backgroundColor={theme === 'dark' ? 'rgba(25, 25, 28, 0.45)' : 'rgba(255, 255, 255, 0.35)'}
                                borderRadius={20}
                                glowRadius={24}
                                glowIntensity={1.3}
                                colors={['#FF1E27', '#E30013', '#FF8E53']}
                              >
                                <div className="w-full h-full p-4 flex flex-col justify-between items-start relative overflow-hidden rounded-[20px]">
                                  {/* Card Background Image with Mask */}
                                  <div className="absolute inset-0 w-full h-full z-0 overflow-hidden rounded-[20px]">
                                    <img 
                                      src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%8D%A1%E7%89%87-%E6%B6%88%E4%BF%9D1.png"
                                      alt="权益保护舱底图"
                                      className="w-full h-full object-cover opacity-95 dark:opacity-40 transition-transform duration-500 group-hover:scale-105"
                                      referrerPolicy="no-referrer"
                                    />
                                    <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-t from-black via-black/80 to-transparent' : 'bg-gradient-to-t from-white via-white/80 to-transparent'}`} />
                                  </div>
                                  
                                  <div className="w-full flex justify-between items-start z-10">
                                    <span className="text-[8px] font-bold tracking-widest text-[#E30013] uppercase bg-[#E30013]/10 px-2 py-0.5 rounded-full border border-[#E30013]/20 font-mono">
                                      FOCUS_I
                                    </span>
                                    <Shield size={14} className="text-[#E30013] animate-pulse" />
                                  </div>

                                  <div className="w-full text-left z-10 mt-auto">
                                    <h3 className={`text-base font-bold tracking-wide mb-2 transition-colors ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                                      权益保护舱
                                    </h3>
                                    <div className="w-full h-[1px] bg-red-500/10 mb-2" />
                                    <span className="text-[8.5px] text-[#E30013] font-mono flex items-center gap-1">
                                      <span>点击开启透视</span>
                                      <span className="animate-ping w-1 h-1 rounded-full bg-[#E30013]" />
                                    </span>
                                  </div>
                                </div>
                              </BorderGlow>
                            </motion.div>

                            {/* Card 2: 消保知识能量站 */}
                            <motion.div
                              whileHover={{ scale: 1.04, y: -4 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setSelectedProtectionCard('energy')}
                              className="h-[240px] w-[180px] shrink-0 cursor-pointer group"
                            >
                              <BorderGlow
                                className="w-full h-full shadow-[0_8px_24px_rgba(75,85,99,0.06)] hover:shadow-[0_16px_40px_rgba(75,85,99,0.18)] transition-shadow duration-300"
                                edgeSensitivity={35}
                                glowColor="210 10 50"
                                backgroundColor={theme === 'dark' ? 'rgba(55, 65, 81, 0.55)' : 'rgba(220, 225, 232, 0.75)'}
                                borderRadius={20}
                                glowRadius={24}
                                glowIntensity={1.3}
                                colors={['#9CA3AF', '#4B5563', '#6B7280']}
                              >
                                <div className="w-full h-full p-4 flex flex-col justify-between items-start relative overflow-hidden rounded-[20px]">
                                  {/* Card Background Image with Mask */}
                                  <div className="absolute inset-0 w-full h-full z-0 overflow-hidden rounded-[20px]">
                                    <img 
                                      src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%8D%A1%E7%89%87-%E6%B6%88%E4%BF%9D1%20(2).png"
                                      alt="消保知识能量站底图"
                                      className="w-full h-full object-cover opacity-95 dark:opacity-30 transition-transform duration-500 group-hover:scale-105"
                                      referrerPolicy="no-referrer"
                                    />
                                    <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-t from-[#1F2937] via-[#1F2937]/90 to-transparent' : 'bg-gradient-to-t from-[#E5E7EB] via-[#E5E7EB]/90 to-transparent'}`} />
                                  </div>
                                  
                                  <div className="w-full flex justify-between items-start z-10">
                                    <span className="text-[8px] font-bold tracking-widest text-zinc-500 dark:text-zinc-400 uppercase bg-zinc-500/10 px-2 py-0.5 rounded-full border border-zinc-500/20 font-mono">
                                      FOCUS_II
                                    </span>
                                    <BookOpen size={14} className="text-zinc-500 dark:text-zinc-400" />
                                  </div>

                                  <div className="w-full text-left z-10 mt-auto">
                                    <h3 className={`text-base font-bold tracking-wide mb-2 transition-colors ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                                      消保知识能量站
                                    </h3>
                                    <div className="w-full h-[1px] bg-zinc-500/10 mb-2" />
                                    <span className="text-[8.5px] text-zinc-500 dark:text-zinc-400 font-mono flex items-center gap-1">
                                      <span>开展答题测试</span>
                                      <span className="animate-pulse w-1 h-1 rounded-full bg-zinc-500 dark:bg-zinc-400" />
                                    </span>
                                  </div>
                                </div>
                              </BorderGlow>
                            </motion.div>

                            {/* Card 3: 消保案例解读 */}
                            <motion.div
                              whileHover={{ scale: 1.04, y: -4 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setSelectedProtectionCard('cases')}
                              className="h-[240px] w-[180px] shrink-0 cursor-pointer group"
                            >
                              <BorderGlow
                                className="w-full h-full shadow-[0_8px_24px_rgba(245,158,11,0.06)] hover:shadow-[0_16px_40px_rgba(245,158,11,0.18)] transition-shadow duration-300"
                                edgeSensitivity={35}
                                glowColor="35 100 50"
                                backgroundColor={theme === 'dark' ? 'rgba(25, 25, 28, 0.45)' : 'rgba(255, 255, 255, 0.35)'}
                                borderRadius={20}
                                glowRadius={24}
                                glowIntensity={1.3}
                                colors={['#F59E0B', '#D97706', '#FBBF24']}
                              >
                                <div className="w-full h-full p-4 flex flex-col justify-between items-start relative overflow-hidden rounded-[20px]">
                                  {/* Card Background Image with Mask */}
                                  <div className="absolute inset-0 w-full h-full z-0 overflow-hidden rounded-[20px]">
                                    <img 
                                      src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%8D%A1%E7%89%87-%E6%B6%88%E4%BF%9D3.png"
                                      alt="消保案例解读底图"
                                      className="w-full h-full object-cover opacity-95 dark:opacity-40 transition-transform duration-500 group-hover:scale-105"
                                      referrerPolicy="no-referrer"
                                    />
                                    <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-t from-black via-black/80 to-transparent' : 'bg-gradient-to-t from-white via-white/80 to-transparent'}`} />
                                  </div>
                                  
                                  <div className="w-full flex justify-between items-start z-10">
                                    <span className="text-[8px] font-bold tracking-widest text-[#D97706] uppercase bg-[#D97706]/10 px-2 py-0.5 rounded-full border border-amber-500/20 font-mono">
                                      FOCUS_III
                                    </span>
                                    <Zap size={14} className="text-[#F59E0B]" />
                                  </div>

                                  <div className="w-full text-left z-10 mt-auto">
                                    <h3 className={`text-base font-bold tracking-wide mb-2 transition-colors ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                                      消保案例解读
                                    </h3>
                                    <div className="w-full h-[1px] bg-amber-500/10 mb-2" />
                                    <span className="text-[8.5px] text-[#D97706] font-mono flex items-center gap-1">
                                      <span>科普经典套路</span>
                                      <span className="animate-pulse w-1 h-1 rounded-full bg-amber-500" />
                                    </span>
                                  </div>
                                </div>
                              </BorderGlow>
                            </motion.div>
                          </motion.div>
                        ) : selectedProtectionCard === 'perspective' ? (
                          /* SUB-PAGE 1: CONSUMER EIGHT RIGHTS (消费者八项权益) */
                          <motion.div
                            key="perspective"
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.35 }}
                            className="w-full h-full flex flex-col gap-3 min-h-0 text-left"
                            id="consumer-rights-eight-container"
                          >
                            <div className="flex flex-col">
                              <span className="text-[9px] text-[#E30013] font-bold font-mono tracking-wider bg-[#E30013]/5 border border-[#E30013]/10 px-2 py-0.5 rounded-full self-start">
                                01 / 消费者八项核心权益
                              </span>
                              <p className={`text-[11px] mt-1 ${theme === 'dark' ? 'text-neutral-400' : 'text-slate-500'}`}>
                                牢记消保法定权益，尊享公平、透明、安全的智慧金融服务体验。
                              </p>
                            </div>

                            {/* Eight Rights Grid */}
                            <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-2 gap-2.5 max-h-[290px] scrollbar-thin">
                              {[
                                {
                                  num: "01",
                                  title: "财产安全权",
                                  desc: "保障您在购买产品和接受服务过程中的财产安全，防范资金损失。",
                                  icon: Shield,
                                  colorBg: "bg-red-500/5 dark:bg-red-950/20 border-red-500/10",
                                  colorTxt: "text-red-500"
                                },
                                {
                                  num: "02",
                                  title: "知情权",
                                  desc: "真实、准确、全面地告知您金融产品或服务的核心要素与潜在风险。",
                                  icon: FileText,
                                  colorBg: "bg-blue-500/5 dark:bg-blue-950/20 border-blue-500/10",
                                  colorTxt: "text-blue-500"
                                },
                                {
                                  num: "03",
                                  title: "自主选择权",
                                  desc: "您有权自主选择、决定是否购买金融产品或接受相对应的金融服务。",
                                  icon: Sparkles,
                                  colorBg: "bg-purple-500/5 dark:bg-purple-950/20 border-purple-500/10",
                                  colorTxt: "text-purple-500"
                                },
                                {
                                  num: "04",
                                  title: "公平交易权",
                                  desc: "严禁任何捆绑销售。不得变相设置不合理费用，确保合同公平规范。",
                                  icon: Coins,
                                  colorBg: "bg-amber-500/5 dark:bg-amber-950/20 border-amber-500/10",
                                  colorTxt: "text-amber-500"
                                },
                                {
                                  num: "05",
                                  title: "依法求偿权",
                                  desc: "依法受理和快速高效处理您的各类经济纠纷诉求及相关的维权投诉。",
                                  icon: RefreshCw,
                                  colorBg: "bg-emerald-500/5 dark:bg-emerald-950/20 border-emerald-500/10",
                                  colorTxt: "text-emerald-500"
                                },
                                {
                                  num: "06",
                                  title: "受教育权",
                                  desc: "持续开展线下/线上金融常识防欺提示，提供消费者识骗反诈抗性。",
                                  icon: BookOpen,
                                  colorBg: "bg-cyan-500/5 dark:bg-cyan-950/20 border-cyan-500/10",
                                  colorTxt: "text-cyan-500"
                                },
                                {
                                  num: "07",
                                  title: "受尊重权",
                                  desc: "尊重您的尊严与人道关怀，坚决禁微暴力催收或歧视性倾斜服务。",
                                  icon: Heart,
                                  colorBg: "bg-pink-500/5 dark:bg-pink-950/20 border-pink-500/10",
                                  colorTxt: "text-pink-500"
                                },
                                {
                                  num: "08",
                                  title: "信息安全权",
                                  desc: "严密控阻您的隐私数据及账户核心验证信息的外流，筑牢信息防线。",
                                  icon: Fingerprint,
                                  colorBg: "bg-indigo-500/5 dark:bg-indigo-950/20 border-indigo-500/10",
                                  colorTxt: "text-indigo-500"
                                }
                              ].map((item) => {
                                const IconComponent = item.icon;
                                return (
                                  <motion.div
                                    key={item.num}
                                    whileHover={{ y: -2, scale: 1.01 }}
                                    className={`p-3 rounded-xl border flex flex-col justify-between relative transition-colors ${item.colorBg} ${
                                      theme === 'dark' ? 'hover:bg-neutral-800/40' : 'hover:bg-slate-50 border-slate-100/80'
                                    }`}
                                    id={`consumer-right-card-${item.num}`}
                                  >
                                    <div className="flex items-center justify-between mb-1.5">
                                      <div className="flex items-center gap-1.5">
                                        <div className={`p-1.5 rounded-lg ${item.colorBg} flex items-center justify-center`}>
                                          <IconComponent size={14} className={item.colorTxt} />
                                        </div>
                                        <span className={`text-[12px] font-bold ${theme === 'dark' ? 'text-zinc-100' : 'text-slate-800'}`}>
                                          {item.title}
                                        </span>
                                      </div>
                                      <span className={`text-[10px] font-mono font-black opacity-30 ${item.colorTxt}`}>
                                        {item.num}
                                      </span>
                                    </div>
                                    <p className={`text-[10px] leading-relaxed ${theme === 'dark' ? 'text-zinc-400' : 'text-slate-500'}`}>
                                      {item.desc}
                                    </p>
                                  </motion.div>
                                );
                              })}
                            </div>
                          </motion.div>
                        ) : selectedProtectionCard === 'energy' ? (
                          /* SUB-PAGE 2: INTERACTIVE QUIZ HUB (消保知识能量站) */
                          <motion.div 
                            key="energy"
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.35 }}
                            className="w-full h-full flex flex-col gap-3.5 min-h-0 text-left"
                          >
                            <div className="flex flex-col">
                              <span className="text-[9px] text-[#2563EB] font-bold font-mono tracking-wider bg-[#2563EB]/5 border border-[#2563EB]/10 px-2 py-0.5 rounded-full self-start">
                                02 / 防诈免疫测试站
                              </span>
                              <p className={`text-[11px] mt-1 ${theme === 'dark' ? 'text-neutral-400' : 'text-slate-500'}`}>
                                反诈测评正式启动，检测您的反诈嗅觉并激活防诈数字芯片。
                              </p>
                            </div>

                            {!quizFinished ? (
                              (() => {
                                const questions = [
                                  {
                                    question: "收到自称是‘电商平台客服’的境外电话，称商品出现污染需多倍资金赔付。要求您配合屏幕共享在网银页面转账验证，您会？",
                                    options: [
                                      "加微信号开展屏幕内向导操作，快速领取双倍退款", 
                                      "坚决无视并关闭，所有引导‘开启视频共享网银’的一律是诈骗", 
                                      "输入对方报备的防伪验证码进行退款资产核销"
                                    ],
                                    correctIndex: 1,
                                    explanation: "💡 专家警示：凡是涉及到‘多倍退保、共享屏幕演示网银’的网络电话或微信，一律是不法分子诱骗动态验证密码的操作木马！"
                                  },
                                  {
                                    question: "某线上金融专区有‘内幕老师’极力推介一款收益率12%且由国外保本全能型基金托底的民间投机产品，您怎么操作？",
                                    options: [
                                      "用不影响生活的零钱投入玩一两手看看分利情况", 
                                      "这是典型的特大资金盘和庞氏骗局，拒绝并立马退群屏蔽", 
                                      "拉近家里长辈和小伙伴入群，获取邀请推广返佣"
                                    ],
                                    correctIndex: 1,
                                    explanation: "💡 专家警示：凡是虚报宣称高收益、零门槛没有金融许可、并且带有拉客推荐分拥的民间理财，属于非法集资圈套！"
                                  }
                                ];
                                const curQ = questions[quizCurrentQuestion];
                                return (
                                  <div className={`p-4 flex-1 flex flex-col justify-between border rounded-2xl ${
                                    theme === 'dark' ? 'bg-neutral-900/40 border-neutral-800' : 'bg-white/60 border-slate-200'
                                  }`}>
                                    {/* Question progress */}
                                    <div className="flex flex-col gap-1.5">
                                      <div className="flex items-center justify-between">
                                        <span className="text-[9px] bg-[#2563EB]/10 text-[#2563EB] border border-[#2563EB]/25 px-2 py-0.5 rounded-full font-bold font-mono">
                                          QUESTION 0{quizCurrentQuestion + 1} / 02
                                        </span>
                                        <span className={`text-[9px] font-mono font-bold ${quizScore === 2 ? 'text-emerald-500' : 'text-zinc-500'}`}>
                                          IMMUNITY RATE: {quizScore === 1 ? '50%' : quizScore === 2 ? '100%' : '0%'}
                                        </span>
                                      </div>
                                      <h4 className={`text-xs font-semibold leading-relaxed ${theme === 'dark' ? 'text-zinc-100' : 'text-slate-800'}`}>
                                        {curQ.question}
                                      </h4>
                                    </div>

                                    {/* Quiz Option Panels */}
                                    <div className="flex flex-col gap-1.5 my-2">
                                      {curQ.options.map((opt, optIdx) => {
                                        const isMySelect = quizSelectedOption === optIdx;
                                        return (
                                          <button
                                            key={optIdx}
                                            disabled={quizSelectedOption !== null}
                                            onClick={() => {
                                              setQuizSelectedOption(optIdx);
                                              if (optIdx === curQ.correctIndex) {
                                                setQuizScore(prev => prev + 1);
                                              }
                                            }}
                                            className={`p-2 rounded-xl border text-left text-[9.5px] transition-all cursor-pointer ${
                                              quizSelectedOption === null
                                                ? theme === 'dark'
                                                  ? 'bg-neutral-950/20 border-neutral-800 hover:border-zinc-500'
                                                  : 'bg-white/50 border-slate-200 hover:border-zinc-400'
                                                : optIdx === curQ.correctIndex
                                                  ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500 font-medium scale-[1.01]'
                                                  : isMySelect
                                                    ? 'bg-red-500/10 border-red-500/50 text-red-500 font-medium'
                                                    : 'opacity-40 border-transparent'
                                            }`}
                                          >
                                            <div className="flex items-center gap-1.5">
                                              <span className="font-mono font-semibold">{optIdx === 0 ? 'A' : optIdx === 1 ? 'B' : 'C'}.</span>
                                              <span>{opt}</span>
                                            </div>
                                          </button>
                                        );
                                      })}
                                    </div>

                                    {/* Explanations text if selection is verified */}
                                    <div className="flex flex-col gap-1">
                                      {quizSelectedOption !== null && (
                                        <p className="text-[9px] leading-relaxed text-[#2563EB] bg-[#2563EB]/5 p-2 rounded-xl border border-[#2563EB]/15">
                                          {curQ.explanation}
                                        </p>
                                      )}

                                      <div className="flex justify-end mt-1.5">
                                        {quizSelectedOption !== null && (
                                          <button
                                            onClick={() => {
                                              if (quizCurrentQuestion === 1) {
                                                setQuizFinished(true);
                                              } else {
                                                setQuizCurrentQuestion(1);
                                                setQuizSelectedOption(null);
                                              }
                                            }}
                                            className="bg-[#2563EB] hover:bg-blue-600 px-4 py-1 text-[9.5px] text-white rounded-full font-bold select-none cursor-pointer hover:scale-105 active:scale-95 transition-all"
                                          >
                                            {quizCurrentQuestion === 1 ? "查看测评报告" : "下一题"}
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                );
                              })()
                            ) : (
                              /* Quiz completion success reports */
                              <div className={`p-5 flex-1 flex flex-col justify-between items-center border rounded-2xl text-center relative ${
                                theme === 'dark' ? 'bg-neutral-900/40 border-neutral-800' : 'bg-white/60 border-slate-200'
                              }`}>
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-amber-500 rounded-t-2xl" />
                                <div className="my-auto flex flex-col items-center gap-2">
                                  <CheckCircle size={32} className="text-emerald-500 animate-bounce" />
                                  <h4 className={`text-sm font-bold ${theme === 'dark' ? 'text-zinc-100' : 'text-slate-800'}`}>
                                    恭喜！防诈芯片激活检测成功
                                  </h4>
                                  <p className="text-xs text-zinc-500">
                                    测评成绩：<strong className="text-emerald-500 text-lg font-mono font-bold">{quizScore === 2 ? '100' : quizScore === 1 ? '50' : '0'}分</strong>
                                  </p>
                                  <p className={`text-[10px] max-w-[280px] leading-relaxed ${theme === 'dark' ? 'text-zinc-400' : 'text-slate-600'}`}>
                                    {quizScore === 2 
                                      ? "🎖️ 反诈至尊卫士：您防波诈骗感知异常灵敏，几乎免疫一切屏幕分享与虚假高利陷阱！" 
                                      : "🔰 安全防御仍需加固：切记绝对不可泄露短信验证码，走正规牌照理财专区。"}
                                  </p>
                                </div>

                                <button
                                  onClick={() => {
                                    setQuizCurrentQuestion(0);
                                    setQuizSelectedOption(null);
                                    setQuizScore(0);
                                    setQuizFinished(false);
                                  }}
                                  className="border border-[#2563EB] hover:bg-[#2563EB]/10 text-[#2563EB] px-4 py-1 text-[9.5px] rounded-full font-semibold cursor-pointer transition-all"
                                >
                                  重新测评
                                </button>
                              </div>
                            )}
                          </motion.div>
                        ) : (
                          /* SUB-PAGE 3: CASES RETRO SPECTIVE (消保案例解读) */
                          <motion.div 
                            key="cases"
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.35 }}
                            className="w-full h-full flex flex-col gap-3.5 min-h-0 text-left"
                          >
                            <div className="flex flex-col">
                              <span className="text-[9px] text-[#D97706] font-bold font-mono tracking-wider bg-[#D97706]/5 border border-[#D97706]/10 px-2 py-0.5 rounded-full self-start">
                                03 / 经典剧本解构
                              </span>
                              <p className={`text-[11px] mt-1 ${theme === 'dark' ? 'text-neutral-400' : 'text-slate-500'}`}>
                                精选市民常见遭遇剧本进行“欺诈行为解剖”，提高金融实操抗性。
                              </p>
                            </div>

                            <div className="flex-1 min-h-0 flex gap-3">
                              {/* Left navigation switches */}
                              <div className="w-[125px] flex flex-col gap-1.5 shrink-0">
                                {[
                                  { title: "假冒客服退款", icon: "📦" },
                                  { title: "非法集资庞氏", icon: "📈" },
                                  { title: "AI声色换脸", icon: "👤" }
                                ].map((c, cIdx) => (
                                  <button
                                    key={cIdx}
                                    onClick={() => {
                                      setActiveCaseIndex(cIdx);
                                      setSelectedCaseTab('scam');
                                    }}
                                    className={`p-2 rounded-xl border text-left text-[9.5px] font-medium transition-all cursor-pointer ${
                                      activeCaseIndex === cIdx
                                        ? 'border-amber-500 bg-amber-500/5 text-amber-500 scale-[1.01]'
                                        : theme === 'dark'
                                          ? 'border-neutral-800/80 bg-neutral-900/20 text-zinc-400 hover:border-neutral-700/60'
                                          : 'border-slate-200 bg-slate-50/10 text-slate-600 hover:border-slate-300'
                                    }`}
                                  >
                                    <div className="flex items-center gap-1.5">
                                      <span>{c.icon}</span>
                                      <span className="truncate">{c.title}</span>
                                    </div>
                                  </button>
                                ))}
                              </div>

                              {/* Right detailed comparison container */}
                              {(() => {
                                const listCases = [
                                  {
                                    title: "冒充电商平台订单失效与视频会议骗局",
                                    scam: "假冒退款主管，声称商品存在化学超标要求赔付。说服受害人开启屏幕共享，在受害人手机暗中获取动态验证密码，登录网银盗刷资金。",
                                    defense: "凡是退款订单请登录原APP窗口寻找正规客服确定。官方从来不存在微信和QQ向受害者协助屏幕共享及核验敏感动态密码的情景。"
                                  },
                                  {
                                    title: "虚构国投基金与特大庞氏利诱集资",
                                    scam: "借助碳中和或数字收藏凭证等夸大说辞，利用民间炒作专家保证“每日分润2%、保本返本”，诱骗高额入金后关闭网站套现卷款。",
                                    defense: "凡宣讲无风险、高利、带有拉代理获取二级推广抽成返佣的理财，多属非法资金盘。理财前须认清有无银行及监管牌照许可。"
                                  },
                                  {
                                    title: "深度伪造（AI）换脸与生动拟音假冒借钱",
                                    scam: "利用视频或音频采集技术克隆肖像、声音，在临时通讯中虚拟成领导或至亲，虚构紧急就医借贷情节诱导半小时内闪电向外汇款。",
                                    defense: "对任何突然索要财务汇款的微信、视频电话，切记在汇款一秒前建立辅助验证防线。回拨固定私人固定电话以反复进行物理身份核实。"
                                  }
                                ][activeCaseIndex];
                                return (
                                  <div className={`flex-1 p-3.5 flex flex-col border rounded-xl relative ${
                                    theme === 'dark' ? 'bg-neutral-900/40 border-neutral-800' : 'bg-white/60 border-slate-200'
                                  }`}>
                                    <h4 className={`text-[10px] font-bold pb-2 border-b ${theme === 'dark' ? 'border-neutral-800 text-zinc-100' : 'border-slate-100 text-slate-800'}`}>
                                      {listCases.title}
                                    </h4>

                                    {/* Sub segments selector switcher with styled pills */}
                                    <div className="flex bg-neutral-950/10 p-0.5 rounded-lg my-2.5 relative">
                                      <button 
                                        onClick={() => setSelectedCaseTab('scam')}
                                        className={`flex-1 flex items-center justify-center gap-1 py-1 rounded-md text-[9px] font-bold transition-all cursor-pointer select-none ${
                                          selectedCaseTab === 'scam' 
                                            ? 'bg-red-500/10 text-red-500 shadow-sm border border-red-500/20' 
                                            : 'text-zinc-500 hover:text-zinc-400'
                                        }`}
                                      >
                                        <AlertTriangle size={10} />
                                        曝光欺诈手法
                                      </button>
                                      <button 
                                        onClick={() => setSelectedCaseTab('defense')}
                                        className={`flex-1 flex items-center justify-center gap-1 py-1 rounded-md text-[9px] font-bold transition-all cursor-pointer select-none ${
                                          selectedCaseTab === 'defense' 
                                            ? 'bg-emerald-500/10 text-emerald-500 shadow-sm border border-emerald-500/20' 
                                            : 'text-zinc-500 hover:text-zinc-400'
                                        }`}
                                      >
                                        <CheckCircle size={10} />
                                        消保专家拆招
                                      </button>
                                    </div>

                                    {/* Tabs detail displays */}
                                    <div className="flex-1 min-h-0 overflow-y-auto">
                                      <AnimatePresence mode="wait">
                                        {selectedCaseTab === 'scam' ? (
                                          <motion.div
                                            key="scam"
                                            initial={{ opacity: 0, x: -6 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 6 }}
                                            className="text-[9.5px] leading-relaxed text-red-500 bg-red-500/5 p-3 rounded-xl border border-red-500/10"
                                          >
                                            <p className="font-bold mb-1">⚠️ 欺诈套理解剖：</p>
                                            <p className={`${theme === 'dark' ? 'text-zinc-300' : 'text-slate-600'}`}>{listCases.scam}</p>
                                          </motion.div>
                                        ) : (
                                          <motion.div
                                            key="defense"
                                            initial={{ opacity: 0, x: 6 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -6 }}
                                            className="text-[9.5px] leading-relaxed text-emerald-500 bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/10"
                                          >
                                            <p className="font-bold mb-1">🛡️ 解击安全方案：</p>
                                            <p className={`${theme === 'dark' ? 'text-zinc-300' : 'text-slate-600'}`}>{listCases.defense}</p>
                                          </motion.div>
                                        )}
                                      </AnimatePresence>
                                    </div>
                                  </div>
                                );
                              })()}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* IP Interactive Quiz Modal Overlay */}
                  <AnimatePresence>
                    {isIpQuizOpen && (
                      <motion.div
                        initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                        animate={{ opacity: 1, backdropFilter: 'blur(12px)' }}
                        exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                        className="absolute -inset-10 z-[120] flex items-center justify-center p-8 bg-black/40"
                        onClick={() => {
                          setIsIpQuizOpen(false);
                          setTimeout(() => {
                            setIpQuizStage('greeting');
                            setIpQuizCurrentQ(0);
                            setIpQuizSelectedOpt(null);
                          }, 300);
                        }}
                      >
                        <motion.div
                          initial={{ scale: 0.95, y: 20 }}
                          animate={{ scale: 1, y: 0 }}
                          exit={{ scale: 0.95, y: 20 }}
                          onClick={(e) => e.stopPropagation()}
                          className={`w-full max-w-[560px] rounded-3xl border shadow-[0_32px_100px_rgba(0,0,0,0.3)] flex flex-col overflow-hidden relative ${
                            theme === 'dark' ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-slate-200'
                          }`}
                        >
                          {/* Top Red Bar */}
                          <div className="h-1.5 w-full bg-gradient-to-r from-red-600 via-[#E30013] to-orange-500" />
                          
                          {/* Close button */}
                          <button
                            onClick={() => {
                              setIsIpQuizOpen(false);
                              setTimeout(() => {
                                setIpQuizStage('greeting');
                                setIpQuizCurrentQ(0);
                                setIpQuizSelectedOpt(null);
                              }, 300);
                            }}
                            className={`absolute top-4 right-4 z-10 p-2 rounded-full transition-colors ${theme === 'dark' ? 'hover:bg-neutral-800 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'}`}
                          >
                            <X size={18} />
                          </button>

                          <div className="p-8">
                            <AnimatePresence mode="wait">
                              {ipQuizStage === 'greeting' && (
                                <motion.div
                                  key="greeting"
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0, x: 20 }}
                                  className="flex flex-col items-center text-center gap-6"
                                >
                                  <div className="w-24 h-24 rounded-full overflow-hidden bg-red-100 border-4 border-white shadow-lg relative shrink-0">
                                    <img 
                                      src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/IP-%E6%B6%88%E4%BF%9D.png" 
                                      alt="江潮儿" 
                                      className="w-full h-full object-cover scale-[1.6] transform translate-y-3"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#E30013]/20 to-transparent pointer-events-none" />
                                  </div>
                                  <div>
                                    <h3 className={`text-xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                                      您好，我是消保官江潮儿！
                                    </h3>
                                    <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                                      想试试您的防骗眼力吗？完成挑战，带走您的专属荣誉卡。
                                    </p>
                                  </div>
                                  <button
                                    onClick={() => setIpQuizStage('quiz')}
                                    className="bg-[#E30013] hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold shadow-[0_8px_20px_rgba(227,0,19,0.3)] transition-all hover:scale-105 active:scale-95 mt-2"
                                  >
                                    来吧，接受挑战！
                                  </button>
                                </motion.div>
                              )}

                              {ipQuizStage === 'quiz' && (
                                <motion.div
                                  key="quiz"
                                  initial={{ opacity: 0, x: 20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0, x: -20 }}
                                  className="flex flex-col gap-6"
                                >
                                  <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 rounded-full overflow-hidden bg-red-100 border-2 border-white shadow-sm shrink-0">
                                      <img 
                                        src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/IP-%E6%B6%88%E4%BF%9D.png" 
                                        alt="江潮儿" 
                                        className="w-full h-full object-cover scale-150 transform translate-y-1"
                                      />
                                    </div>
                                    <div className="flex-1 flex flex-col">
                                      <span className="text-[10px] font-bold text-[#E30013] tracking-widest font-mono mb-1 bg-[#E30013]/10 self-start px-2 py-0.5 rounded-full">
                                        防骗眼力挑战 {ipQuizCurrentQ + 1}/3
                                      </span>
                                    </div>
                                  </div>
                                  
                                  {/* Q UI to look like an SMS or dialogue */}
                                  <div className={`p-5 rounded-2xl rounded-tl-sm relative shadow-sm border ${
                                    theme === 'dark' ? 'bg-neutral-800/80 border-neutral-700 text-white' : 'bg-[#F2F2F7] border-slate-200 text-slate-800'
                                  }`}>
                                    <p className="text-sm font-medium leading-relaxed">
                                      {ipQuizQuestions[ipQuizCurrentQ].question}
                                    </p>
                                  </div>

                                  <div className="flex flex-col gap-3">
                                    {ipQuizQuestions[ipQuizCurrentQ].options.map((opt, idx) => (
                                      <button
                                        key={idx}
                                        onClick={() => {
                                          setIpQuizSelectedOpt(idx);
                                          setIpQuizStage('feedback');
                                        }}
                                        className={`p-4 rounded-xl border text-left text-sm font-medium transition-all group ${
                                          theme === 'dark'
                                            ? 'bg-neutral-900 border-neutral-800 hover:border-neutral-500 hover:bg-neutral-800 text-zinc-300'
                                            : 'bg-white border-slate-200 hover:border-[#E30013]/50 hover:bg-red-50 text-slate-700'
                                        }`}
                                      >
                                        <div className="flex items-center gap-3">
                                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-mono transition-colors shrink-0 ${
                                            theme === 'dark' ? 'bg-neutral-800 group-hover:bg-neutral-700' : 'bg-slate-100 group-hover:bg-[#E30013]/10 group-hover:text-[#E30013]'
                                          }`}>
                                            {String.fromCharCode(65 + idx)}
                                          </div>
                                          <span>{opt.text}</span>
                                        </div>
                                      </button>
                                    ))}
                                  </div>
                                </motion.div>
                              )}

                              {ipQuizStage === 'feedback' && ipQuizSelectedOpt !== null && (
                                (() => {
                                  let currentQ = ipQuizQuestions[ipQuizCurrentQ];
                                  let selected = currentQ.options[ipQuizSelectedOpt];
                                  return (
                                    <motion.div
                                      key="feedback"
                                      initial={{ opacity: 0, scale: 0.95 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      exit={{ opacity: 0, scale: 0.95 }}
                                      className="flex flex-col gap-6"
                                    >
                                      {/* User's choice repeated */}
                                      <div className={`p-4 rounded-xl border text-left text-sm font-medium ${
                                        selected.isCorrect 
                                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800/50' 
                                        : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800/50'
                                      }`}>
                                        <span className="font-bold opacity-60 text-xs mr-2 border-r border-current pr-2">您的选择</span>
                                        {selected.text}
                                      </div>

                                      {/* IP feedback */}
                                      <div className="flex flex-col items-center text-center gap-3 mt-2">
                                        <div className={`w-16 h-16 rounded-full overflow-hidden border-2 shadow-inner bg-white shrink-0 ${
                                          selected.isCorrect ? 'border-emerald-500' : 'border-red-500'
                                        }`}>
                                          <img 
                                            src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/IP-%E6%B6%88%E4%BF%9D.png" 
                                            alt="江潮儿" 
                                            className="w-full h-full object-cover scale-[1.6] transform translate-y-2"
                                            referrerPolicy="no-referrer"
                                          />
                                        </div>
                                        <p className={`text-base font-bold leading-relaxed px-4 ${
                                          theme === 'dark' ? 'text-zinc-200' : 'text-slate-800'
                                        }`}>
                                          {selected.feedback}
                                        </p>
                                      </div>

                                      {/* Action Button */}
                                      <div className="flex justify-center mt-4">
                                        {selected.isCorrect ? (
                                          <button
                                            onClick={() => {
                                              if (ipQuizCurrentQ < 2) {
                                                setIpQuizCurrentQ(prev => prev + 1);
                                                setIpQuizSelectedOpt(null);
                                                setIpQuizStage('quiz');
                                              } else {
                                                setIpQuizStage('success');
                                              }
                                            }}
                                            className="bg-[#E30013] hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold shadow-[0_4px_14px_rgba(227,0,19,0.3)] transition-all hover:scale-105 active:scale-95"
                                          >
                                            {ipQuizCurrentQ < 2 ? "下一题" : "领取荣誉卡"}
                                          </button>
                                        ) : (
                                          <button
                                            onClick={() => {
                                              setIpQuizSelectedOpt(null);
                                              setIpQuizStage('quiz');
                                            }}
                                            className={`px-8 py-3 rounded-full font-bold transition-all hover:scale-105 active:scale-95 border ${
                                              theme === 'dark' ? 'bg-neutral-800 border-neutral-700 text-white hover:bg-neutral-700' : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
                                            }`}
                                          >
                                            重新选择
                                          </button>
                                        )}
                                      </div>
                                    </motion.div>
                                  );
                                })()
                              )}

                              {ipQuizStage === 'success' && (
                                <motion.div
                                  key="success"
                                  initial={{ opacity: 0, scale: 0.9 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  className="flex flex-col items-center gap-6"
                                >
                                  {/* Certificate Card */}
                                  <div className={`w-full p-6 rounded-2xl border shadow-xl flex flex-col items-center text-center relative overflow-hidden ${
                                    theme === 'dark' ? 'bg-gradient-to-b from-neutral-800 to-neutral-900 border-amber-500/30' : 'bg-gradient-to-b from-amber-50 to-white border-amber-200'
                                  }`}>
                                    {/* background elements */}
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
                                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-red-400/10 rounded-full blur-3xl pointer-events-none" />
                                    
                                    <Medal size={48} className="text-amber-500 mb-2 drop-shadow-md" />
                                    <h4 className={`text-2xl font-bold tracking-tight mb-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                                      防骗达人
                                    </h4>
                                    <p className={`text-sm font-medium mb-6 ${theme === 'dark' ? 'text-amber-500/80' : 'text-amber-600'}`}>
                                      连续答对3题，成功识破骗局套路！
                                    </p>
                                    
                                    <div className="flex w-full items-center justify-between border-t border-dashed pt-5 border-amber-500/20">
                                      <div className="flex flex-col text-left">
                                        <span className={`text-[10px] font-mono tracking-widest uppercase mb-1 ${theme === 'dark' ? 'text-neutral-500' : 'text-slate-400'}`}>
                                          OFFICIAL CERTIFICATION
                                        </span>
                                        <p className={`text-xs font-bold ${theme === 'dark' ? 'text-neutral-300' : 'text-slate-700'}`}>
                                          颁发机构：工商银行杭州江城支行
                                        </p>
                                      </div>
                                      <div className="p-1.5 bg-white rounded-lg shadow-sm">
                                        <QrCode size={40} className="text-slate-800" />
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-4 w-full mt-2">
                                    <button
                                      onClick={() => {
                                        setIsIpQuizOpen(false);
                                        setTimeout(() => {
                                          setIpQuizStage('greeting');
                                          setIpQuizCurrentQ(0);
                                          setIpQuizSelectedOpt(null);
                                        }, 300);
                                      }}
                                      className={`flex-1 py-3 rounded-full font-bold transition-all text-sm border hover:scale-105 active:scale-95 ${
                                        theme === 'dark' ? 'bg-neutral-800 border-neutral-700 text-white hover:bg-neutral-700' : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                                      }`}
                                    >
                                      完成
                                    </button>
                                    <button
                                      className="flex-1 bg-[#E30013] hover:bg-red-700 text-white py-3 border border-red-600 rounded-full font-bold shadow-[0_4px_14px_rgba(227,0,19,0.3)] transition-all hover:scale-105 active:scale-95 text-sm"
                                    >
                                      保存/分享荣誉卡
                                    </button>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : selectedSubPage === 'loans' ? (
                <div className={`flex-1 w-full flex flex-col h-full overflow-hidden text-left p-8 relative transition-all duration-300 ${
                  theme === 'dark' ? 'bg-[#08080a] text-zinc-100' : 'bg-white text-slate-800'
                }`} id="loans-interactive-subpage">
                  {/* Subtle Background Glow Elements */}
                  <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-[#E30013]/5 rounded-full blur-[120px] pointer-events-none" />
                  <div className="absolute bottom-[-50px] right-[-50px] w-80 h-80 bg-zinc-400/5 rounded-full blur-[100px] pointer-events-none" />

                  {/* Header/Title Area */}
                  <div className="flex items-center justify-between mb-5 z-10 shrink-0 relative">
                    <div className="flex flex-col text-left">
                      <h2 className={`text-2xl font-light tracking-tight leading-none mb-1.5 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                        普惠金融
                      </h2>
                      <p className="text-[10px] tracking-[0.15em] uppercase font-semibold leading-none font-mono text-[#E30013]">
                        AI INCLUSIVE FINANCE / 场景通达
                      </p>
                    </div>
                    
                    {/* Back Button with Silvery Border Glow */}
                    <BorderGlow
                      glowColor={theme === 'dark' ? "0 0 92" : "0 0 15"}
                      backgroundColor={theme === 'dark' ? "rgba(15, 15, 18, 0.8)" : "rgba(255, 255, 255, 0.95)"}
                      borderRadius={9999}
                      colors={theme === 'dark' ? ["#ffffff", "#71717a", "#ffffff"] : ["#09090b", "#71717a", "#09090b"]}
                      glowIntensity={0.6}
                      className="hover:scale-105 active:scale-95 transition-transform duration-300 shadow-lg cursor-pointer"
                    >
                      <button 
                        onClick={() => setSelectedSubPage(null)}
                        className={`flex items-center gap-2 px-4 py-2 bg-transparent outline-none border-0 cursor-pointer select-none ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}
                      >
                        <span className="w-1.5 h-1.5 bg-[#E30013] rounded-full animate-ping" />
                        <span className="text-[10px] font-bold uppercase tracking-widest font-mono">返回大厅</span>
                      </button>
                    </BorderGlow>
                  </div>

                  {/* Left Side Menu & Right Side content panel */}
                  <div className="flex-1 w-full flex gap-6 min-h-0 pb-2 relative z-10">
                    
                    {/* Left Menu Panel */}
                    <div className="w-1/4 shrink-0 flex flex-col h-full">
                      
                      {/* Scenes Selector Container */}
                      <div className={`p-5 rounded-2xl border flex flex-col h-full justify-start ${
                        theme === 'dark' ? 'border-zinc-900 bg-[#0c0c0e]/90' : 'border-slate-200/60 bg-slate-50/50'
                      }`}>
                        
                        <div className="flex flex-col gap-5 pt-3">
                          {/* 购车 Tab Button Option */}
                          <BorderGlow
                            glowColor="43 83 60"
                            backgroundColor="linear-gradient(135deg, #100e0a 0%, #1f1a10 50%, #2e2617 100%)"
                            borderRadius={18}
                            colors={['#D4AF37', '#FFDF73', '#AA771C']}
                            glowIntensity={0.9}
                            className="w-[77%] aspect-square mx-auto transition-transform duration-300 hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
                          >
                            <button
                              onClick={() => setActiveLoanTab('car')}
                              className="w-full h-full flex flex-col justify-between p-5 bg-transparent border-0 outline-none text-left cursor-pointer"
                            >
                              {/* Top part: Icon Container with dark gold accent */}
                              <div className={`p-2.5 rounded-xl transition-colors duration-300 w-fit ${
                                activeLoanTab === 'car'
                                  ? 'bg-[#D4AF37]/20 text-[#FFDF73]'
                                  : 'bg-zinc-800/60 text-zinc-400'
                              }`}>
                                <svg className="w-[18px] h-[18px] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                                  <rect x="2" y="10" width="20" height="8" rx="2" />
                                  <circle cx="7" cy="18" r="2" />
                                  <circle cx="17" cy="18" r="2" />
                                  <path d="M4 10l2-6h12l2 6" />
                                </svg>
                              </div>

                              {/* Bottom part: Label & Sub-Label in readable gold-tinted shades */}
                              <div className="flex flex-col gap-1 w-full">
                                <div className="flex items-center justify-between w-full">
                                  <span className="text-[11px] font-black tracking-tight leading-snug text-[#ffeaad]">
                                    智能购车新干线
                                  </span>
                                  {activeLoanTab === 'car' && (
                                    <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse" />
                                  )}
                                </div>
                                <span className="text-[8.5px] font-mono tracking-wider font-semibold uppercase leading-none text-[#d4af37]/90">
                                  Auto Finance
                                </span>
                              </div>
                            </button>
                          </BorderGlow>

                          {/* 购房 Tab Button Option */}
                          <BorderGlow
                            glowColor="45 40 70"
                            backgroundColor="linear-gradient(135deg, #ffffff 0%, #faf9f5 50%, #f0ede4 100%)"
                            borderRadius={18}
                            colors={['#AA771C', '#E5D3B3', '#D2B48C']}
                            glowIntensity={0.8}
                            className="w-[77%] aspect-square mx-auto transition-transform duration-300 hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
                          >
                            <button
                              onClick={() => setActiveLoanTab('home')}
                              className="w-full h-full flex flex-col justify-between p-5 bg-transparent border-0 outline-none text-left cursor-pointer"
                            >
                              {/* Top part: Icon Container with gold accent */}
                              <div className={`p-2.5 rounded-xl transition-colors duration-300 w-fit ${
                                activeLoanTab === 'home'
                                  ? 'bg-[#AA771C]/15 text-[#AA771C]'
                                  : 'bg-slate-200/50 text-slate-500'
                              }`}>
                                <svg className="w-[18px] h-[18px] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                </svg>
                              </div>

                              {/* Bottom part: Label & Sub-Label with accessible dark golden text */}
                              <div className="flex flex-col gap-1 w-full">
                                <div className="flex items-center justify-between w-full">
                                  <span className="text-[11px] font-black tracking-tight leading-snug text-[#4a3d2c]">
                                    智能安居好梦圆
                                  </span>
                                  {activeLoanTab === 'home' && (
                                    <span className="w-1.5 h-1.5 bg-[#AA771C] rounded-full animate-pulse" />
                                  )}
                                </div>
                                <span className="text-[8.5px] font-mono tracking-wider font-semibold uppercase leading-none text-[#8c6f45]">
                                  Home Mortgage
                                </span>
                              </div>
                            </button>
                          </BorderGlow>
                        </div>
                      </div>


                    </div>

                    {/* Right Side Content Panel */}
                    <div className="flex-1 min-w-0 flex flex-col h-full gap-4">
                      {activeLoanTab === 'car' ? (
                        /* CAR PURCHASE PANEL */
                        <div className="flex-1 flex flex-col gap-4 h-full min-h-0">
                          {/* Top Main Image Display Frame - Card with Silvery border line and rich overlay in fixed 2:1 ratio */}
                          <BorderGlow
                            glowColor={theme === 'dark' ? "0 0 92" : "0 0 20"}
                            backgroundColor={theme === 'dark' ? "#060608" : "#ffffff"}
                            borderRadius={24}
                            colors={theme === 'dark' ? ["#ffffff", "#52525b", "#ffffff"] : ["#09090b", "#cbd5e1", "#09090b"]}
                            glowIntensity={0.5}
                            className="w-full aspect-[2/1] flex flex-col relative shadow-2xl shrink-0"
                          >
                            <div className="absolute inset-0 w-full h-full overflow-hidden rounded-[24px]">
                              <AnimatePresence mode="wait">
                                <motion.div
                                  key={selectedCarOption}
                                  initial={{ opacity: 0, scale: 0.985 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.985 }}
                                  transition={{ duration: 0.2 }}
                                  className="absolute inset-0 w-full h-full"
                                >
                                  {/* Background Image */}
                                  <img
                                    src={
                                      selectedCarOption === 0
                                        ? "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%AD%E8%BD%A61.png"
                                        : selectedCarOption === 1
                                        ? "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%AD%E8%BD%A62.png"
                                        : selectedCarOption === 2
                                        ? "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%AD%E8%BD%A63.png"
                                        : "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%AD%E8%BD%A64.png"
                                    }
                                    alt="智能购车"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover select-none pointer-events-none transition-all duration-300"
                                  />
                                </motion.div>
                              </AnimatePresence>
                            </div>
                          </BorderGlow>

                          {/* Bottom Buttons: Four Options with Silver Border Glow and Red Click State */}
                          <div className="grid grid-cols-4 gap-3 shrink-0">
                            {CAR_LOAN_OPTIONS.map((opt, idx) => {
                              const isSelected = selectedCarOption === idx;
                              return (
                                <BorderGlow
                                  key={opt.id}
                                  glowColor={isSelected ? "359 100 50" : theme === 'dark' ? "0 0 85" : "0 0 15"}
                                  backgroundColor={isSelected ? "rgba(227, 0, 19, 0.08)" : theme === 'dark' ? "rgba(10, 10, 12, 0.8)" : "rgba(255, 255, 255, 0.9)"}
                                  borderRadius={9999}
                                  colors={isSelected ? ["#E30013", "#fda4af", "#E30013"] : theme === 'dark' ? ["#e4e4e7", "#52525b", "#e4e4e7"] : ["#09090b", "#cbd5e1", "#09090b"]}
                                  glowIntensity={isSelected ? 1.0 : 0.3}
                                  className="transition-transform duration-300 hover:scale-[1.04] active:scale-[0.96] shadow-md cursor-pointer rounded-full"
                                >
                                  <button
                                    onClick={() => setSelectedCarOption(idx)}
                                    className="w-full py-3 px-4 flex items-center justify-center gap-2 bg-transparent border-0 outline-none cursor-pointer relative overflow-hidden"
                                    id={`car-option-btn-${opt.id}`}
                                  >
                                    <span className={`text-[10px] font-black font-mono tracking-wider leading-none shrink-0 ${
                                      isSelected ? 'text-[#E30013]' : 'text-zinc-500'
                                    }`}>
                                      0{idx + 1}
                                    </span>
                                    <span className={`text-[11px] font-black tracking-tight transition-all leading-none ${
                                      theme === 'dark'
                                        ? isSelected ? 'text-white' : 'text-zinc-400'
                                        : 'text-slate-900 group-hover:text-black'
                                    }`}>
                                      {opt.label}
                                    </span>
                                    {isSelected && (
                                      <span className="flex h-1.5 w-1.5 shrink-0 relative animate-pulse">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E30013] opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#E30515]"></span>
                                      </span>
                                    )}
                                  </button>
                                </BorderGlow>
                              );
                            })}
                          </div>
                        </div>
                      ) : (
                        /* HOME PURCHASE PANEL */
                        <div className="flex-1 flex flex-col gap-4 h-full min-h-0">
                          {/* Top Main Image Display Frame - Card with Silvery border line and rich overlay in fixed 2:1 ratio */}
                          <BorderGlow
                            glowColor={theme === 'dark' ? "0 0 92" : "0 0 20"}
                            backgroundColor={theme === 'dark' ? "#060608" : "#ffffff"}
                            borderRadius={24}
                            colors={theme === 'dark' ? ["#ffffff", "#52525b", "#ffffff"] : ["#09090b", "#cbd5e1", "#09090b"]}
                            glowIntensity={0.5}
                            className="w-full aspect-[2/1] flex flex-col relative shadow-2xl shrink-0"
                          >
                            <div className="absolute inset-0 w-full h-full overflow-hidden rounded-[24px]">
                              <AnimatePresence mode="wait">
                                <motion.div
                                  key={selectedHomeOption}
                                  initial={{ opacity: 0, scale: 0.985 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.985 }}
                                  transition={{ duration: 0.2 }}
                                  className="absolute inset-0 w-full h-full"
                                >
                                  {/* Background Image */}
                                  <img
                                    src={
                                      selectedHomeOption === 0
                                        ? "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%AD%E6%88%BF1.png"
                                        : selectedHomeOption === 1
                                        ? "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%AD%E6%88%BF2.png"
                                        : selectedHomeOption === 2
                                        ? "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%AD%E6%88%BF3.png"
                                        : "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%AD%E6%88%BF4.png"
                                    }
                                    alt="智能安居"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover select-none pointer-events-none transition-all duration-300"
                                  />
                                </motion.div>
                              </AnimatePresence>
                            </div>
                          </BorderGlow>

                          {/* Bottom Buttons: Four Options with Silver Border Glow and Red Click State */}
                          <div className="grid grid-cols-4 gap-3 shrink-0">
                            {HOME_LOAN_OPTIONS.map((opt, idx) => {
                              const isSelected = selectedHomeOption === idx;
                              return (
                                <BorderGlow
                                  key={opt.id}
                                  glowColor={isSelected ? "359 100 50" : theme === 'dark' ? "0 0 85" : "0 0 15"}
                                  backgroundColor={isSelected ? "rgba(227, 0, 19, 0.08)" : theme === 'dark' ? "rgba(10, 10, 12, 0.8)" : "rgba(255, 255, 255, 0.9)"}
                                  borderRadius={9999}
                                  colors={isSelected ? ["#E30013", "#fda4af", "#E30013"] : theme === 'dark' ? ["#e4e4e7", "#52525b", "#e4e4e7"] : ["#09090b", "#cbd5e1", "#09090b"]}
                                  glowIntensity={isSelected ? 1.0 : 0.3}
                                  className="transition-transform duration-300 hover:scale-[1.04] active:scale-[0.96] shadow-md cursor-pointer rounded-full"
                                >
                                  <button
                                    onClick={() => setSelectedHomeOption(idx)}
                                    className="w-full py-3 px-4 flex items-center justify-center gap-2 bg-transparent border-0 outline-none cursor-pointer relative overflow-hidden"
                                    id={`home-option-btn-${opt.id}`}
                                  >
                                    <span className={`text-[10px] font-black font-mono tracking-wider leading-none shrink-0 ${
                                      isSelected ? 'text-[#E30013]' : 'text-zinc-500'
                                    }`}>
                                      0{idx + 1}
                                    </span>
                                    <span className={`text-[11px] font-black tracking-tight transition-all leading-none ${
                                      theme === 'dark'
                                        ? isSelected ? 'text-white' : 'text-zinc-400'
                                        : 'text-slate-900 hover:text-black'
                                    }`}>
                                      {opt.label}
                                    </span>
                                    {isSelected && (
                                      <span className="flex h-1.5 w-1.5 shrink-0 relative animate-pulse">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E30013] opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#E30515]"></span>
                                      </span>
                                    )}
                                  </button>
                                </BorderGlow>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : selectedSubPage === 'alliance_link' ? (
                <div className="flex-1 w-full flex flex-col h-full items-center justify-start pb-6">
                  {/* Back button */}
                  <div className="w-full flex items-center mb-6 z-10 shrink-0">
                    <button 
                      onClick={() => setSelectedSubPage('alliance')}
                      className="flex items-center gap-1.5 bg-red-500/5 hover:bg-red-500/10 px-3 py-1 rounded-full border border-red-500/15 select-none transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
                    >
                      <span className="w-1.5 h-1.5 bg-[#E30013] rounded-full animate-pulse" />
                      <span className="text-[9px] font-bold text-[#E30013] uppercase tracking-widest font-mono">返回</span>
                    </button>
                  </div>

                  {/* Left & Right Layout */}
                  <div className="flex-1 w-full flex gap-10 min-h-0 relative">
                    {/* Left: IP Mascot */}
                    <div className="w-1/3 flex flex-col items-center justify-center relative">
                      <AnimatePresence>
                        {allianceLinkStage === 'idle' && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className={`absolute top-10 left-1/2 -translate-x-1/2 p-4 rounded-2xl rounded-bl-none shadow-lg border max-w-[240px] z-10 ${
                              theme === 'dark' ? 'bg-neutral-800 border-neutral-700 text-white' : 'bg-white border-slate-200 text-slate-800'
                            }`}
                          >
                            <p className="text-sm leading-relaxed font-bold">
                              您好，我是您的企业金融诊断师，江潮儿。
                            </p>
                            <p className={`text-[10px] mt-2 font-mono flex items-center gap-1 ${theme === 'dark' ? 'text-neutral-400' : 'text-slate-500'}`}>
                              <span className="w-1.5 h-1.5 bg-[#E30013] rounded-full animate-ping" />
                              点击我进行企业诊断
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          if (allianceLinkStage === 'idle') setAllianceLinkStage('form');
                        }}
                        className={`w-full max-w-[300px] aspect-[3/4] relative cursor-pointer ${allianceLinkStage === 'idle' ? 'animate-pulse animate-duration-[3000ms]' : ''}`}
                      >
                         <img 
                           src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/IP-%E6%89%93%E6%8B%9B%E5%91%BC.png"
                           alt="江潮儿"
                           className="w-full h-full object-contain"
                         />
                      </motion.div>
                    </div>

                    {/* Right: Empowerment Screen */}
                    <div className={`w-2/3 rounded-3xl overflow-hidden border shadow-2xl relative flex flex-col ${
                      theme === 'dark' ? 'bg-[#050A0E] border-[#E30013]/30' : 'bg-slate-900 border-slate-700'
                    }`}>
                      {/* Terminal window header */}
                      <div className="h-8 border-b border-white/10 flex items-center px-4 bg-white/5 shrink-0">
                         <div className="flex gap-1.5">
                           <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                           <div className="w-2.5 h-2.5 rounded-full bg-orange-500/80" />
                           <div className="w-2.5 h-2.5 rounded-full bg-[#E30013]/80" />
                         </div>
                         <div className="ml-4 text-[10px] font-mono text-[#E30013]/80 uppercase tracking-widest">
                            AI Bank · Enterprise Empowerment Board
                         </div>
                      </div>

                      {/* Screen content body */}
                      <div className="flex-1 p-6 relative overflow-hidden flex flex-col">
                         {/* Idle state: scrolling code */}
                         {allianceLinkStage === 'idle' && (
                           <div className="absolute inset-0 p-6 overflow-hidden pointer-events-none">
                              <motion.div 
                                initial={{ y: "10%" }} 
                                animate={{ y: "-100%" }} 
                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                className="flex flex-col gap-1.5 font-mono text-[11px] text-[#E30013]/50"
                              >
                                {Array.from({length: 40}).map((_, i) => (
                                  <div key={i}>{`[SYS_${1000 + i}] Loading enterprise graph... node=${Math.random().toString(36).substring(2,8)} connection_ok() wait_for_input...`}</div>
                                ))}
                              </motion.div>
                           </div>
                         )}

                         {/* Form State */}
                         {allianceLinkStage === 'form' && (
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }} 
                              animate={{ opacity: 1, y: 0 }} 
                              className="flex flex-col items-center justify-center h-full w-full max-w-lg mx-auto text-white z-10"
                            >
                               
                               <div className="w-full flex flex-col gap-5">
                                 {/* 行业 */}
                                 <div className="flex items-center gap-4">
                                   <label className="w-20 text-right text-sm text-red-100/60 font-medium">所属行业</label>
                                   <div className="flex-1 grid grid-cols-3 gap-2">
                                     {['制造生产', '科创互联', '医疗健康', '商贸零售', '现代服务', '其他行业'].map(opt => (
                                       <button 
                                         key={opt}
                                         onClick={() => setAllianceLinkFormData({...allianceLinkFormData, industry: opt})}
                                         className={`py-2 text-[11px] font-bold tracking-wider rounded-lg border transition-all ${
                                           allianceLinkFormData.industry === opt ? 'bg-[#E30013]/20 border-[#E30013] text-red-300 shadow-[0_0_12px_rgba(227,0,19,0.2)]' : 'border-white/10 text-white/60 hover:bg-white/5 hover:text-white'
                                         }`}
                                       >{opt}</button>
                                     ))}
                                   </div>
                                 </div>
                                 
                                 {/* 成立年限 */}
                                 <div className="flex items-center gap-4">
                                   <label className="w-20 text-right text-sm text-red-100/60 font-medium">成立年限</label>
                                   <div className="flex-1 grid grid-cols-4 gap-2">
                                     {['1年以内', '1-3年', '3-5年', '5年以上'].map(opt => (
                                       <button 
                                         key={opt}
                                         onClick={() => setAllianceLinkFormData({...allianceLinkFormData, years: opt})}
                                         className={`py-2 text-[11px] font-bold tracking-wider rounded-lg border transition-all ${
                                           allianceLinkFormData.years === opt ? 'bg-[#E30013]/20 border-[#E30013] text-red-300 shadow-[0_0_12px_rgba(227,0,19,0.2)]' : 'border-white/10 text-white/60 hover:bg-white/5 hover:text-white'
                                         }`}
                                       >{opt}</button>
                                     ))}
                                   </div>
                                 </div>

                                 {/* 营收 */}
                                 <div className="flex items-center gap-4">
                                   <label className="w-20 text-right text-sm text-red-100/60 font-medium">营收规模</label>
                                   <div className="flex-1 grid grid-cols-3 gap-2">
                                     {['500万以下', '500-2000万', '2000万以上'].map(opt => (
                                       <button 
                                         key={opt}
                                         onClick={() => setAllianceLinkFormData({...allianceLinkFormData, revenue: opt})}
                                         className={`py-2 text-[11px] font-bold tracking-wider rounded-lg border transition-all ${
                                           allianceLinkFormData.revenue === opt ? 'bg-[#E30013]/20 border-[#E30013] text-red-300 shadow-[0_0_12px_rgba(227,0,19,0.2)]' : 'border-white/10 text-white/60 hover:bg-white/5 hover:text-white'
                                         }`}
                                       >{opt}</button>
                                     ))}
                                   </div>
                                 </div>

                                 {/* 专利 */}
                                 <div className="flex items-center gap-4">
                                   <label className="w-20 text-right text-sm text-red-100/60 font-medium">专利数量</label>
                                   <div className="flex-1 grid grid-cols-4 gap-2">
                                     {['无', '1-5项', '5-20项', '20项以上'].map(opt => (
                                       <button 
                                         key={opt}
                                         onClick={() => setAllianceLinkFormData({...allianceLinkFormData, patents: opt})}
                                         className={`py-2 text-[11px] font-bold tracking-wider rounded-lg border transition-all ${
                                           allianceLinkFormData.patents === opt ? 'bg-[#E30013]/20 border-[#E30013] text-red-300 shadow-[0_0_12px_rgba(227,0,19,0.2)]' : 'border-white/10 text-white/60 hover:bg-white/5 hover:text-white'
                                         }`}
                                       >{opt}</button>
                                     ))}
                                   </div>
                                 </div>

                                 {/* 需求 */}
                                 <div className="flex items-center gap-4">
                                   <label className="w-20 text-right text-sm text-red-100/60 font-medium">当前需求</label>
                                   <div className="flex-1 grid grid-cols-2 gap-2">
                                     {['信用贷款', '抵押经营贷', '供应链融资', '票据贴现'].map(opt => (
                                       <button 
                                         key={opt}
                                         onClick={() => setAllianceLinkFormData({...allianceLinkFormData, needs: opt})}
                                         className={`py-2 text-[11px] font-bold tracking-wider rounded-lg border transition-all ${
                                           allianceLinkFormData.needs === opt ? 'bg-[#E30013]/20 border-[#E30013] text-red-300 shadow-[0_0_12px_rgba(227,0,19,0.2)]' : 'border-white/10 text-white/60 hover:bg-white/5 hover:text-white'
                                         }`}
                                       >{opt}</button>
                                     ))}
                                   </div>
                                 </div>
                               </div>
                            </motion.div>
                         )}

                         {/* Loading State */}
                         {allianceLinkStage === 'loading' && (
                            <motion.div 
                              initial={{ opacity: 0 }} 
                              animate={{ opacity: 1 }} 
                              className="flex flex-col items-center justify-center h-full w-full text-white z-10"
                            >
                               <div className="w-16 h-16 rounded-full border-2 border-[#E30013]/20 border-t-[#E30013] animate-spin mb-6" />
                               <h3 className="text-xl font-bold tracking-tight mb-2">江潮儿正在为您匹配...</h3>
                               <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                 <motion.div 
                                   className="h-full bg-gradient-to-r from-[#FF1E27] to-[#E30013]"
                                   style={{ width: `${allianceLoadingProgress}%` }}
                                   transition={{ ease: "linear" }}
                                 />
                               </div>
                               <span className="text-[10px] font-mono text-[#E30013]/80 mt-2">{allianceLoadingProgress}%</span>
                            </motion.div>
                         )}

                         {/* Result State */}
                         {allianceLinkStage === 'result' && (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.95 }} 
                              animate={{ opacity: 1, scale: 1 }} 
                              className="flex flex-col h-full w-full text-white z-10"
                            >
                               <div className="text-center mb-6 shrink-0">
                                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E30013]/10 border border-[#E30013]/20 text-[#E30013] mb-4">
                                    <Sparkles size={14} />
                                    <span className="text-[10px] font-bold tracking-widest uppercase">MATCH COMPLETE</span>
                                  </div>
                                  <h3 className="text-3xl font-bold tracking-tight">已为您推荐专属金融方案</h3>
                                  <p className="text-xs font-mono text-white/50 mt-2">
                                    特征画像：{allianceLinkFormData.industry} | {allianceLinkFormData.revenue} | {allianceLinkFormData.patents} | {allianceLinkFormData.needs}
                                  </p>
                               </div>

                               <div className="flex-1 grid grid-cols-2 gap-6 min-h-0">
                                  {/* Result Card 1 */}
                                  <motion.div 
                                    initial={{ y: 20, opacity: 0 }} 
                                    animate={{ y: 0, opacity: 1 }}
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ delay: 0.1 }}
                                    className="rounded-2xl border border-white/10 bg-white/5 p-5 flex flex-col relative overflow-hidden group cursor-pointer"
                                  >
                                    <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                                      <Zap size={64} />
                                    </div>
                                    <div className="flex justify-between items-start mb-4">
                                       <div className="flex flex-col">
                                          <div className="flex items-center gap-1.5 mb-1">
                                            <span className="text-[10px] bg-red-500/20 text-red-300 px-1.5 py-0.5 rounded border border-purple-500/30">工行专属</span>
                                          </div>
                                          <h4 className="text-xl font-bold text-red-300">科创先锋贷</h4>
                                       </div>
                                       <span className="text-[10px] bg-red-500/20 text-red-300 px-2 py-1 rounded font-bold">匹配度 98%</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                       <div className="flex flex-col">
                                         <span className="text-[10px] text-white/50">预估匹配额度</span>
                                         <span className="text-2xl font-bold tracking-tight">500 <span className="text-sm font-normal text-white/70">万</span></span>
                                       </div>
                                       <div className="flex flex-col">
                                         <span className="text-[10px] text-white/50">参考年化(单利)</span>
                                         <span className="text-2xl font-bold tracking-tight text-orange-400">3.25 <span className="text-sm font-normal">%</span></span>
                                       </div>
                                    </div>
                                    <p className="text-xs text-white/60 leading-relaxed">
                                      专为高新技术与科创企业设计，免抵押纯信用，额度灵活动态审批。
                                    </p>
                                    
                                    <div className="mt-4 pt-4 border-t border-white/10">
                                       <button 
                                          onClick={() => setExpandedResultCard(expandedResultCard === 1 ? null : 1)}
                                          className="w-full flex items-center justify-between text-xs text-white/50 hover:text-white transition-colors"
                                       >
                                          <span>查看详情</span>
                                          <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${expandedResultCard === 1 ? 'rotate-180' : ''}`} />
                                       </button>
                                       <AnimatePresence>
                                          {expandedResultCard === 1 && (
                                             <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden"
                                             >
                                                <ul className="pt-3 pb-2 flex flex-col gap-2 text-[10px] text-white/60">
                                                   <li className="flex items-start gap-1.5"><div className="w-1 h-1 rounded-full bg-red-500/50 mt-1 shrink-0" />借款人需连续正常经营满1年</li>
                                                   <li className="flex items-start gap-1.5"><div className="w-1 h-1 rounded-full bg-red-500/50 mt-1 shrink-0" />企业信用记录良好，无重大负面信息</li>
                                                   <li className="flex items-start gap-1.5"><div className="w-1 h-1 rounded-full bg-red-500/50 mt-1 shrink-0" />支持随借随还，按日计息，不使用不收息</li>
                                                </ul>
                                             </motion.div>
                                          )}
                                       </AnimatePresence>
                                    </div>

                                    <button className="w-full mt-auto pt-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-xs font-bold font-mono tracking-widest uppercase">
                                      APPLY NOW
                                    </button>
                                  </motion.div>

                                  {/* Result Card 2 */}
                                  <motion.div 
                                    initial={{ y: 20, opacity: 0 }} 
                                    animate={{ y: 0, opacity: 1 }}
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ delay: 0.2 }}
                                    className="rounded-2xl border border-white/10 bg-white/5 p-5 flex flex-col relative overflow-hidden group cursor-pointer"
                                  >
                                    <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                                      <Activity size={64} />
                                    </div>
                                    <div className="flex justify-between items-start mb-4">
                                       <div className="flex flex-col">
                                          <div className="flex items-center gap-1.5 mb-1">
                                            <span className="text-[10px] bg-red-500/20 text-red-300 px-1.5 py-0.5 rounded border border-purple-500/30">工行专属</span>
                                          </div>
                                          <h4 className="text-xl font-bold text-red-300">普惠供应链融</h4>
                                       </div>
                                       <span className="text-[10px] bg-red-500/20 text-red-300 px-2 py-1 rounded font-bold">匹配度 95%</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                       <div className="flex flex-col">
                                         <span className="text-[10px] text-white/50">预估匹配额度</span>
                                         <span className="text-2xl font-bold tracking-tight">300 <span className="text-sm font-normal text-white/70">万</span></span>
                                       </div>
                                       <div className="flex flex-col">
                                         <span className="text-[10px] text-white/50">参考年化(单利)</span>
                                         <span className="text-2xl font-bold tracking-tight text-orange-400">3.45 <span className="text-sm font-normal">%</span></span>
                                       </div>
                                    </div>
                                    <p className="text-xs text-white/60 leading-relaxed">
                                      基于核心企业应收账款，秒速下款，流转灵活，全程线上化操作。
                                    </p>
                                    
                                    <div className="mt-4 pt-4 border-t border-white/10">
                                       <button 
                                          onClick={() => setExpandedResultCard(expandedResultCard === 2 ? null : 2)}
                                          className="w-full flex items-center justify-between text-xs text-white/50 hover:text-white transition-colors"
                                       >
                                          <span>查看详情</span>
                                          <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${expandedResultCard === 2 ? 'rotate-180' : ''}`} />
                                       </button>
                                       <AnimatePresence>
                                          {expandedResultCard === 2 && (
                                             <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden"
                                             >
                                                <ul className="pt-3 pb-2 flex flex-col gap-2 text-[10px] text-white/60">
                                                   <li className="flex items-start gap-1.5"><div className="w-1 h-1 rounded-full bg-red-500/50 mt-1 shrink-0" />需提供真实有效的业务合同及发票等凭证</li>
                                                   <li className="flex items-start gap-1.5"><div className="w-1 h-1 rounded-full bg-red-500/50 mt-1 shrink-0" />核心企业白名单内确权后即可快速提款</li>
                                                   <li className="flex items-start gap-1.5"><div className="w-1 h-1 rounded-full bg-red-500/50 mt-1 shrink-0" />贷款期限不超过应收账款到期日加合理宽限期</li>
                                                </ul>
                                             </motion.div>
                                          )}
                                       </AnimatePresence>
                                    </div>

                                    <button className="w-full mt-auto pt-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-xs font-bold font-mono tracking-widest uppercase">
                                      APPLY NOW
                                    </button>
                                  </motion.div>
                               </div>

                               <div className="mt-6 flex justify-center shrink-0">
                                 <button 
                                   onClick={() => setAllianceLinkStage('form')}
                                   className="text-white/50 hover:text-white transition-colors text-xs flex items-center gap-1"
                                 >
                                   <RefreshCw size={12} /> 重新分析
                                 </button>
                               </div>
                            </motion.div>
                         )}

                      </div>
                    </div>

                    {/* Floating Action Buttons for Form */}
                    <AnimatePresence>
                      {allianceLinkStage === 'form' && Object.values(allianceLinkFormData).some(v=>v) && (
                        <div className="absolute -bottom-12 right-0 z-50 pointer-events-none">
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className={`flex items-center gap-1.5 p-1.5 rounded-xl border shadow-lg pointer-events-auto backdrop-blur-md ${theme === 'dark' ? 'bg-neutral-800/90 border-neutral-700' : 'bg-white/90 border-slate-200'}`}
                          >
                            <button 
                              onClick={() => setAllianceLinkFormData({ industry: '', years: '', revenue: '', patents: '', needs: '' })}
                              className={`px-3 py-1 text-[10px] font-bold tracking-widest rounded-full transition-all hover:scale-105 active:scale-95 border ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'}`}
                            >
                              重置
                            </button>
                            <button 
                              onClick={() => setAllianceLinkStage('loading')}
                              className="px-4 py-1 text-[10px] bg-gradient-to-r from-[#FF1E27] to-[#E30013] text-white font-bold tracking-widest rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_4px_12px_rgba(227,0,19,0.2)]"
                            >
                              确定匹配
                            </button>
                          </motion.div>
                        </div>
                      )}
                    </AnimatePresence>

                  </div>
                </div>
              ) : selectedSubPage === 'alliance_pioneer' ? (
                <div className="flex-1 w-full flex flex-col h-full items-center justify-start pb-6">
                  {/* Back button */}
                  <div className="w-full flex items-center mb-6 z-10 shrink-0">
                    <button 
                      onClick={() => setSelectedSubPage('alliance')}
                      className="flex items-center gap-1.5 bg-red-500/5 hover:bg-red-500/10 px-3 py-1 rounded-full border border-red-500/15 select-none transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
                    >
                      <span className="w-1.5 h-1.5 bg-[#E30013] rounded-full animate-pulse" />
                      <span className="text-[9px] font-bold text-[#E30013] uppercase tracking-widest font-mono">返回</span>
                    </button>
                  </div>
                  
                  {/* Split Layout */}
                  <div className="flex-1 w-full flex gap-10 min-h-0">
                    {/* Left side: 2/3 width */}
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="w-2/3 flex flex-col gap-6"
                    >
                      <div className="w-full aspect-video rounded-3xl overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.12)] relative">
                        <img 
                           src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%BF%AB%E9%97%AA-%E6%9C%BA%E5%99%A8%E4%BA%BA.png"
                           alt="AI Pioneer Enterprise"
                           className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col text-left px-2">
                        <h2 className={`text-[40px] font-bold tracking-tight mb-2 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                          AI先锋企业快闪
                        </h2>
                        <h3 className={`text-[12px] uppercase font-mono tracking-[0.15em] font-bold ${theme === 'dark' ? 'text-neutral-500' : 'text-slate-400'}`}>
                          AI Pioneer Enterprise Pop-up
                        </h3>
                      </div>
                    </motion.div>
                    
                    {/* Right side: 1/3 width, scrollable list of 1:1 cards */}
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="w-1/3 flex flex-col overflow-y-auto pr-2 gap-6 pb-10"
                      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                       {[
                         "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%BF%AB%E9%97%AA-%E5%8D%8A%E5%AF%BC%E4%BD%93.png",
                         "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%BF%AB%E9%97%AA-%E6%96%B0%E8%83%BD%E6%BA%90%20(2).png",
                         "https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%BF%AB%E9%97%AA-%E4%BD%8E%E7%A9%BA.png",
                       ].map((src, i) => (
                           <motion.div 
                             key={i} 
                             whileHover={{ scale: 1.02 }}
                             className="w-full aspect-square shrink-0 rounded-2xl overflow-hidden shadow-lg border border-slate-200/50 dark:border-neutral-800/50 relative cursor-pointer"
                           >
                                <img 
                                   src={src}
                                   alt={`Enterprise Highlight ${i}`}
                                   className="w-full h-full object-cover"
                                />
                           </motion.div>
                       ))}
                    </motion.div>
                  </div>
                </div>
              ) : selectedSubPage === 'alliance' ? (
                <div className="flex-1 w-full flex flex-col h-full items-center justify-start text-center pb-6">
                  {/* Header/Title Area */}
                  <div className="relative w-full flex flex-col items-center justify-center mb-10 z-10 shrink-0">
                    <button 
                      onClick={() => setSelectedSubPage(null)}
                      className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-1.5 bg-red-500/5 hover:bg-red-500/10 px-3 py-1 rounded-full border border-red-500/15 select-none transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
                    >
                      <span className="w-1.5 h-1.5 bg-[#E30013] rounded-full animate-pulse" />
                      <span className="text-[9px] font-bold text-[#E30013] uppercase tracking-widest font-mono">返回</span>
                    </button>
                    
                    <h2 className={`text-[48px] font-bold font-sans tracking-tight leading-[1.15] mb-4 transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-[#1D1D1F]'}`}>
                      AI 金融<span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#FF1E27] to-[#E30013] ml-1">会客厅</span>
                    </h2>
                    <p className={`text-[12px] tracking-[0.2em] uppercase font-bold leading-none font-mono transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-500' : 'text-[#86868B]'}`}>
                      AI FINANCIAL RECEPTION ROOM
                    </p>
                  </div>

                  {/* 3 Grid Cards Layout */}
                  <div className="flex-1 w-full grid grid-cols-3 gap-6 items-stretch min-h-0">
                    
                    {/* Card 1: 先锋企业快闪 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      onClick={() => setSelectedSubPage('alliance_pioneer')}
                      className={`relative rounded-3xl overflow-hidden border flex flex-col group cursor-pointer ${
                        theme === 'dark' ? 'bg-neutral-900/60 border-neutral-800 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:border-neutral-700' : 'bg-white/60 border-slate-200 shadow-[0_8px_32px_rgba(0,0,0,0.04)] hover:border-slate-300'
                      }`}
                    >
                      <div className="w-full flex-1 relative overflow-hidden">
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300 z-10" />
                        <img 
                          src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%85%88%E9%94%8B%E4%BC%81%E4%B8%9A%E5%BF%AB%E9%97%AA-%E5%B0%81.png"
                          alt="先锋企业快闪"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 shrink-0 flex flex-col items-center justify-center text-center border-t border-slate-200/50 dark:border-neutral-800/50">
                        <h3 className={`text-base font-bold tracking-tight mb-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>先锋企业快闪</h3>
                        <p className={`text-[9px] tracking-wider uppercase font-mono ${theme === 'dark' ? 'text-neutral-500' : 'text-[#86868B]'}`}>
                          PIONEER ENTERPRISE POP-UP
                        </p>
                      </div>
                    </motion.div>

                    {/* Card 2: 银企智联 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      onClick={() => {
                        setAllianceLinkStage('idle');
                        setAllianceLinkFormData({ industry: '', years: '', revenue: '', patents: '', needs: '' });
                        setSelectedSubPage('alliance_link');
                      }}
                      className={`relative rounded-3xl overflow-hidden border flex flex-col group cursor-pointer ${
                        theme === 'dark' ? 'bg-neutral-900/60 border-neutral-800 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:border-neutral-700' : 'bg-white/60 border-slate-200 shadow-[0_8px_32px_rgba(0,0,0,0.04)] hover:border-slate-300'
                      }`}
                    >
                      <div className="w-full flex-1 relative overflow-hidden">
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300 z-10" />
                        <img 
                          src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E9%93%B6%E4%BC%81%E6%99%BA%E8%81%94-%E5%B0%81.png"
                          alt="银企智联"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 shrink-0 flex flex-col items-center justify-center text-center border-t border-slate-200/50 dark:border-neutral-800/50">
                        <h3 className={`text-base font-bold tracking-tight mb-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>银企智联</h3>
                        <p className={`text-[9px] tracking-wider uppercase font-mono ${theme === 'dark' ? 'text-neutral-500' : 'text-[#86868B]'}`}>
                          BANK-ENTERPRISE INTEL-LINK
                        </p>
                      </div>
                    </motion.div>

                    {/* Card 3: AI交互体验站 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className={`relative rounded-3xl overflow-hidden border flex flex-col group cursor-pointer ${
                        theme === 'dark' ? 'bg-neutral-900/60 border-neutral-800 shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:border-neutral-700' : 'bg-white/60 border-slate-200 shadow-[0_8px_32px_rgba(0,0,0,0.04)] hover:border-slate-300'
                      }`}
                    >
                      <div className="w-full flex-1 relative overflow-hidden">
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300 z-10" />
                        <img 
                          src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/AI%E4%BA%A4%E4%BA%92%E4%BD%93%E9%AA%8C%E7%AB%99-%E5%B0%81.png"
                          alt="AI交互体验站"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 shrink-0 flex flex-col items-center justify-center text-center border-t border-slate-200/50 dark:border-neutral-800/50">
                        <h3 className={`text-base font-bold tracking-tight mb-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>AI交互体验站</h3>
                        <p className={`text-[9px] tracking-wider uppercase font-mono ${theme === 'dark' ? 'text-neutral-500' : 'text-[#86868B]'}`}>
                          AI INTERACTIVE EXPERIENCE
                        </p>
                      </div>
                    </motion.div>

                  </div>
                </div>
              ) : (
                <>
                  {/* Clean custom back header */}
                  <div className="flex items-center justify-between mb-6 z-10 shrink-0">
                    <div className="flex flex-col text-left">
                      <h2 className={`text-2xl font-normal tracking-tight leading-none mb-1.5 transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                        {selectedSubPage === 'more_scenes' ? '咖啡生活' : '智慧场景'}
                      </h2>
                      <p className={`text-[10px] tracking-[0.15em] uppercase font-bold leading-none font-mono transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-500' : 'text-[#86868B]'}`}>
                        INTELLIGENT SCENE DETAILS
                      </p>
                    </div>
                    <button 
                      onClick={() => setSelectedSubPage(null)}
                      className="flex items-center gap-1.5 bg-red-500/5 hover:bg-red-500/10 px-3 py-1 rounded-full border border-red-500/15 select-none transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
                    >
                      <span className="w-1.5 h-1.5 bg-[#E30013] rounded-full animate-pulse" />
                      <span className="text-[9px] font-bold text-[#E30013] uppercase tracking-widest font-mono">返回</span>
                    </button>
                  </div>

                  {/* Elegant Content placeholder matching the visual craft */}
                  <div className="flex-1 flex flex-col items-center justify-center pb-6">
                    {selectedSubPage === 'more_scenes' ? (
                      <motion.div 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full max-w-7xl flex flex-col lg:flex-row gap-6 p-4 select-none items-stretch justify-center"
                      >
                        {/* LEFT SIDE: 16:9 or auto-expand interactive coffee order card with BorderGlow */}
                        <div className="flex-1 flex flex-col min-w-0">
                          <BorderGlow
                            glowColor={theme === 'dark' ? "0 0 92" : "0 0 20"}
                            backgroundColor={theme === 'dark' && coffeeSubTab !== 'coffee_plus' ? "#060608" : "#ffffff"}
                            borderRadius={24}
                            colors={theme === 'dark' && coffeeSubTab !== 'coffee_plus' ? ["#E30013", "#52525b", "#ffffff"] : ["#cbd5e1", "#e2e8f0", "#cbd5e1"]}
                            glowIntensity={0.5}
                            className={`w-full ${
                              coffeeSubTab === 'coffee_plus' ? 'min-h-[560px] lg:min-h-[640px]' : 'aspect-[16/9]'
                            } flex flex-col relative shadow-2xl overflow-hidden rounded-[24px] transition-all duration-500`}
                          >
                            <div className="absolute inset-0 w-full h-full overflow-hidden rounded-[24px]">
                              <AnimatePresence mode="wait">
                                <motion.div
                                  key={coffeeSubTab}
                                  initial={{ opacity: 0, scale: 1.02 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.98 }}
                                  transition={{ duration: 0.4 }}
                                  className="absolute inset-0 w-full h-full rounded-[24px] overflow-hidden"
                                >
                                  {coffeeSubTab === 'coffee_plus' ? (
                                    <div className="w-full h-full bg-[#FAFBFD] text-slate-800 flex flex-col p-6 overflow-y-auto relative text-left scrollbar-thin">
                                      
                                      {/* HEAD AREA */}
                                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-rose-100/40 pb-3 mb-4 shrink-0">
                                        <div className="text-left">
                                          <div className="flex items-center gap-2 mb-1">
                                            <span className="px-2 py-0.5 rounded bg-[#E30013]/10 text-[#E30013] text-[9.5px] font-extrabold tracking-widest font-mono">ICBC DIGITAL CAFE</span>
                                            <span className="text-[9.5px] text-slate-400 font-mono font-bold tracking-tight">COFFEE LIFE PLUS</span>
                                          </div>
                                          <h3 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
                                            <Coffee size={20} className="text-[#E30013] shrink-0" />
                                            工银特色金融自选咖啡
                                          </h3>
                                        </div>
                                        
                                        <div className="flex items-center gap-3 bg-white/90 px-3.5 py-1.5 rounded-xl border border-slate-100 shadow-sm shrink-0 self-start md:self-auto">
                                          <div className="text-left">
                                            <span className="block text-[8px] text-slate-400 uppercase font-black tracking-wider">首选推荐</span>
                                            <span className="text-[11px] font-extrabold text-[#E30013]">如意金金箔拿铁</span>
                                          </div>
                                          <div className="w-[1px] h-5 bg-slate-200" />
                                          <div className="text-left">
                                            <span className="block text-[8px] text-slate-400 uppercase font-black tracking-wider">限时服务</span>
                                            <span className="text-[11px] font-mono font-bold text-[#E30013]">极速研磨</span>
                                          </div>
                                        </div>
                                      </div>

                                      {/* SPECIAL COFFEE CARDS MENU */}
                                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pb-4">
                                        {ICBC_SPECIAL_COFFEES.map((item) => (
                                          <div 
                                            key={item.id}
                                            className="bg-white border border-slate-250 hover:border-red-500/35 hover:shadow-md active:scale-[0.98] transition-all duration-300 rounded-2xl p-4 flex flex-col justify-between text-left group relative"
                                          >
                                            <div className="flex justify-between items-start mb-2">
                                              <span className={`px-1.5 py-0.5 rounded text-[7.5px] font-extrabold tracking-wider border ${item.badgeColor}`}>
                                                {item.tag}
                                              </span>
                                            </div>

                                            <div className="mb-2">
                                              <h4 className="text-[11px] font-black text-slate-950 flex items-center gap-1.5 group-hover:text-[#E30013] transition-colors">
                                                <item.icon size={11} className="text-slate-400 shrink-0 group-hover:text-[#E30013]" />
                                                {item.name}
                                              </h4>
                                              <p className="text-[7.5px] text-slate-400 font-mono tracking-wide mt-0.5 uppercase truncate">
                                                {item.enName}
                                              </p>
                                            </div>

                                            <p className="text-[9.5px] text-slate-500 font-light leading-relaxed mb-3 min-h-[42px] line-clamp-3">
                                              {item.description}
                                            </p>

                                            <div className="mt-auto pt-2 border-t border-slate-100/80 flex items-center justify-between gap-1">
                                              <span className="text-[8px] text-slate-400 font-mono bg-slate-50 border border-slate-100/50 px-1.5 py-0.5 rounded max-w-[110px] truncate">
                                                成分: {item.flavorNotes}
                                              </span>
                                              <button 
                                                onClick={() => {
                                                  setBrewingCoffee(item.name);
                                                  setBrewProgress(0);
                                                }}
                                                className={`px-2.5 py-1 rounded-lg text-[8px] font-bold text-white transition-all cursor-pointer scale-100 active:scale-95 border-0 outline-none ${item.btnBg}`}
                                              >
                                                立即冲制
                                              </button>
                                            </div>
                                          </div>
                                        ))}
                                      </div>

                                      {/* BREWING ENGINE FLOATING LAYER */}
                                      {brewingCoffee && (
                                        <div className="absolute inset-0 bg-white/95 backdrop-blur-md z-40 flex flex-col items-center justify-center p-6 text-center rounded-[24px]">
                                          <div className="w-full max-w-sm flex flex-col items-center">
                                            {/* Circular dynamic progress layout */}
                                            <div className="relative w-24 h-24 flex items-center justify-center mb-5">
                                              {brewProgress < 100 ? (
                                                <>
                                                  <span className="absolute inset-0 rounded-full border-4 border-slate-100/80 animate-pulse" />
                                                  <span className="absolute inset-0 rounded-full border-4 border-t-[#E30013] animate-spin" style={{ animationDuration: '0.9s' }} />
                                                  <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-[#E30013] shadow-inner">
                                                    <Coffee size={28} className="animate-bounce" />
                                                  </div>
                                                </>
                                              ) : (
                                                <div className="w-20 h-20 rounded-full bg-emerald-50 border-4 border-emerald-450 flex items-center justify-center text-emerald-500 shadow-md">
                                                  <Smile size={36} className="scale-110" />
                                                </div>
                                              )}
                                            </div>

                                            <p className="text-[9px] text-[#E30013] font-black uppercase tracking-widest font-mono">
                                              {brewProgress < 100 ? "ROBOTIC COFFEE BARISTA" : "BREW COMPLETED SUCCESS"}
                                            </p>
                                            <h4 className="text-lg font-extrabold text-slate-800 mt-0.5 mb-1 bg-gradient-to-r from-red-600 to-amber-600 bg-clip-text text-transparent">
                                              {brewProgress < 100 ? `正在智能制作：${brewingCoffee}` : `点单制作完成！您的 ${brewingCoffee}`}
                                            </h4>

                                            {/* Sub description matching the percent */}
                                            <p className="text-[11.5px] text-slate-500 leading-relaxed min-h-[36px] max-w-xs mb-6 font-light">
                                              {(() => {
                                                if (brewProgress < 15) return "自动取杯中心已启动，咖啡机加热系统进入92.5℃金杯气压标准...";
                                                if (brewProgress < 40) return "顶级仿生双臂机器人开始作业，采用特种刀盘研磨100%阿拉比卡豆...";
                                                if (brewProgress < 65) return "9Bar黄金高压萃取中，滴滴醇厚浓缩流淌，释放工行专属金融风采...";
                                                if (brewProgress < 90) return "精细气孔蒸汽打发绵密燕麦热奶，正在进行“工银如意”金色拉花绘制...";
                                                if (brewProgress < 100) return "拉花细节完成，机器手臂正在轻柔抓取并配送可降解吸管纸套...";
                                                return `工银特色【${brewingCoffee}】全部制作完毕！请及时在机器人出杯托盘领取，祝您用卡、理财每天充实如意！`;
                                              })()}
                                            </p>

                                            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden mb-6 relative">
                                              <div 
                                                className="bg-gradient-to-r from-[#E30013] to-amber-500 h-full rounded-full transition-all duration-100"
                                                style={{ width: `${brewProgress}%` }}
                                              />
                                            </div>

                                            {brewProgress === 100 ? (
                                              <button
                                                onClick={() => setBrewingCoffee(null)}
                                                className="px-6 py-2 rounded-xl bg-slate-900 hover:bg-[#E30013] text-white font-sans text-xs font-bold transition-all cursor-pointer shadow-md hover:scale-[1.03] active:scale-[0.97]"
                                              >
                                                好喝！享用此杯并返回
                                              </button>
                                            ) : (
                                              <div className="flex items-center gap-2">
                                                <span className="text-xs font-mono font-black text-[#E30013]">{brewProgress}%</span>
                                                <span className="text-[10px] text-slate-400">研磨制作中，请不要离开取杯口...</span>
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      )}

                                    </div>
                                  ) : (
                                    /* Background image */
                                    <img 
                                      src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E4%BC%81%E4%B8%9A%E5%AE%B6%E6%89%93%E5%8D%A1.png"
                                      alt="企业家拍照机"
                                      className="w-full h-full object-cover rounded-[24px]"
                                      referrerPolicy="no-referrer"
                                    />
                                  )}

                                </motion.div>
                              </AnimatePresence>
                            </div>
                          </BorderGlow>
                        </div>

                        {/* RIGHT SIDE: Scrollable column aligning with left box height */}
                        <div className="w-full lg:w-[170px] flex flex-row lg:flex-col gap-3 shrink-0 lg:h-0 lg:min-h-full overflow-y-auto overflow-x-auto lg:overflow-x-visible pb-1 select-none scrollbar-none">
                          {/* Button 1: 咖啡生活＋ */}
                          <BorderGlow
                            glowColor={coffeeSubTab === 'coffee_plus' ? "359 100 50" : theme === 'dark' ? "0 0 85" : "0 0 15"}
                            backgroundColor={coffeeSubTab === 'coffee_plus' ? '#ffffff' : theme === 'dark' ? "rgba(255, 255, 255, 0.95)" : "#ffffff"}
                            borderRadius={16}
                            colors={coffeeSubTab === 'coffee_plus' ? ["#E30013", "#fda4af", "#E30013"] : theme === 'dark' ? ["#e4e4e7", "#c4c4c7", "#e4e4e7"] : ["#cbd5e1", "#e2e8f0", "#cbd5e1"]}
                            glowIntensity={coffeeSubTab === 'coffee_plus' ? 0.95 : 0.3}
                            className={`aspect-square w-full rounded-[16px] transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.97] cursor-pointer relative overflow-hidden group border shadow-md flex ${
                              coffeeSubTab === 'coffee_plus' ? 'border-[#E30013]' : 'border-zinc-200'
                            }`}
                          >
                            {/* Card Background Image with Mask */}
                            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden rounded-[16px]">
                              <img 
                                src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%8D%A1%E7%89%87-%E5%92%96%E5%95%A1%E7%94%9F%E6%B4%BB.png"
                                alt="咖啡生活＋"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                              <div className={`absolute inset-0 transition-colors duration-300 ${
                                coffeeSubTab === 'coffee_plus'
                                  ? 'bg-black/45'
                                  : 'bg-black/65'
                              }`} />
                            </div>

                            <button
                              onClick={() => setCoffeeSubTab('coffee_plus')}
                              className="w-full h-full p-3.5 flex flex-col justify-between items-start text-left bg-transparent border-0 outline-none cursor-pointer z-10"
                            >
                              <div className="flex items-center justify-between w-full">
                                <div className={`p-1.5 rounded-lg transition-colors duration-300 ${
                                  coffeeSubTab === 'coffee_plus' ? 'bg-[#E30013] text-white' : 'bg-white/10 text-white/80'
                                }`}>
                                  <Coffee size={18} />
                                </div>
                                <span className={`text-[7px] font-bold font-mono tracking-widest leading-none border px-1.5 py-0.5 rounded-full ${
                                  coffeeSubTab === 'coffee_plus' ? 'text-white border-white/20 bg-[#E30013]/50' : 'text-white/60 border-white/10'
                                }`}>
                                  ACTIVE
                                </span>
                              </div>

                              <div className="flex flex-col text-left">
                                <h4 className="text-xs font-black tracking-tight leading-none text-white mb-1">
                                  咖啡生活＋
                                </h4>
                                <p className="text-[7px] tracking-[0.1em] font-bold font-mono text-white/60 uppercase">
                                  COFFEE +
                                </p>
                              </div>
                            </button>
                          </BorderGlow>

                          {/* Button 2: 企业家拍照机 */}
                          <BorderGlow
                            glowColor={coffeeSubTab === 'entrepreneur_camera' ? "359 100 50" : theme === 'dark' ? "0 0 85" : "0 0 15"}
                            backgroundColor={coffeeSubTab === 'entrepreneur_camera' ? '#ffffff' : theme === 'dark' ? "rgba(255, 255, 255, 0.95)" : "#ffffff"}
                            borderRadius={16}
                            colors={coffeeSubTab === 'entrepreneur_camera' ? ["#E30013", "#fda4af", "#E30013"] : theme === 'dark' ? ["#e4e4e7", "#c4c4c7", "#e4e4e7"] : ["#cbd5e1", "#e2e8f0", "#cbd5e1"]}
                            glowIntensity={coffeeSubTab === 'entrepreneur_camera' ? 0.95 : 0.3}
                            className={`aspect-square w-full rounded-[16px] transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.97] cursor-pointer relative overflow-hidden group border shadow-md flex ${
                              coffeeSubTab === 'entrepreneur_camera' ? 'border-[#E30013]' : 'border-zinc-200'
                            }`}
                          >
                            {/* Card Background Image with Mask */}
                            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden rounded-[16px]">
                              <img 
                                src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%8D%A1%E7%89%87-%E4%BC%81%E4%B8%9A%E5%AE%B6.png"
                                alt="企业家拍照机"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                              <div className={`absolute inset-0 transition-colors duration-300 ${
                                coffeeSubTab === 'entrepreneur_camera'
                                  ? 'bg-black/45'
                                  : 'bg-black/65'
                              }`} />
                            </div>

                            <button
                              onClick={() => setCoffeeSubTab('entrepreneur_camera')}
                              className="w-full h-full p-3.5 flex flex-col justify-between items-start text-left bg-transparent border-0 outline-none cursor-pointer z-10"
                            >
                              <div className="flex items-center justify-between w-full">
                                <div className={`p-1.5 rounded-lg transition-colors duration-300 ${
                                  coffeeSubTab === 'entrepreneur_camera' ? 'bg-[#E30013] text-white' : 'bg-white/10 text-white/80'
                                }`}>
                                  <Camera size={18} />
                                </div>
                                <span className={`text-[7px] font-bold font-mono tracking-widest leading-none border px-1.5 py-0.5 rounded-full ${
                                  coffeeSubTab === 'entrepreneur_camera' ? 'text-white border-white/20 bg-[#E30013]/50' : 'text-white/60 border-white/10'
                                }`}>
                                  ACTIVE
                                </span>
                              </div>

                              <div className="flex flex-col text-left">
                                <h4 className="text-xs font-black tracking-tight leading-none text-white mb-1">
                                  企业家拍照机
                                </h4>
                                <p className="text-[7px] tracking-[0.1em] font-bold font-mono text-white/60 uppercase">
                                  CAMERA
                                </p>
                              </div>
                            </button>
                          </BorderGlow>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="w-full max-w-[720px] flex flex-col items-start text-left">
                        
                        {/* Icon Block + Title Stack left-aligned */}
                        <div className="flex items-center gap-3.5 mb-5 w-full">
                          <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                            <div className="absolute inset-0 bg-red-100/30 rounded-full blur-md animate-pulse" />
                            <div className={`w-10 h-10 rounded-2xl backdrop-blur-md border shadow-sm flex items-center justify-center text-[#E30013] z-10 ${
                              theme === 'dark' ? 'bg-neutral-900/60 border-neutral-800' : 'bg-white/40 border-white/70'
                            }`}>
                              {(() => {
                                const ActiveIcon = ORBIT_ITEMS.find(item => item.id === selectedSubPage)?.icon || Sparkles;
                                return <ActiveIcon size={18} strokeWidth={1.3} />;
                              })()}
                            </div>
                          </div>
                          <div>
                            <h2 className={`text-xl font-normal tracking-tight leading-none mb-1.5 transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                              {ORBIT_ITEMS.find(item => item.id === selectedSubPage)?.label}
                            </h2>
                            <p className={`text-[9px] tracking-[0.15em] uppercase font-bold leading-none font-mono transition-colors duration-300 ${theme === 'dark' ? 'text-neutral-500' : 'text-[#86868B]'}`}>
                              {selectedSubPage?.toUpperCase()}_SERVICE
                            </p>
                          </div>
                        </div>

                        {/* Clean details area */}
                        <div className={`w-full p-4 rounded-2xl border shadow-[0_4px_16px_rgba(0,0,0,0.01)] text-xs leading-relaxed mb-6 font-light transition-all duration-300 ${
                          theme === 'dark' ? 'bg-neutral-900/40 border-neutral-800 text-slate-300' : 'bg-white/40 border-white/70 text-slate-500'
                        }`}>
                          服务系统接入准备中。本区域将融合最先进的 AI 智能大模型、多模态感官引擎与数字人分身，为客户提供专属、安全、高效的 AI 智慧化场景体验。
                        </div>

                        {/* Dashboard placeholder for other non-welcome services */}
                        <div className="w-full grid grid-cols-2 gap-6 select-none">
                          <div className={`rounded-2xl p-5 border flex flex-col justify-center items-center text-center relative overflow-hidden h-[155px] group hover:border-[#E30013]/25 transition-all duration-300 hover:scale-[1.01] ${
                            theme === 'dark'
                              ? 'bg-neutral-900/40 border-neutral-800 shadow-[0_4px_16px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_24px_rgba(227,0,19,0.1)]'
                              : 'bg-white/40 border-white/70 shadow-[0_4px_16px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_24px_rgba(227,0,19,0.04)]'
                          }`}>
                            <div className="absolute -top-12 -right-12 w-24 h-24 bg-red-100/10 rounded-full blur-2xl pointer-events-none" />
                            <span className="text-[10px] text-[#E30013] font-bold bg-[#E30013]/5 border border-red-500/15 px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                              系统升级中
                            </span>
                            <div className={`h-1.5 w-1/3 rounded-full mb-1.5 ${theme === 'dark' ? 'bg-neutral-800' : 'bg-slate-200/50'}`} />
                            <div className={`h-1 w-1/2 rounded-full ${theme === 'dark' ? 'bg-neutral-800/50' : 'bg-slate-100/35'}`} />
                          </div>
                          <div className={`rounded-2xl p-5 border flex flex-col justify-center items-center text-center relative overflow-hidden h-[155px] group hover:border-[#E30013]/25 transition-all duration-300 hover:scale-[1.01] ${
                            theme === 'dark'
                              ? 'bg-neutral-900/40 border-neutral-800 shadow-[0_4px_16px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_24px_rgba(227,0,19,0.1)]'
                              : 'bg-white/40 border-white/70 shadow-[0_4px_16px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_24px_rgba(227,0,19,0.04)]'
                          }`}>
                            <div className="absolute -bottom-12 -left-12 w-24 h-24 bg-blue-100/10 rounded-full blur-2xl pointer-events-none" />
                            <span className={`text-[10px] font-bold border px-3 py-1 rounded-full uppercase tracking-wider mb-3 ${
                              theme === 'dark' ? 'text-[#E30013] bg-neutral-900/40 border-neutral-800' : 'text-slate-400 bg-slate-100/35 border-slate-200/30'
                            }`}>
                              即将接入
                            </span>
                            <p className="text-[9px] text-[#86868B] tracking-wide leading-relaxed">正在与云端 AI 决策中心进行高吞吐量握手...</p>
                          </div>
                        </div>

                      </div>
                    )}
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==================== Slide-out Benchmark Panel: Top 100 Banks Benchmark ==================== */}
        <AnimatePresence>
          {isBenchmarkOpen && (
            <>
              {/* Click-away Backdrop Layer */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsBenchmarkOpen(false)}
                className="absolute inset-0 bg-black/10 backdrop-blur-xs z-35 cursor-pointer"
              />

              {/* Drawer Content Area */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 220 }}
                className={`absolute inset-0 w-full h-full flex flex-col z-40 overflow-y-auto transition-all duration-500 ${
                  theme === 'dark'
                    ? 'bg-[#151518] text-white'
                    : 'bg-slate-50 text-slate-900'
                }`}
              >
                {/* 1. Header Row (as shown in the screenshot) */}
                <div className={`w-full flex items-center justify-between px-10 py-5 shrink-0 border-b transition-colors duration-300 ${
                  theme === 'dark' ? 'bg-[#18181C] border-neutral-800' : 'bg-white border-slate-200'
                }`}>
                  <div className="flex items-center gap-4">
                    {/* STANDARDS Badge */}
                    <div className={`px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-widest border rounded transition-colors duration-300 ${
                      theme === 'dark' ? 'text-neutral-400 border-neutral-700 bg-neutral-900/40' : 'text-slate-500 border-slate-300 bg-slate-50'
                    }`}>
                      STANDARDS
                    </div>
                    {/* Title */}
                    <span className={`text-[16px] font-bold tracking-tight transition-colors duration-300 ${
                      theme === 'dark' ? 'text-neutral-200' : 'text-[#1D1D1F]'
                    }`}>
                      百佳标杆银行建设体系 <span className="mx-2 text-red-500">•</span> 评级指标分类
                    </span>
                  </div>

                  {/* Top Header Actions */}
                  <div className="flex items-center gap-3.5">
                    {/* Close button harmonized with global app drawers */}
                    <button
                      onClick={() => setIsBenchmarkOpen(false)}
                      className={`flex items-center gap-1.5 px-4 py-1.5 text-[10px] font-bold border rounded-full transition-all duration-300 uppercase tracking-widest cursor-pointer font-sans hover:scale-105 active:scale-95 ${
                        theme === 'dark'
                          ? 'text-neutral-400 hover:text-[#E30013] bg-neutral-900/40 hover:bg-neutral-900/80 border-neutral-700/60 hover:border-red-500/20 shadow-[0_2px_8px_rgba(0,0,0,0.2)]'
                          : 'text-slate-500 hover:text-[#E30013] bg-white/40 hover:bg-white/70 border border-slate-200/80 hover:border-red-500/20 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_12px_rgba(227,0,19,0.06)]'
                      }`}
                    >
                      CLOSE <X size={11} strokeWidth={2.5} className="ml-0.5" />
                    </button>
                  </div>
                </div>

                {/* 2. Sliding Indicator Navigation Bar */}
                <div className={`w-full grid grid-cols-2 md:grid-cols-6 shrink-0 border-b transition-colors duration-300 ${
                  theme === 'dark' ? 'bg-[#121215] border-neutral-800/80' : 'bg-slate-50/50 border-slate-200/80'
                }`}>
                  {benchmarkTabs.map((tab, idx) => {
                    const isActive = activeBenchmarkTab === idx;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveBenchmarkTab(idx)}
                        className={`relative flex flex-col items-center justify-center py-2 px-3 transition-all duration-300 cursor-pointer border-r last:border-r-0 ${
                          theme === 'dark' ? 'border-neutral-800/60' : 'border-slate-200/60'
                        } ${
                          isActive
                            ? theme === 'dark'
                              ? 'bg-[#18181C] text-white border-t-2 border-t-[#E30013]'
                              : 'bg-white text-slate-900 border-t-2 border-t-[#E30013] shadow-xs'
                            : theme === 'dark'
                              ? 'hover:bg-neutral-900/30 text-neutral-400'
                              : 'hover:bg-slate-100/50 text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        {/* ID */}
                        <span className={`text-[9px] font-bold tracking-widest uppercase mb-0.5 transition-colors duration-300 ${
                          isActive ? 'text-red-500' : 'text-slate-400'
                        }`}>
                          {tab.id}
                        </span>
                        {/* Name */}
                        <span className={`text-[13px] font-bold mb-0.5 transition-colors duration-300 ${
                          isActive ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-neutral-400'
                        }`}>
                          {tab.name}
                        </span>
                        {/* Score (Centered below) */}
                        <span className={`text-[11px] font-extrabold transition-colors duration-300 ${
                          isActive ? 'text-[#E30013]' : 'text-slate-400 dark:text-neutral-500'
                        }`}>
                          {tab.score}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* 3. Main Content Area */}
                <div className="flex-1 w-full max-w-6xl mx-auto px-6 py-4 flex flex-col justify-center items-center">
                  {/* Breadcrumb section: 指标档案 / I-1 环境设施 */}
                  <div className="mb-4 text-center shrink-0">
                    <p className={`text-[12px] font-bold tracking-widest transition-colors duration-300 ${
                      theme === 'dark' ? 'text-neutral-400' : 'text-slate-400'
                    }`}>
                      指标档案 <span className="mx-1.5 font-normal text-slate-300">/</span> {benchmarkTabs[activeBenchmarkTab].id} {benchmarkTabs[activeBenchmarkTab].name}
                    </p>
                  </div>

                  {/* Cards Grid */}
                  <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
                    {benchmarkTabs[activeBenchmarkTab].cards.map((card, cardIdx) => {
                      const isEditingThisCard = editingCard && editingCard.tabIdx === activeBenchmarkTab && editingCard.cardIdx === cardIdx;
                      
                      return (
                        <motion.div
                          key={cardIdx}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: cardIdx * 0.08, duration: 0.35 }}
                          className={`relative group rounded-[18px] overflow-hidden border transition-all duration-300 ${
                            isEditingThisCard ? '' : 'hover:-translate-y-1 hover:shadow-lg'
                          } ${
                            theme === 'dark'
                              ? 'bg-[#1C1C1E] border-neutral-800 hover:border-neutral-700 hover:shadow-black/30'
                              : 'bg-white border-slate-100 hover:border-slate-200 hover:shadow-slate-200/30'
                          }`}
                        >
                          {/* Top-Right "Edit" Button (hidden by default, shown on hover when not actively editing) */}
                          {!isEditingThisCard && (
                            <button
                              onClick={() => {
                                setEditingCard({ tabIdx: activeBenchmarkTab, cardIdx });
                                setEditTitle(card.title);
                                setEditDesc(card.desc);
                                setEditImg(card.img);
                              }}
                              className={`absolute right-3 top-3 z-30 flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md border backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer shadow-sm ${
                                theme === 'dark'
                                  ? 'bg-neutral-900/80 hover:bg-neutral-900 border-neutral-700/60 text-neutral-200 hover:text-[#E30013]'
                                  : 'bg-white/80 hover:bg-white border-slate-200 text-slate-600 hover:text-[#E30013]'
                              }`}
                              title="编辑本张卡片的图文内容"
                            >
                              <Edit2 size={10} />
                              编辑
                            </button>
                          )}

                          {/* Card Image Container */}
                          <div className="w-full h-[140px] md:h-[150px] overflow-hidden relative">
                            <img
                              src={isEditingThisCard ? editImg : card.img}
                              alt={card.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            {/* Ambient shadow gradient on image */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />

                            {/* Image URL editor input and local upload (rendered only in Edit mode) */}
                            {isEditingThisCard && (
                              <div className="absolute inset-x-2 bottom-2 bg-black/85 backdrop-blur-md rounded-lg p-1 flex items-center gap-1.5 border border-white/20 shadow-lg z-30">
                                <ImageIcon size={12} className="text-neutral-400 shrink-0 ml-1.5" />
                                <input
                                  type="text"
                                  value={editImg}
                                  onChange={(e) => setEditImg(e.target.value)}
                                  placeholder="输入链接 或 本地上传..."
                                  className="flex-1 bg-transparent border-none text-[10px] text-white outline-none placeholder-neutral-500 font-sans font-medium min-w-0"
                                />
                                <label className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#E30013] hover:bg-[#FF1E27] active:scale-95 text-white text-[9.5px] font-extrabold cursor-pointer transition-all shrink-0">
                                  <Upload size={10} />
                                  <span>上传</span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                      const file = e.target.files?.[0];
                                      if (file) {
                                        const reader = new FileReader();
                                        reader.onloadend = () => {
                                          if (typeof reader.result === 'string') {
                                            setEditImg(reader.result);
                                          }
                                        };
                                        reader.readAsDataURL(file);
                                      }
                                    }}
                                    className="hidden"
                                  />
                                </label>
                              </div>
                            )}
                          </div>

                          {/* Card Content (Dynamic switch based on edit status) */}
                          <div className="p-5">
                            {isEditingThisCard ? (
                              <div className="space-y-3">
                                {/* Title Input */}
                                <div>
                                  <label className="block text-[9px] font-extrabold text-slate-400 dark:text-neutral-500 uppercase tracking-widest mb-1 font-mono">
                                    卡片标题
                                  </label>
                                  <input
                                    type="text"
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                    placeholder="输入卡片标题..."
                                    className={`w-full text-[13px] font-extrabold px-2.5 py-1.5 rounded-lg border focus:outline-none transition-all ${
                                      theme === 'dark'
                                        ? 'bg-neutral-900 border-neutral-800 text-white focus:border-red-500/50'
                                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-[#E30013]/50'
                                    }`}
                                  />
                                </div>

                                {/* Description Input */}
                                <div>
                                  <label className="block text-[9px] font-extrabold text-slate-400 dark:text-neutral-500 uppercase tracking-widest mb-1 font-mono">
                                    简介说明文字
                                  </label>
                                  <textarea
                                    value={editDesc}
                                    onChange={(e) => setEditDesc(e.target.value)}
                                    placeholder="输入简洁说明..."
                                    rows={3}
                                    className={`w-full text-[11px] leading-relaxed px-2.5 py-1.5 rounded-lg border focus:outline-none resize-none transition-all ${
                                      theme === 'dark'
                                        ? 'bg-neutral-900 border-neutral-800 text-neutral-300 focus:border-red-500/50'
                                        : 'bg-slate-50 border-slate-200 text-slate-600 focus:border-[#E30013]/50'
                                    }`}
                                  />
                                </div>

                                {/* Action Buttons */}
                                <div className="flex items-center gap-2 pt-1">
                                  <button
                                    onClick={async () => {
                                      const persistedImg = await persistImageSourceInCode(
                                        `benchmark.${activeBenchmarkTab}.${cardIdx}`,
                                        editImg,
                                      );
                                      const updatedTabs = [...benchmarkTabs];
                                      updatedTabs[activeBenchmarkTab].cards[cardIdx] = {
                                        title: editTitle,
                                        desc: editDesc,
                                        img: persistedImg
                                      };
                                      setBenchmarkTabs(updatedTabs);
                                      safeLocalStorage.setItem("benchmark_tabs_data", JSON.stringify(updatedTabs));
                                      setEditingCard(null);
                                    }}
                                    className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-extrabold text-white bg-[#E30013] hover:bg-[#FF1E27] shadow-sm transition-colors cursor-pointer"
                                  >
                                    <Save size={11} />
                                    提交保存
                                  </button>
                                  <button
                                    onClick={() => setEditingCard(null)}
                                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                                      theme === 'dark'
                                        ? 'border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-800'
                                        : 'border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                                    }`}
                                  >
                                    取消
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                {/* Title */}
                                <h3 className={`text-[15px] font-extrabold tracking-tight mb-2 transition-colors duration-300 ${
                                  theme === 'dark' ? 'text-neutral-100 group-hover:text-red-400' : 'text-[#1D1D1F] group-hover:text-[#E30013]'
                                }`}>
                                  {card.title}
                                </h3>
                                {/* Description */}
                                <p className={`text-[11px] leading-relaxed transition-colors duration-300 ${
                                  theme === 'dark' ? 'text-neutral-400' : 'text-slate-500'
                                }`}>
                                  {card.desc}
                                </p>
                              </>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Immersive Video Player Modal */}
        <AnimatePresence>
          {isPlayingVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPlayingVideo(false)}
              className="absolute inset-0 bg-black/95 z-50 flex items-center justify-center p-8 backdrop-blur-md"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsPlayingVideo(false)}
                className="absolute top-6 right-6 text-white/75 hover:text-white transition-colors cursor-pointer bg-white/10 hover:bg-white/20 p-3 rounded-full outline-none border-none z-[100] flex items-center justify-center"
                aria-label="Close Video"
              >
                <X size={20} />
              </button>

              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                className="relative w-full max-w-4xl aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.8)] bg-black"
                onClick={(e) => e.stopPropagation()}
              >
                <video
                  src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E5%BC%80%E5%B1%8F%E6%89%93%E6%8B%9B%E5%91%BC%E5%8A%A8%E7%94%BB.mp4"
                  autoPlay
                  controls
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                  onEnded={() => setIsPlayingVideo(false)}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showCarVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCarVideo(false)}
              className="absolute inset-0 bg-black/95 z-50 flex items-center justify-center p-8 backdrop-blur-md"
            >
              {/* Close Button */}
              <button 
                onClick={() => setShowCarVideo(false)}
                className="absolute top-6 right-6 text-white/75 hover:text-white transition-colors cursor-pointer bg-white/10 hover:bg-white/20 p-3 rounded-full outline-none border-none z-[100] flex items-center justify-center"
                aria-label="Close Video"
              >
                <X size={20} />
              </button>

              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                className="relative w-full max-w-4xl aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.8)] bg-black"
                onClick={(e) => e.stopPropagation()}
              >
                <video
                  src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%AD%E8%BD%A6.mp4"
                  autoPlay
                  controls
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                  onEnded={() => setShowCarVideo(false)}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showHomeVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHomeVideo(false)}
              className="absolute inset-0 bg-black/95 z-50 flex items-center justify-center p-8 backdrop-blur-md"
            >
              <button 
                onClick={() => setShowHomeVideo(false)}
                className="absolute top-6 right-6 text-white/75 hover:text-white transition-colors cursor-pointer bg-white/10 hover:bg-white/20 p-3 rounded-full outline-none border-none z-[100] flex items-center justify-center"
                aria-label="Close Video"
              >
                <X size={20} />
              </button>

              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                className="relative w-full max-w-4xl aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.8)] bg-black"
                onClick={(e) => e.stopPropagation()}
              >
                <video
                  src="https://raw.githubusercontent.com/Harrian-moo/design-assets/main/images/AI%20BANK/%E8%B4%AD%E6%88%BF.mp4"
                  autoPlay
                  controls
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                  onEnded={() => setShowHomeVideo(false)}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
