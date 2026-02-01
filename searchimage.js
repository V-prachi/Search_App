// search images
const accesskey = "rw4HrpkVzIWZtDS-qsqakviAN-VaSp0PEk2pWGRd5Vk";
let search_form = document.querySelector(".search-form");
let img_result = document.querySelector(".img-result");
let allimages_container = document.querySelector(".allimages-container");
let input = document.querySelector("input");
let hbds = new Audio("hb128.mp3");
let userinput;
search_form.addEventListener("submit", (e) => {
  e.preventDefault();
  userinput = input.value;
  // console.log(userinput.trim());
  if (userinput !== "") {
    if (userinput == "Monica") {
      moon_api();
      hbds.play();
      confetti({
        particleCount: 1500,
        spread: 180,
        origin: { x: 0.1 },
        angle: (45, 45),
      });
      confetti({
        particleCount: 1500,
        spread: 180,
        origin: { x: 0.9 },
        angle: (135, 135),
      });
    } else {
      get_api();
    }
  }
  img_result.innerText = `searching ${userinput} image ...`;
  input.value = "";
  if (allimages_container.innerHTML !== "") {
    allimages_container.innerHTML = "";
  }
});

// Calling API
let get_api = async () => {
  let url = `https://api.unsplash.com/search/photos?query=${userinput}&per_page=30&page=1&client_id=${accesskey}`;
  let fetch_api = await fetch(url);
  let json_api = await fetch_api.json();
  //creating img divs
  console.log(json_api);
  json_api.results.forEach((e) => {
    // console.log(e);
    let div = document.createElement("div");
    div.classList.add("allimage-card");
    let img = document.createElement("img");
    img.src = e.urls.small;
    div.appendChild(img);
    let h3 = document.createElement("h3");
    h3.classList.add("overlay");
    h3.innerText = e.description;
    div.appendChild(h3);
    allimages_container.append(div);
  });
};
//moon api
let moon_api = async () => {
  let fetch_api = await fetch("./img.json");
  let json_api = await fetch_api.json();
  json_api.result.forEach((e) => {
    console.log(e);
    let div = document.createElement("div");
    div.classList.add("allimage-card");
    let img = document.createElement("img");
    img.src = e.small;
    div.appendChild(img);
    let h3 = document.createElement("h3");
    h3.classList.add("overlay");
    h3.innerText = e.description;
    div.appendChild(h3);
    allimages_container.append(div);
  });
};
