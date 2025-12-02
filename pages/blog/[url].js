import Image from "next/image"
import Layout from "../../components/layout"
import styles from '../../styles/blog.module.css'
import { fromatearFecha } from '../../utils/helpers'
// Usado para tecxtos largos
import { BlocksRenderer } from "@strapi/blocks-react-renderer"

export default function Post({ post }) {

    // Acceder a los elementos  
    const { titulo, contenido, imagen, publishedAt } = post[0]

    console.log(post)
    return (
        <>
            <Layout
                title={titulo}
            >
                <article className={`${styles.post} ${styles['mt-3']}`}>
                    <Image src={imagen.formats.medium.url} width={600} height={400} alt={`Imagen Blog ${titulo}`} />
                    <div className={styles.contenido}>
                        <h3>{titulo}</h3>
                        <p className={styles.fecha}>{fromatearFecha(publishedAt)}</p>
                        <div className={styles.texto} ><BlocksRenderer content={contenido} /></div>
                    </div>
                </article>
            </Layout>
        </>
    )
}

export async function getServerSideProps({ query: { url } }) {

    const respuesta = await fetch(`${process.env.API_URL}/blogs?filters[url]=${url}&populate=*`);
    const { data: post } = await respuesta.json()
    // console.log(blog)
    return {
        props: {
            post
        }
    }
}