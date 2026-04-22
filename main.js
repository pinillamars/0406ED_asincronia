function obtenerProducto() {
    return new Promise((resolve)=>{
        setTimeout(() =>{
        const info = { id: 10, nombre: "Teclado"};
        resolve(info);
        }, 1000);
    })
}
function obtenerPrecio(productId) {
    return new Promise((resolve) =>{
        setTimeout(() => {
        resolve(50);
        }, 1000);
    })
}
obtenerProducto()
    .then((producto) =>{
        return obtenerPrecio(producto.id).then((precio) => {
            return {producto, precio};
    }); 
})
/*     .then((resultado)=>{
        console.log(resultado.producto);
        console.log(resultado.precio);
    }) */
async function mostrarResultado(){
    const producto = await(obtenerProducto());
    const precio = await(obtenerPrecio(producto.id));
    console.log(producto);
    console.log(precio);
}
mostrarResultado();