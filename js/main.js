const items = {
  item1: ["https://bfasset.costco-static.com/56O3HXZ9/at/wq3fwf44sw6qx8ccb83jptrg/26w01222_-_iPhone.png?auto=webp&format=jpg&width=1400", "iPhone"],
  item2: ["https://bfasset.costco-static.com/56O3HXZ9/at/q6m698xg55vcrrs6r7bnx/26w01222_-_Apple_Watch.png?auto=webp&format=jpg&width=1400", "Apple Watch"],
  item3: ["https://bfasset.costco-static.com/56O3HXZ9/at/fjpzck4ckw7shs8qnwh5nnqx/25w07194_apple_tile_ipad.png?auto=webp&format=jpg&width=1400", "iPad"],
};

const cards = document.getElementById("row-card");
const keys = Object.keys(items);

cards.innerHTML = "";
for (let i = 0; i < 3; i++) {
  cards.innerHTML += `<div class="m-card1 ">
                    <div class="pic">
                        <img style="background-repeat: no-repeat;width: 340px;border-radius: 50%;" src="${items[keys[i]][0]}" alt="">
                    </div>
                    <div class="statement">
                        <p style="font-size: 20px;">${items[keys[i]][1]}</p>
                        <button>Go Shop</button>
                    </div>
                </div>`;
}


const items1 ={
  item1:["https://pisces.bbystatic.com/image2/BestBuy_US/images/products/01867ef7-bd07-4bce-81f9-c57533d8ed55.jpg;maxHeight=1920;maxWidth=900?format=webp","⭐⭐⭐⭐","$949.99","MacBook Air M4","MacBook Air Laptop (13-inch) - Apple M4 chip, Built for Apple Intelligence, 10-core CPU, 8-core GPU, 16GB Memory, 256GB SSD Storage"],
  item2:["https://pisces.bbystatic.com/image2/BestBuy_US/images/products/8659517d-00e9-47d7-b6ab-5179838201f2.jpg;maxHeight=1920;maxWidth=900?format=webp","⭐⭐⭐⭐⭐","$1,549.99","MacBook Pro M4","MacBook Pro Laptop (14-inch) - Apple M4 chip, Built for Apple Intelligence, 10-core CPU, 10-core GPU, 16GB Memory, 512GB SSD Storage"],
  item3:["https://pisces.bbystatic.com/image2/BestBuy_US/images/products/2876f248-266b-4359-8194-efce91816529.jpg;maxHeight=1920;maxWidth=900?format=webp","⭐⭐⭐⭐","$1,949.99","MacBook Air M4","MacBook Air Laptop (13-inch) - Apple M4 chip, Built for Apple Intelligence, 10-core CPU, 8-core GPU, 16GB Memory, 256GB SSD Storage"],
};

  const cards1=document.getElementById("row-card1");
const keys1 =Object.keys(items1);

cards1.innerHTML='';
for(let i=0 ;i<3 ;i++){
  cards1.innerHTML+=`<div class="m-card2 " >
                    <div class="pic2">
                        <img style="background-repeat: no-repeat; width: 340px; height: 200px;" src="${items1[keys[i]][0]}" alt="">
                    </div>
                    <div class="price">
                        <p>${items1[keys[i]][1]}</p>
                        <p>${items1[keys[i]][2]}</p>
                    </div>
                    <div class="statement2">
                        <h2>${items1[keys[i]][3]}</h2>
                        <p>${items1[keys[i]][4]}</p>
                        <div style="width: 100%; height: 4vh;display: flex;justify-content: space-between;">
                          <p style="color: gainsboro;">${items1[keys[i]][5]}</p>
                          <button style="width: 70px;height: 100%; background-color: whitesmoke; color: gray;"type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop">Detail</button>
                        </div>
                    </div>
                </div>


                <!-- Detail Modal -->
                <div class="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                    <div class="modal-dialog">
                        <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="staticBackdropLabel">Modal title</h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <img style="background-repeat: no-repeat; width: 340px; height: 200px;" src="${items1[keys[i]][0]}" alt="">
                            <p>${items1[keys[i]][4]}</p>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        </div>
                        </div>
                    </div>
                </div>`
}

const menuIcon=document.querySelector(".menu_icon")
const navList=document.querySelector("ul")
const iconList=document.querySelector("i")

menuIcon.addEventListener('click',()=> {
    menuIcon.classList.toggle("active");
    navList.classList.toggle("active");
    iconList.classList.toggle("active");
})



// function toggleMenu() {
//   const nav = document.getElementById('navLinks');
//   nav.classList.toggle('active');
// }
