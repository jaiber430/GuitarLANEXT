// Como main en Jsx (React) 

import { useState, useEffect } from 'react'
import '../styles/globals.css'

function MyApp({ Component, pageProps }) {

  // Usar este tipo de verificaciones ya que next no es compatible con localStorage
  const carritoLs = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('carrito')) ?? [] : [];
  // console.log(carritoLs)
  const [carrito, setCarrito] = useState(carritoLs);
  const [paginaLista, setPaginaLista] = useState(false)

  useEffect(() => {
    setPaginaLista(true)
  }, [])

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }, [carrito])

  const agregarCarrito = guitarra => {
    // Comprobar si la guitarra ya esta en el carrito
    if (carrito.some(guitarraState => guitarraState.id === guitarra.id)) {
      // Iterar para actualizar la cantidad
      const carritoActualizado = carrito.map(guitarraState => {
        if (guitarraState.id === guitarra.id) {
          // Se crea un nuevo objeto en lugar de modificar el original
          return { ...guitarraState, cantidad: guitarra.cantidad }
        }
        return guitarraState
      });
      // Se asigna el array 
      setCarrito(carritoActualizado);
      localStorage.setItem('carrito', JSON.stringify(carritoActualizado));
    } else {
      // En caso de que el articulo no exista en el carrito es nuevo y agregar
      const carritoActualizado = [...carrito, guitarra];
      setCarrito(carritoActualizado);
      localStorage.setItem('carrito', JSON.stringify(carritoActualizado));
    }
  }

  // Eliminar producto
  const eliminarProducto = id => {
    const carritoActualizado = carrito.filter(producto => producto.id != id)
    setCarrito(carritoActualizado)
    window.localStorage.setItem('carrito', JSON.stringify(carritoActualizado));
  }

  // Actualizar la cantidad 
  const actualizarCantidad = guitarra => {
    const carritoActualizado = carrito.map(guitarraState => {
      if (guitarraState.id === guitarra.id) {
        guitarraState.cantidad = parseInt(guitarra.cantidad)
      }
      return guitarraState
    })
    setCarrito(carritoActualizado)
    window.localStorage.setItem('carrito', JSON.stringify(carritoActualizado))
  }

  return paginaLista ? <Component {...pageProps}
    // Sirve para indicar que una página requiere autenticación.
    // auth={true}
    carrito={carrito}
    agregarCarrito={agregarCarrito}
    eliminarProducto={eliminarProducto}
    actualizarCantidad={actualizarCantidad}
  /> : null
}

export default MyApp
