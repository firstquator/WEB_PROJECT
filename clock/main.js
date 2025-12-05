const hour_div = document.querySelector(".hour");
const minute_div = document.querySelector(".minute");
const second_div = document.querySelector(".second");

function updateTime() {
    const now = new Date();

    hour = now.getHours();
    minute = now.getMinutes();
    second = now.getSeconds();

    hour_div.textContent = hour < 10 ? "0" + hour : hour;
    minute_div.textContent = minute < 10 ? "0" + minute : minute;
    second_div.textContent = second < 10 ? "0" + second : second;
}

// 1초 마다 실행
setInterval(updateTime, 1000);