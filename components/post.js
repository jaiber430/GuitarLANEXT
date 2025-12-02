import { BlocksRenderer } from "@strapi/blocks-react-renderer"
import Image from "next/image"
import Link from "next/link"
import { fromatearFecha } from '../utils/helpers'
import styles from '../styles/blog.module.css'

export default function Post({ post }) {

  // console.log(post)

  const { titulo, contenido, imagen, url, publishedAt } = post;
  // console.log(url)

  return (
    <>
      <article>
        <Image src={imagen.formats.medium.url} width={600} height={400} alt={`Imagen Blog ${titulo}`} />
        <div className={styles.contenido}>
          <h3>{titulo}</h3>
          <p className={styles.fecha}>{fromatearFecha(publishedAt)}</p>
          <div className={styles.resumen} ><BlocksRenderer content={contenido} /></div>
          <Link
            className={styles.enlace}
            // Diriirse al archivo dinamico
            href={`/blog/${url}`}
          >
            Leer Post
          </Link>
        </div>
      </article>
    </>
  )
}
