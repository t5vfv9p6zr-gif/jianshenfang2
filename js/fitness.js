const courses = [
    {
        id: "strength", title: "力量基础", coach: "周启峰", specialty: "力量训练",
        day: 1, time: "18:30", room: "力量区",
        intro: "从握杠、站距和呼吸开始，分组练习深蹲与硬拉。"
    },
    {
        id: "yoga", title: "流动瑜伽", coach: "林舒宁", specialty: "瑜伽",
        day: 3, time: "19:00", room: "身心教室",
        intro: "跟随呼吸完成站姿、平衡和垫上舒展。"
    },
    {
        id: "cycle", title: "节奏骑行", coach: "许晨曦", specialty: "动感单车",
        day: 6, time: "10:00", room: "单车房",
        intro: "调好座椅，从平路巡航逐步过渡到节奏爬坡。"
    },
    {
        id: "boxing", title: "拳击步法", coach: "陈锐", specialty: "拳击",
        day: 2, time: "18:00", room: "搏击区",
        intro: "练习基本站姿、滑步与直拳组合。"
    },
    {
        id: "pilates", title: "核心普拉提", coach: "沈若琳", specialty: "普拉提",
        day: 4, time: "18:30", room: "身心教室",
        intro: "通过垫上练习感受骨盆稳定与核心控制。"
    },
    {
        id: "hiit", title: "间歇体能", coach: "赵劲松", specialty: "HIIT",
        day: 5, time: "19:30", room: "综合训练区",
        intro: "用短时训练与主动休息交替完成循环。"
    },
    {
        id: "crossfit", title: "综合体能循环", coach: "高峻", specialty: "CrossFit",
        day: 1, time: "19:30", room: "综合训练区",
        intro: "分站练习划船、壶铃和自重动作。"
    },
    {
        id: "combat", title: "节奏搏击操", coach: "韩飞", specialty: "搏击操",
        day: 2, time: "19:30", room: "团操室",
        intro: "跟随音乐串联出拳、提膝和侧移。"
    },
    {
        id: "functional", title: "日常动作训练", coach: "梁浩宇", specialty: "功能性训练",
        day: 3, time: "18:00", room: "综合训练区",
        intro: "练习跨步、推拉和负重行走。"
    },
    {
        id: "shape", title: "形体与姿态", coach: "苏雅晴", specialty: "形体塑造",
        day: 4, time: "10:00", room: "身心教室",
        intro: "通过站姿控制和弹力带练习改善动作协调。"
    },
    {
        id: "dance", title: "活力舞蹈", coach: "唐悦", specialty: "舞蹈健身",
        day: 5, time: "18:00", room: "团操室",
        intro: "从基础步伐开始，随音乐完成一段组合。"
    },
    {
        id: "trx", title: "悬吊稳定训练", coach: "叶敏", specialty: "TRX悬吊",
        day: 6, time: "15:00", room: "综合训练区",
        intro: "借助悬吊带练习划船、下蹲与核心稳定。"
    }
];

const params = new URLSearchParams(location.search);
const course = courses.find(item => item.id === params.get("course")) || courses[0];
const weekday = day => "周" + "日一二三四五六"[day];
const portrait = item => "images/" + item.coach + "-" + item.specialty + ".jpg";

function nextDate(item) {
    const now = new Date();
    const date = new Date(now);
    date.setDate(date.getDate() + (item.day - now.getDay() + 7) % 7);
    const [hours, minutes] = item.time.split(":").map(Number);
    date.setHours(hours, minutes, 0, 0);
    if (date <= now) date.setDate(date.getDate() + 7);
    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");
}


const courseLevels = {
    strength: "适合零基础 · 中等强度",
    yoga: "适合零基础 · 低强度",
    cycle: "适合零基础 · 中等强度",
    boxing: "适合零基础 · 中等强度",
    pilates: "适合零基础 · 低强度",
    hiit: "建议有运动基础 · 较高强度",
    crossfit: "建议有运动基础 · 较高强度",
    combat: "适合零基础 · 中等强度",
    functional: "适合零基础 · 低强度",
    shape: "适合零基础 · 低强度",
    dance: "适合零基础 · 中等强度",
    trx: "建议有运动基础 · 中等强度"
};

function selectedDate(item) {
    const date = params.get("date");
    if (date === null) return nextDate(item); // 兼容旧链接：未指定日期时取下一场。
    if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(date)) return null;
    const start = new Date(classTime(date, item));
    const [year, month, day] = date.split("-").map(Number);
    if (start.getFullYear() !== year || start.getMonth() + 1 !== month ||
        start.getDate() !== day || start.getDay() !== item.day || date > nextDate(item)) return null;
    return date;
}

function sessionQuery(item, date) {
    return "course=" + encodeURIComponent(item.id) + "&date=" + encodeURIComponent(date);
}

function currentUser() {
    return sessionStorage.getItem("lijian.user");
}

async function passwordHash(user, password) {
    const bytes = new TextEncoder().encode(user + ":" + password);
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(hash)).join(".");
}

function storageKey(key) {
    const user = currentUser();
    return user ? "lijian.member." + user + "." + key : "lijian." + key;
}

function readSaved(key, fallback) {
    const value = localStorage.getItem(storageKey(key));
    return value ? JSON.parse(value) : fallback;
}

function save(key, value) {
    localStorage.setItem(storageKey(key), JSON.stringify(value));
}

// 课堂演示：方案、预约和登录状态只保存在当前浏览器。
const memberPlans = [
    { key: "trial", title: "单次体验", price: 39, days: 0 },
    { key: "monthly", title: "月度训练", price: 199, days: 30 },
    { key: "long", title: "长期训练", price: 999, days: 180 }
];

function classTime(date, item) {
    return new Date(date + "T" + item.time + ":00").getTime();
}

function activateMembership(plan) {
    const now = new Date();
    const expires = new Date(now);
    expires.setDate(now.getDate() + plan.days);
    return {
        id: String(now.getTime()),
        key: plan.key,
        plan: plan.title,
        price: plan.price,
        expiresAt: plan.days === 0 ? null : expires.getTime()
    };
}

function memberStatus(membership, bookings, scheduledAt) {
    if (!membership) return "请先开通会员方案。";
    if (!membership.id) return "这是旧版模拟方案，请重新开通后再预约。";

    if (membership.key === "trial") {
        // 体验方案可预约一次；开课前取消会移除该记录，次数自动恢复。
        const used = bookings.some(item => item.membershipId === membership.id);
        return used ? "单次体验的预约次数已用完。" : "";
    }

    if (!membership.expiresAt || Date.now() >= membership.expiresAt) {
        return "你的会员方案已到期，请重新开通。";
    }

    if (scheduledAt && scheduledAt >= membership.expiresAt) {
        return "此场次在你的会员有效期之外，请换一场或重新开通。";
    }

    return "";
}

function memberSummary(membership, bookings) {
    if (!membership || !membership.id) return "暂无有效方案，请前往会员方案页开通";
    if (membership.key === "trial") {
        return membership.plan + " · 剩余 " + (memberStatus(membership, bookings) ? 0 : 1) + " 次";
    }
    const expiry = new Date(membership.expiresAt).toLocaleDateString("zh-CN");
    return membership.plan + " · 到期日 " + expiry + (memberStatus(membership, bookings) ? "（已到期）" : "");
}

