let form = document.querySelector("form");
let inp1 = document.querySelector("#name");
let inp2 = document.querySelector("#email");
let users = document.querySelector(".users");
let url = document.querySelector("#url");

let userData = [
  {
    is: 1,
    name: "khushi singh",
    email: "khushi123@gmail.com",
    image: "https://images.unsplash.com/photo-1564485377539-4af72d1f6a2f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    name: "Riya singh",
    email: "riya123@gmail.com",
    image: "https://images.unsplash.com/photo-1562572159-4efc207f5aff?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    name: "Priya singh",
    email: "priya123@gmail.com",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bW9kZWx8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 4,
    name: "prachi singh",
    email: "prachii123@gmail.com",
    image: "https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1vZGVsfGVufDB8fDB8fHww",
  },
];

const ui = () => {
   users.innerHTML = "";
   userData.forEach((elem,index) => {
    users.innerHTML += ` <div class="user_card">
        <div class="img_box">
          <img
            src="${elem.image}"
            alt=" image here"
          />
        </div>
        <div>
            <h3 class="text">Name -  ${elem.name}</h3>
            <p class="text">Email -  ${elem.email}</p>
        </div>
         <div class="actions">
          <button id="edit">Edit</button>
          <button onClick="deleteCard(${index})" id="del">Delete</button>
        </div>
      </div>`;
  });
};
ui();

form.addEventListener("submit", (events) => {
  events.preventDefault();

  let name = inp1.value;
  let email = inp2.value;
  let image = url.value;

  if (name.trim() === "" && email.trim() === "" && image.trim() === "") return;

  userData.push({
    name,
    email,
    image,
  });
  ui();


  form.reset();
});

let deleteCard=(index)=>{
    userData.splice(index,1)
    ui()
}