let iconCart = document.querySelector(".carrito");
let iconCount = document.querySelector(".contar-pro");
let btnProducts = document.querySelectorAll(".btn-product");
let contentProducts = document.querySelector(".content-pro");
let ListCart = document.querySelector(".list-cart tbody");
let btnCart = document.querySelector(".btn-cart");
let con = 1;

document.addEventListener("DOMContentLoaded", ()=>{
    getProductData();
})

iconCart.addEventListener("click", ()=>{
    if (ListCart.parentElement.style.display == "none") {
        ListCart.parentElement.style.display =  "block";
    } else {
        ListCart.parentElement.style.display =  "none";
    }
})



let getInfoProduct = (id) =>{
    let products = [];
    let productPrevius = JSON.parse(localStorage.getItem("productos"));
    if (productPrevius != null) {
        products = Object.values(productPrevius);
    }

    addProCart(products[id]);
  
    btnCart.addEventListener("click", ()=>{
        storageProducts(products[id]);
    });

   
    iconCount.textContent = con;
    con++;
};


let storageProducts = (product)=>{
    let products = []
    let productPrevius = JSON.parse(localStorage.getItem("carrito"));
    if (productPrevius != null) {
        products = Object.values(productPrevius);
    }
    products.push(product);
    localStorage.setItem("carrito", JSON.stringify(products));
    location.href = "cart.html";
}


//funcion para agregar productos al carrito
let addProCart = ( prod )=>{
    //console.log(prod);
    let row = document.createElement("tr");
    row.innerHTML = `
        <td>${con}</td>
        <td><img src="${prod.imagen}" width="70%"></td>
        <td>${prod.nombre}</td>
        <td>${prod.precio}</td>
        <td>
            <button onclick="deleteCart(${con})" type="button" class="btn-delete text-danger">❌</button>
        </td>
    `;
    ListCart.appendChild(row);
};

//funcion para eliminar productos del carrito
let deleteCart = (id)=>{
    let btnEliminar = document.querySelectorAll(".btn-delete");
    btnEliminar[(id-1)].parentElement.parentElement.remove();
    console.log(btnEliminar[(id-1)]);
    if (Number(iconCount.textContent) > 0) {
        iconCount.textContent = con--;
        
    }
    
};

//funcion para obtener los datos de la API
let getProductData = async ()=>{
    let url = "http://localhost/backend-apiCrud/productos";
    try {
        let respuesta = await fetch(url,{
            method: "GET",
            headers: {
                "Content-Type" : "application/json"
            }
        });
        if (respuesta.status === 204) {
           console.log("No hay datos en la BD");
        }else{
            let tableData = await respuesta.json();
            console.log(tableData);
          
            localStorage.setItem("productos", JSON.stringify(tableData));
    
            tableData.forEach((dato, i)=>{
                
                contentProducts.innerHTML += `
                    <div class="col-md-3 py-3 py-md-0">
                        <div class="card">
                        <img src="${dato.imagen}" alt="">
                            <div class="card-body">
                                <h3>${dato.nombre}</h3>
                                <p>${dato.descripcion}</p>
                                <h5>$${dato.precio} 
                                    <span class="btn-product" onclick="getInfoProduct(${i})"><i class="fa-solid fa-basket-shopping"></i></span>
                                </h5>
                            </div>
                        </div>
                    </div>
                `;
                
            });
           
        }
    } catch (error) {
        console.log(error);
    }

};