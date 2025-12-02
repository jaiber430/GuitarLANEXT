// Componente de Next Link
import Link from 'next/link'
// Importar componente layout
import Layout from '../components/layout'
import styles from '../styles/grid.module.css'
import Guitarra from '../components/guitarra'
import Post from '../components/post'
import Curso from '../components/curso'

export default function Home({ guitarras, posts, cursos }) {

  // console.log(guitarras)
  // console.log(posts)
  // console.log(cursos)

  return (
    <>
      <Layout
        title={'Inicio'}
        description={`Blog de musica, venta de guitarras y mas`}
      >
        <main className='contenedor'>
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
        <Curso
          curso={cursos}
        />
        <section className='contenedor'>
          <h2 className='heading'>Blog</h2>
          <div className={styles.grid}>
            {posts?.map(post => (
              <Post
                key={post.id}
                post={post}
              />
            ))}
          </div>
        </section>
      </Layout>
    </>
  )
}

export async function getStaticProps() {
  const urlGuitarras = `${process.env.API_URL}/guitarras?populate=*`;
  const urlPost = `${process.env.API_URL}/blogs?populate=*`;
  const urlCurso = `${process.env.API_URL}/cursos?populate=*`;

  const [resGuitarras, resPost, resCurso] = await Promise.all([
    fetch(urlGuitarras),
    fetch(urlPost),
    fetch(urlCurso)
  ])


  const [{ data: guitarras }, { data: posts }, { data: cursos }] = await Promise.all([
    resGuitarras.json(),
    resPost.json(),
    resCurso.json()
  ])

  // console.log(cursos)

  return {
    props: {
      guitarras,
      posts,
      cursos
    }
  }
}