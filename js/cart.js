//varaibles globales
let iconCart = document.querySelector(".carrito");
let iconCount = null;                 // se asigna cuando cargue el DOM
let btnProducts = document.querySelectorAll(".btn-product");
let listcart = null;                  // se asigna cuando cargue el DOM

// Tu HTML usa .content-pro
let contenedorProducts = document.querySelector(".content-pro");

let con = 1;

//evento al navegador para cargar los productos
document.addEventListener("DOMContentLoaded", () => {
  // FIX: ahora sí existen en el DOM
  iconCount = document.querySelector(".contar-pro");
  listcart  = document.querySelector(".list-cart tbody");

  getTableData();
});

//funcion para obtener informacion del producto
let getInfoProduct = (id) => {
  const productos = JSON.parse(localStorage.getItem("productos")) || [];
  const prod = productos[id]; // índice i del render
  if (!prod) return;

  addProcart(prod);
  if (iconCount) iconCount.textContent = con;
  con++;
};

//funcion para llevar la info del producto al carrito
let addProcart = (prod) => {
  if (!listcart) return; // si no hay tabla en esta página, salimos

  const imgTd = prod?.imagen
    ? `<img src="${prod.imagen}" style="width:40px;height:40px;object-fit:cover">`
    : ``;

  // 4 columnas para coincidir con el thead
  listcart.insertAdjacentHTML(
    "beforeend",
    `<tr>
       <td>${con}</td>
       <td>${imgTd}</td>
       <td>${prod?.nombre ?? ""}</td>
       <td>${prod?.precio ?? prod?.stock ?? 0}</td>
       <td>
            <button onclick="deleteCart(${con});" type="button" class="btn-delete btn text-danger">X</button> 
       </td>
     </tr>`
  );
};

//funcion para eliminar un producto del carrito
let deleteCart = (id) => {
    let btnEliminar = document.querySelectorAll(".btn-delete");
    btnEliminar[id-1].parentElement.parentElement.remove();
    console.log(btnEliminar[id-1]);
};




//funcion para traer los datos de la BD a la tienda
let getTableData = async () => {
  let url = "http://localhost/backend-apiCrud/productos";
  try {
    let respuesta = await fetch(url, {
      method: "GET",
      headers: { "Content-Type": "application/json" }
    });

    if (respuesta.status === 204) {
      console.log("No hay datos en la BD");
      return;
    }

    let tableData = await respuesta.json();
    console.log(tableData);

    //agregar los datos de la tabla a localStorage
    localStorage.setItem("productos", JSON.stringify(tableData));

    //agregar datos a la grilla
    tableData.forEach((dato, i) => {
      contenedorProducts.innerHTML += `
        <div class="col-md-3 py-3 py-md-0">
          <div class="card">
            <img src="${dato.imagen}" alt="${dato.nombre}">
            <div class="card-body">
              <h3>${dato.nombre}</h3>
              <p>${dato.descripcion}</p>
              <h5>$${dato.stock}
                <span class="btn-product" onclick="getInfoProduct(${i})">
                  <i class="fa-solid fa-basket-shopping"></i>
                </span>
              </h5>
            </div>
          </div>
        </div>
      `;
    });
  } catch (error) {
    console.log(error);
  }
};
