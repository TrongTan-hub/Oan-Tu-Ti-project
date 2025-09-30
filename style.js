const VALUES = [
  { id: "scissor", value: "✌️" },
  { id: "rock", value: "✊" },
  { id: "paper", value: "🖐" },
];
let i = 0;
let handleChange = () => {
  let computer = document.querySelector("#computer");
  computer.innerHTML = VALUES[i].value;
  computer.dataset.id = VALUES[i].id;
  i++;
  if (i == 3) {
    i = 0;
  }
};
let interval = setInterval(handleChange, 100);
const compare = (idPlayer, idComputer) => {
  let indexPlayer = VALUES.findIndex((item) => item.id === idPlayer);
  let indexComputer = VALUES.findIndex((item) => item.id === idComputer);
  let check = indexPlayer - indexComputer;
  if (check == 1 || check == -2) return 1;
  else if (check == 0) return 0;
  else return -1;
};
let Playeritems = document.querySelectorAll(".user");
Playeritems.forEach((item) => {
  item.addEventListener("click", (event) => {
    // 1.dừng máy lại
    clearInterval(interval);
    // 2.duyệt danh sách xóa activated
    Playeritems.forEach((_item) => {
      _item.classList.remove("activated");
    });
    // 3.thêm activated
    event.target.classList.add("activated");
    // 4.lấy id của thằng vừa nhắn và id của máy để so sánh
    let idPlayer = event.target.id;
    let idcomputer = computer.dataset.id;
    let result = compare(idPlayer, idcomputer);
    // 5.hiển thị kết quả và nút chơi lại
    let alertDiv = document.createElement("div");
    alertDiv.className = "alert";
    let msg, color;
    if (result == 1) {
      msg = "Được mỗi nhiêu đó";
      color = "success";
    } else if (result == 0) {
      msg = "Gà ";
      color = "warning";
    } else {
      msg = "Ngu";
      color = "danger";
    }
    alertDiv.innerHTML = msg;
    alertDiv.classList.add(`alert-${color}`);
    document.querySelector(".notification").appendChild(alertDiv);
    document.querySelector("#play-again").classList.remove("d-none");
  });
});
document.querySelector(".btn-play-again").addEventListener("click", (event) => {
  interval = setInterval(handleChange, 100);
  Playeritems.forEach((_item) => {
    _item.classList.remove("activated");
    _item.style.pointerEvens = "none";
  });
  document.querySelector(".notification").innerHTML = "";
  document.querySelector("#play-again").classList.add("d-none");
});
