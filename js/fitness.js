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
