import { BlocksRenderer } from "@strapi/blocks-react-renderer"
import styles from '../styles/curso.module.css'

export default function Curso({ curso }) {
    const { titulo, contenido, imagen } = curso[0]

    return (
        <section className={`${styles.curso}`}>
            <style jsx>{`
                .${styles.curso}{
                    background-image: linear-gradient(to right, rgb(0 0 0/ .65), rgb(0 0 0/ .7)), url(${imagen?.formats?.medium?.url});
                }
            `}
            </style>

            <div className={` contenedor ${styles.grid}`}>
                <div className={styles.contenido}>
                    <h2 className="heading">{titulo}</h2>
                    <div>< BlocksRenderer content={contenido} /></div>
                </div>
            </div>
        </section>
    )
}
