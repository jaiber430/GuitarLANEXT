import Image from 'next/image'

import Layout from '../components/layout'
import styles from '../styles/nosotros.module.css'

export default function Nosotros() {
    return (
        <>
            <Layout
                title={'Nosotros'}
                description={`Sobre nosotros, GuitarLA, tienda de música`}
            >
                <main className='contenedor'>
                    <h1 className='heading'>Nosotros</h1>
                </main>

                <div className={`${styles.contenido}`}>
                    {/* Image => cambia el formato de imagen en la Web */}
                    <Image src='/img/nosotros.jpg' width={1000} height={800} alt='Imagen sobre nosotros'/>
                    <div>
                        <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. </p>
                        <p>Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).</p>
                    </div>
                </div>
            </Layout>
        </>
    )
}
