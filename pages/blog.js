import Layout from '../components/layout'
import Post from '../components/post';
import styles from '../styles/grid.module.css'

export default function Blog({ posts }) {

    // console.log(blog)
    return (
        <>
            <Layout
                title={'Blog'}
                description={`Blog de música, venta de guitarras, consejos, cursos, GuitarLA`}
            >
                <main className='contenedor'>
                    <h1 className='heading'>Blog</h1>
                    <div className={styles.grid}>
                        {posts?.map(post => (
                            <Post
                                key={post.id}
                                post ={post}
                            />
                        ))}
                    </div>
                </main>
            </Layout>
        </>
    )
}

// Obtener la url de la guitarra
export async function getServerSideProps() {


    // Pasarle esa URL a la funcion fecth junto con la Url del json en strapi para que traiga todos los datos pero solo de esa guitarra
    const respuesta = await fetch(`${process.env.API_URL}/blogs?populate=*`);
    const { data: posts } = await respuesta.json();
    // console.log(guitarra)
    return {
        props: {
            posts
        }
    }
}