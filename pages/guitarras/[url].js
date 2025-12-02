import { useState } from "react";
// npm install @strapi/blocks-react-renderer --ignore-scripts => Instalador
import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import Image from "next/image"
import styles from '../../styles/guitarras.module.css'
import Layout from '../../components/layout'

/*
========================
Routing dinamico en Next
========================
*/

// Saber la direccion donde estamos en la web 
// import { useRouter } from "next/router"

export default function Producto({ guitarra, agregarCarrito }) {
    // const router = useRouter()
    // console.log(router)

    // console.log(guitarra)

    const [cantidad, setCantidad] = useState(0);

    const handleSubmit = e => {
        e.preventDefault();

        if (cantidad < 1) {
            alert('Cantidad no valida');
            return;
        }
        // Construir un objeto seleccionado para la guitarra 

        const guitarraSeleccionada = {
            id: guitarra[0].id,
            imagen: guitarra[0].imagen.url,
            nombre: guitarra[0].nombre,
            precio: guitarra[0].precio,
            cantidad
        };
        // Comprobar los datos del objeto
        // console.log(guitarraSeleccionada)

        // Pasando la información al contex
        agregarCarrito(guitarraSeleccionada)
    };



    const { nombre, descripcion, imagen, precio } = guitarra[0];
    // // Obtener los elementos del arreglo
    // console.log(guitarra[0]);

    return (
        <Layout
            title={`Guitarra ${nombre}`}
        >
            <div className={styles.guitarra}>
                {/* Llamar imagenes desde strapi => Se configura next.config.js para que funcione el src */}
                <Image src={imagen.formats.medium.url} width={400} height={400} alt={`Imagenes Guitarra ${nombre}`} />

                <div className={styles.contenido}>
                    <h3>{nombre}</h3>
                    {/* Forma de traer el elemento cuando se almacena en rich-text em strapi (Solo el primer parrafo)*/}
                    {/* <p className={styles.descripcion}>{descripcion[0].children[0].text}</p> */}
                    <div className={styles.descripcion}>
                        {/* Forma de usarlo traerlo con la libreria */}
                        <BlocksRenderer content={descripcion} />
                    </div>

                    <p className={styles.precio}>{precio}</p>

                    <form
                        className={styles.formulario}
                        onSubmit={handleSubmit}
                    >
                        <label htmlFor="cantidad"></label>
                        <select
                            id="cantidad"
                            // Colocar el + sirve para convertir un valor a numerico
                            onChange={e => setCantidad(+e.target.value)}
                        >
                            <option value='0'>----Seleccione----</option>
                            <option value='1'>1</option>
                            <option value='2'>2</option>
                            <option value='3'>3</option>
                            <option value='4'>4</option>
                            <option value='5'>5</option>
                        </select>
                        <input
                            type='submit'
                            value='Agregar al carrito'
                        />
                    </form>
                </div>

            </div>
        </Layout>
    )
}

// En Next.js para usar getServerSideProps o getStaticProps no se le puede colocar default 


// Conocer detalles
// export async function getServerSideProps(datos) {
//     console.log(datos)



// Este tipo de funciones solo se pueden utilizar cuando no se esten haciendo consultas a paginas de manera dinamica a menos que se use getStaticPaths

/*
=============================================================
https://nextjs.org/docs/messages/invalid-getstaticpaths-value
=============================================================
*/

export async function getStaticPaths() {
    const respuesta = await fetch(`${process.env.API_URL}/guitarras`);
    const { data } = await respuesta.json();

    // Crear las rutas dinámicas usando el campo "url" de cada guitarra
    const paths = data.map(item => ({
        params: { url: item.url }
    }));

    // console.log(paths)

    return {
        paths,
        fallback: false
    };
}


// Obtener los datos de una guitarra según su URL dinámica
export async function getStaticProps({ params: { url } }) {

    // Filtro en Strapi para obtener solo la guitarra con la URL específica
    const respuesta = await fetch(`${process.env.API_URL}/guitarras?filters[url]=${url}&populate=*`);
    const { data: guitarra } = await respuesta.json();

    return {
        props: {
            guitarra
        }
    };
}


/*
===========================
Metodo getServerSideProps
===========================
*/

// // Obtener la url de la guitarra
// export async function getServerSideProps({ query: { url } }) {


//     // Pasarle esa URL a la funcion fecth junto con la Url del json en strapi para que traiga todos los datos pero solo de esa guitarra
//     const respuesta = await fetch(`${process.env.API_URL}/guitarras?filters[url]=${url}&populate=*`);
//     const { data: guitarra } = await respuesta.json();
//     // console.log(guitarra)
//     return {
//         props: {
//             guitarra
//         }
//     }
// }