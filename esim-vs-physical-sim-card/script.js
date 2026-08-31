const topics = {
  delivery: ["等邮寄、等收件、等激活", "实体卡适合不想配置手机的人，但临近出发时容易被物流和收件地址卡住。", "24 小时自动发货，扫码安装", "原生 eSIM 手机可在线交付后安装；不支持 eSIM 的设备，也可了解 eSIM 转实体卡写入方案。"],
  privacy: ["需要填写收件信息", "实体卡通常需要线下收件，地址和物流信息会增加一个额外环节。", "无需邮寄，减少线下信息暴露", "在线交付激活信息，减少等待，也减少实体收件信息暴露。"],
  price: ["容易只看套餐总价", "实体卡常把卡费、邮费、套餐有效期混在一起，横向比较不直观。", "低至 3.5 CNY/G", "把价格拆到每 GB，看长期备用、高频使用和热点共享时更清楚。"],
  number: ["频繁换卡可能换号", "一次性卡更适合短期旅行，但长期账号验证会遇到号码连续性问题。", "续费保留原号码继续收短信", "适合长期备用、账号验证、港区应用登录和香港号码短信接收场景。"],
  device: ["实体卡看似通用", "传统实体卡容易插上即用，但仍要看频段、实名、套餐覆盖和物流。", "eSIM 直装 + 转实体卡路线", "支持 eSIM 的手机直接装；不支持 eSIM 的设备可了解 eSIM 转实体卡方案。"]
};

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
    const data = topics[button.dataset.topic];
    document.getElementById("physical-title").textContent = data[0];
    document.getElementById("physical-copy").textContent = data[1];
    document.getElementById("esim-title").textContent = data[2];
    document.getElementById("esim-copy").textContent = data[3];
  });
});

const gbRange = document.getElementById("gbRange");
const gbValue = document.getElementById("gbValue");
const costValue = document.getElementById("costValue");
gbRange.addEventListener("input", () => {
  const gb = Number(gbRange.value);
  gbValue.textContent = gb;
  costValue.textContent = `${(gb * 3.5).toFixed(1)} CNY`;
});

const routeText = {
  native: ["直接购买套餐，获取激活信息，扫码安装。", "适合 iPhone、Pixel、三星等支持 eSIM 的设备。安装前确认手机无运营商网络锁，按页面说明开启数据漫游。"],
  adapter: ["搜索 eSIM 转实体卡方案，确认兼容后写入使用。", "适合不支持原生 eSIM 的设备。购买前和写卡商家确认机型、卡片、写入方式和套餐兼容性。"]
};
document.querySelectorAll(".route-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".route-btn").forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    const [title, copy] = routeText[button.dataset.route];
    document.getElementById("routeOutput").innerHTML = `<h3>${title}</h3><p>${copy}</p>`;
  });
});

document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => document.querySelector(button.dataset.scroll).scrollIntoView({ behavior: "smooth" }));
});
