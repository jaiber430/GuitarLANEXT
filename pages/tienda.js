import Layout from '../components/layout'
import Guitarra from '../components/guitarra'
import styles from '../styles/grid.module.css'

export default function Tienda({ guitarras }) {

    return (
        <>
            <Layout
                title={'Tienda'}
                description={`Tienda virtual, venta de guitarras, instrumentos, GuitarLA`}
            >
                <main>
                    <h1 className='heading'>Nuestra colección</h1>
                    <div className={`${styles.grid}`}>
                        {/* {console.log("Guitarras recibidas desde la API:", guitarras)} */}
                        {guitarras?.map(guitarra => (
                            <Guitarra
                                key={guitarra.id}
                                guitarra={guitarra}
                            />
                        ))}
                    </div>
                </main>
            </Layout>
        </>
    )
}

// Obtener los datos en construccion
// export async function getStaticProps() {
//     const respuesta = await fetch(`${process.env.API_URL}/guitarras?populate=*`)
//     const {data:guitarras} = await respuesta.json()
//     console.log(guitarras)

//     return{
//         props:{
//             guitarras
//         }
//     }

// }


// Especificar rutas dinamicas para renderizar paginas basadas en datos 
export async function getServerSideProps() {
    const respuesta = await fetch(`${process.env.API_URL}/guitarras?populate=*`)
    const { data: guitarras } = await respuesta.json()
    // console.log(guitarras)

    return {
        props: {
            guitarras
        }
    }

}