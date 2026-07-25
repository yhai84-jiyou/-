export interface Category {
  name: string;
  sub: string[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  sales: number;
  tags: string[];
  shop: string;
}

export const categories: Category[] = [
  { name: "手机数码", sub: ["手机", "摄影摄像", "数码配件", "智能设备"] },
  { name: "电脑办公", sub: ["笔记本", "平板电脑", "外设产品", "组装电脑"] },
  { name: "家用电器", sub: ["电视", "空调", "洗衣机", "厨房小电"] },
  { name: "运动户外", sub: ["运动鞋包", "运动服饰", "户外装备", "健身训练"] },
  { name: "服饰鞋包", sub: ["女装", "男装", "流行男鞋", "精品女鞋"] },
  { name: "美妆护肤", sub: ["面部护肤", "香水彩妆", "美发护发", "男士护理"] },
  { name: "母婴童装", sub: ["奶粉", "营养辅食", "尿裤湿巾", "童装童鞋"] },
  { name: "家居家装", sub: ["家具", "灯具", "家纺", "生活日用"] },
  { name: "食品生鲜", sub: ["新鲜水果", "海鲜水产", "休闲零食", "中外名酒"] },
  { name: "图书文娱", sub: ["少儿图书", "文学小说", "艺术人文", "教育考试"] },
];

export const products: Product[] = [
  {
    id: "1",
    name: "索尼（SONY）WH-1000XM4 头戴式无线蓝牙降噪耳机",
    price: 1999,
    originalPrice: 2499,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800",
    sales: 15420,
    tags: ["自营", "降噪", "分期免息"],
    shop: "索尼官方旗舰店"
  },
  {
    id: "2",
    name: "Apple iPhone 15 Pro (A3104) 256GB 原色钛金属 支持移动联通电信5G 双卡双待手机",
    price: 7999,
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800",
    sales: 58000,
    tags: ["自营", "新品", "白条免息"],
    shop: "Apple产品自营旗舰店"
  },
  {
    id: "3",
    name: "耐克 NIKE AIR FORCE 1 '07 空军一号 男子运动鞋 休闲鞋",
    price: 749,
    originalPrice: 749,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    sales: 24000,
    tags: ["包邮", "经典款"],
    shop: "NIKE官方旗舰店"
  },
  {
    id: "4",
    name: "【京品家电】海尔（Haier）513升 变频风冷无霜 十字对开门冰箱 抗菌保鲜",
    price: 3499,
    originalPrice: 4299,
    image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&q=80&w=800",
    sales: 8900,
    tags: ["家电下乡", "一级能效", "自营"],
    shop: "海尔自营旗舰店"
  },
  {
    id: "5",
    name: "兰蔻 (LANCOME) 菁纯臻颜面霜 轻盈版 60ml 修护抗老",
    price: 2890,
    image: "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?auto=format&fit=crop&q=80&w=800",
    sales: 3200,
    tags: ["自营", "买送正装量", "包税"],
    shop: "兰蔻自营官方旗舰店"
  },
  {
    id: "6",
    name: "任天堂（Nintendo）Switch NS掌上游戏机 续航加强版 红蓝主机",
    price: 1899,
    originalPrice: 2099,
    image: "https://images.unsplash.com/photo-1578308892490-bdfe7fd9f939?auto=format&fit=crop&q=80&w=800",
    sales: 41000,
    tags: ["国行", "一年质保"],
    shop: "任天堂官方旗舰店"
  },
  {
    id: "7",
    name: "戴森(Dyson) HD15 新一代吹风机 负离子 顺滑防飞翘",
    price: 3199,
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800",
    sales: 12000,
    tags: ["自营", "爆款"],
    shop: "戴森官方旗舰店"
  },
  {
    id: "8",
    name: "罗技（Logitech）MX Master 3S 无线蓝牙鼠标 办公鼠标",
    price: 799,
    originalPrice: 899,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800",
    sales: 9500,
    tags: ["自营", "人体工学", "静音"],
    shop: "罗技自营旗舰店"
  },
  {
    id: "9",
    name: "飞利浦（PHILIPS）电动牙刷 钻石声波震动 软毛情侣礼盒",
    price: 899,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    sales: 21000,
    tags: ["新品", "官方直发"],
    shop: "飞利浦官方旗舰店"
  },
  {
    id: "10",
    name: "小米（MI）米家空气净化器 4Pro 除甲醛除菌 智能家用",
    price: 1099,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1582736412497-2a074092497c?auto=format&fit=crop&q=80&w=800",
    sales: 34000,
    tags: ["百亿补贴", "次日达"],
    shop: "小米商城官方"
  }
];
