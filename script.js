let natureData = [
  {
    id: 1,
    name: "Mountain",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    about: "Mountains are large landforms that rise above the surrounding land. They offer beautiful views, fresh air, and are popular for trekking and adventure."
  },
  {
    id: 2,
    name: "Forest",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    about: "Forests are large areas covered with trees and wildlife. They play a crucial role in maintaining ecological balance and providing oxygen."
  },
  {
    id: 3,
    name: "Beach",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    about: "Beaches are coastal landforms along oceans or seas. They are known for their relaxing environment, waves, and scenic beauty."
  }
];

function display(){
    let ele="";
    for(let i=0;i<natureData.length;i++){
        ele+=`
        <div style="display: flex;flex-direction: row;
        justify-content: center;align-items: center; gap: 10px;">
            <div class="card"style="width: 300px; height: 400px; border:2px solid black;overflow: hidden;border-radius: 20px;">
                <img src="${natureData[i].image}" style="width: 100%; height: 50%;" alt="">
                <h1 style="margin-left: 20px;">${natureData[i].name}</h1>
                <p style="margin-left: 20px;">${natureData[i].about}</p>
                <button style="margin-left: 20px;">ReadMore</button>
            </div>
            </div>
        `
    }
    console.log(ele);
    document.getElementById("card").innerHTML=ele;
}
display();