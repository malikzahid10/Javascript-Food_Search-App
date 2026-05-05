const inp = document.querySelector(".inp");
const btn = document.querySelector(".btn");
const content = document.querySelector(".content");

btn.addEventListener("click", myFun);

async function myFun() {
  if (inp.value.trim() === "") {
    alert("Please Search Foods Name!");
    return;
  }

  content.innerHTML = "";

  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${inp.value}`,
  );
  const data = await response.json();

  if (!data.meals) {
    content.innerHTML = `<h2>Sorry! Your Food is Not Found!</h2>`;
  }

  data.meals.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("demo");
    card.innerHTML = `
    <img src=${item.strMealThumb} />
    <h3>${item.strMeal}</h3>
    `;
    content.appendChild(card);
  });
}
