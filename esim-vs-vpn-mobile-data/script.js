const modes = {
  vpn: {
    terminal: `route --mode vpn
local_wifi: required
vpn_server: visible_to_local_network
exit_ip: depends_on_vpn
disconnect: close_app_or_network`,
    stages: ["设备", "本地 Wi-Fi / 家宽", "VPN 服务器", "国际应用"],
    copy: "VPN 需要先连接本地网络，再连 VPN 服务器。本地网络侧通常能看到 VPN 服务器 IP、连接时间和流量大小。"
  },
  esim: {
    terminal: `route --mode esim
local_wifi: bypassed
mobile_data: active
exit_ip: native_multi_region
disconnect: airplane_mode`,
    stages: ["设备", "eSIM 移动数据", "原生出口 IP", "国际应用"],
    copy: "esimka.top eSIM 漫游数据不依赖家宽或公共 Wi-Fi，直接走移动数据链路；需要断开时可开启飞行模式或关闭该 eSIM 数据线路。"
  }
};

const stageIds = ["stageA", "stageB", "stageC", "stageD"];
document.querySelectorAll(".mode-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".mode-btn").forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    const data = modes[button.dataset.mode];
    document.getElementById("terminalText").textContent = data.terminal;
    stageIds.forEach((id, index) => {
      document.getElementById(id).textContent = data.stages[index];
      document.getElementById(id).classList.toggle("active", index === 3 || (button.dataset.mode === "esim" && index === 2));
    });
    document.getElementById("pathCopy").textContent = data.copy;
  });
});

const details = {
  wifi: ["不走家宽 / 办公室 Wi-Fi / 公共 Wi-Fi 出口", "eSIM 漫游数据走独立移动数据链路，减少本地网络侧“连接某 VPN 服务器”的明显记录。"],
  disconnect: ["飞行模式快速断开", "需要断开时，可以直接开启飞行模式或关闭该 eSIM 数据线路，控制点更直接。"],
  account: ["合规边界必须保留", "eSIM 不是绝对匿名。运营商、平台账号、设备系统、App 权限、支付方式和所在地法律要求都可能影响隐私与可追溯性。"]
};
document.querySelectorAll(".switch").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".switch").forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    const [title, copy] = details[button.dataset.detail];
    document.getElementById("detailCard").innerHTML = `<h3>${title}</h3><p>${copy}</p>`;
  });
});

document.querySelectorAll(".exit-map button").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("exitOutput").textContent = button.dataset.exit;
  });
});

document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => document.querySelector(button.dataset.scroll).scrollIntoView({ behavior: "smooth" }));
});
