// 全球美食数据 — 覆盖六大洲主要城市
const FOOD_DATA = [
  // ===== 亚洲 =====
  { city: '北京', country: '中国', continent: '亚洲', lat: 39.9, lng: 116.4, food: '烤鸭', emoji: '🦆' },
  { city: '成都', country: '中国', continent: '亚洲', lat: 30.6, lng: 104.1, food: '火锅', emoji: '🍲' },
  { city: '上海', country: '中国', continent: '亚洲', lat: 31.2, lng: 121.5, food: '小笼包', emoji: '🥟' },
  { city: '广州', country: '中国', continent: '亚洲', lat: 23.1, lng: 113.3, food: '早茶', emoji: '🫖' },
  { city: '西安', country: '中国', continent: '亚洲', lat: 34.3, lng: 108.9, food: '肉夹馍', emoji: '🥙' },
  { city: '东京', country: '日本', continent: '亚洲', lat: 35.7, lng: 139.7, food: '寿司', emoji: '🍣' },
  { city: '大阪', country: '日本', continent: '亚洲', lat: 34.7, lng: 135.5, food: '章鱼烧', emoji: '🐙' },
  { city: '首尔', country: '韩国', continent: '亚洲', lat: 37.6, lng: 127.0, food: '泡菜', emoji: '🥬' },
  { city: '曼谷', country: '泰国', continent: '亚洲', lat: 13.8, lng: 100.5, food: '冬阴功', emoji: '🍜' },
  { city: '河内', country: '越南', continent: '亚洲', lat: 21.0, lng: 105.9, food: '河粉', emoji: '🍲' },
  { city: '新加坡', country: '新加坡', continent: '亚洲', lat: 1.4, lng: 103.8, food: '海南鸡饭', emoji: '🍗' },
  { city: '孟买', country: '印度', continent: '亚洲', lat: 19.1, lng: 72.9, food: '咖喱', emoji: '🍛' },
  { city: '德里', country: '印度', continent: '亚洲', lat: 28.6, lng: 77.2, food: '烤饼', emoji: '🫓' },
  { city: '伊斯坦布尔', country: '土耳其', continent: '亚洲', lat: 41.0, lng: 29.0, food: '烤肉串', emoji: '🍢' },
  { city: '台北', country: '中国台湾', continent: '亚洲', lat: 25.0, lng: 121.5, food: '牛肉面', emoji: '🍜' },
  { city: '香港', country: '中国香港', continent: '亚洲', lat: 22.3, lng: 114.2, food: '菠萝包', emoji: '🍞' },

  // ===== 欧洲 =====
  { city: '巴黎', country: '法国', continent: '欧洲', lat: 48.9, lng: 2.4, food: '羊角面包', emoji: '🥐' },
  { city: '罗马', country: '意大利', continent: '欧洲', lat: 41.9, lng: 12.5, food: '披萨', emoji: '🍕' },
  { city: '那不勒斯', country: '意大利', continent: '欧洲', lat: 40.9, lng: 14.3, food: '意面', emoji: '🍝' },
  { city: '马德里', country: '西班牙', continent: '欧洲', lat: 40.4, lng: -3.7, food: '海鲜饭', emoji: '🥘' },
  { city: '巴塞罗那', country: '西班牙', continent: '欧洲', lat: 41.4, lng: 2.2, food: 'Tapas', emoji: '🫒' },
  { city: '伦敦', country: '英国', continent: '欧洲', lat: 51.5, lng: -0.1, food: '炸鱼薯条', emoji: '🐟' },
  { city: '柏林', country: '德国', continent: '欧洲', lat: 52.5, lng: 13.4, food: '香肠', emoji: '🌭' },
  { city: '慕尼黑', country: '德国', continent: '欧洲', lat: 48.1, lng: 11.6, food: '猪肘', emoji: '🍖' },
  { city: '维也纳', country: '奥地利', continent: '欧洲', lat: 48.2, lng: 16.4, food: '炸猪排', emoji: '🥩' },
  { city: '布鲁塞尔', country: '比利时', continent: '欧洲', lat: 50.9, lng: 4.4, food: '华夫饼', emoji: '🧇' },
  { city: '阿姆斯特丹', country: '荷兰', continent: '欧洲', lat: 52.4, lng: 4.9, food: '奶酪', emoji: '🧀' },
  { city: '苏黎世', country: '瑞士', continent: '欧洲', lat: 47.4, lng: 8.5, food: '巧克力', emoji: '🍫' },
  { city: '雅典', country: '希腊', continent: '欧洲', lat: 37.98, lng: 23.7, food: '烤羊肉', emoji: '🍖' },
  { city: '莫斯科', country: '俄罗斯', continent: '欧洲', lat: 55.8, lng: 37.6, food: '罗宋汤', emoji: '🥣' },

  // ===== 北美洲 =====
  { city: '纽约', country: '美国', continent: '北美洲', lat: 40.7, lng: -74.0, food: '汉堡', emoji: '🍔' },
  { city: '洛杉矶', country: '美国', continent: '北美洲', lat: 34.1, lng: -118.2, food: '墨西哥卷', emoji: '🌯' },
  { city: '芝加哥', country: '美国', continent: '北美洲', lat: 41.9, lng: -87.6, food: '深盘披萨', emoji: '🍕' },
  { city: '新奥尔良', country: '美国', continent: '北美洲', lat: 30.0, lng: -90.1, food: '秋葵浓汤', emoji: '🥣' },
  { city: '墨西哥城', country: '墨西哥', continent: '北美洲', lat: 19.4, lng: -99.1, food: 'Taco', emoji: '🌮' },
  { city: '蒙特利尔', country: '加拿大', continent: '北美洲', lat: 45.5, lng: -73.6, food: '肉汁芝士薯条', emoji: '🍟' },

  // ===== 南美洲 =====
  { city: '布宜诺斯艾利斯', country: '阿根廷', continent: '南美洲', lat: -34.6, lng: -58.4, food: '烤牛排', emoji: '🥩' },
  { city: '圣保罗', country: '巴西', continent: '南美洲', lat: -23.6, lng: -46.6, food: '烤肉', emoji: '🍖' },
  { city: '里约热内卢', country: '巴西', continent: '南美洲', lat: -22.9, lng: -43.2, food: '黑豆饭', emoji: '🫘' },
  { city: '利马', country: '秘鲁', continent: '南美洲', lat: -12.0, lng: -77.0, food: '酸橘汁腌鱼', emoji: '🐟' },
  { city: '波哥大', country: '哥伦比亚', continent: '南美洲', lat: 4.7, lng: -74.1, food: '油炸饺', emoji: '🥟' },

  // ===== 非洲 =====
  { city: '开罗', country: '埃及', continent: '非洲', lat: 30.0, lng: 31.2, food: '鹰嘴豆泥', emoji: '🫘' },
  { city: '卡萨布兰卡', country: '摩洛哥', continent: '非洲', lat: 33.6, lng: -7.6, food: '塔吉锅', emoji: '🍲' },
  { city: '拉各斯', country: '尼日利亚', continent: '非洲', lat: 6.5, lng: 3.4, food: '焦烤大蕉', emoji: '🍌' },
  { city: '开普敦', country: '南非', continent: '非洲', lat: -33.9, lng: 18.4, food: 'Biltong', emoji: '🥓' },
  { city: '亚的斯亚贝巴', country: '埃塞俄比亚', continent: '非洲', lat: 9.0, lng: 38.7, food: '英杰拉', emoji: '🫓' },
  { city: '内罗毕', country: '肯尼亚', continent: '非洲', lat: -1.3, lng: 36.8, food: '烤玉米', emoji: '🌽' },

  // ===== 大洋洲 =====
  { city: '悉尼', country: '澳大利亚', continent: '大洋洲', lat: -33.9, lng: 151.2, food: '肉馅饼', emoji: '🥧' },
  { city: '墨尔本', country: '澳大利亚', continent: '大洋洲', lat: -37.8, lng: 145.0, food: '牛油果吐司', emoji: '🥑' },
  { city: '奥克兰', country: '新西兰', continent: '大洋洲', lat: -36.9, lng: 174.8, food: '烤羊腿', emoji: '🍖' },
];
