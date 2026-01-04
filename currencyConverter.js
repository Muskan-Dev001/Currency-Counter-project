const BaseURL = "https://latest.currency-api.pages.dev/v1/currencies/";

const dropdowns = document.querySelectorAll(".select-container select");
const btn = document.querySelector(".change-rate");
const msg = document.querySelector(".exchange-msg");
const amount = document.querySelector(".amount");
const from = document.querySelector(".from");
const to = document.querySelector(".to");

const updateFlag = (element) => {
  let currCode = element.value;
  console.log(currCode);
  newSrc = `https://flagsapi.com/${currCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};


for (let select of dropdowns) {
  for (let currCode in countryCurrencyMap) {
    let newOption = document.createElement("option");
    newOption.innerText = countryCurrencyMap[currCode];
    newOption.value = currCode;

    if (select.name === "from" && currCode.toUpperCase() === "US") {
      newOption.selected = true;
    } else if (select.name === "to" && currCode.toUpperCase() === "IN") {
      newOption.selected = true;
    }
    select.append(newOption);
  }
  select.addEventListener("change", (event) => {
    updateFlag(event.target);
  });
}

btn.addEventListener("click", async () => {
      let amtValue = amount.value;
      let fromVal = countryCurrencyMap[from.value];
      let fromLower = fromVal.toLowerCase();
      let toVal = countryCurrencyMap[to.value];
      if(amtValue === 0 || amtValue < 1){
        amtValue = 1;
        amount.value = "1";
      }
      let URL = `${BaseURL}${fromVal.toLowerCase()}.json`;
      let response = await fetch(URL);
      let rate = await response.json();
      let data = rate[fromLower];
      let exchangeRate = data[toVal.toLowerCase()];
      
      msg.innerText = `${amtValue} ${fromVal} = ${amtValue * exchangeRate} ${toVal}`;

});

