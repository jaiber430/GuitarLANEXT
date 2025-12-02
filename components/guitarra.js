import Image from "next/image"
import Link from "next/link"
import styles from '../styles/guitarras.module.css'

export default function Guitarra({ guitarra }) {
  // console.log(guitarra)
  const { descripcion, imagen, nombre, precio, url } = guitarra
  // Forma de traer elementos uno por uno solo cuando el elemento es un array de objetos
  // const text = guitarra.descripcion[0].children[0].text;
  return (
    <div className={styles.guitarra}>
      {/* Llamar imagenes desde strapi => Se configura next.config.js para que funcione el src */}
      <Image src={imagen.formats.medium.url} width={400} height={400} alt={`Imagenes Guitarra ${nombre}`} />

      <div className={styles.contenido}>
        <h3>{nombre}</h3>
        {/* Forma de traer el elemento cuando se almacena en un desestructura (Solo el primer parrafo)*/}
        <p className={styles.descripcion}>{descripcion[0].children[0].text}</p>
        {/* Forma de traer todo el objeto - arreglo */}
        {/* {descripcion.map((block, i) => (
          <p key={i}>
            {block.children.map((child) => child.text).join("")}
          </p>
        ))} */}

        <p className={styles.precio}>{precio}</p>
        <Link className={styles.enlace} href={`/guitarras/${url}`}>
          Ver producto
        </Link>
      </div>

    </div>
  )
}
