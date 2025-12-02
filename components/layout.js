import Head from 'next/head'
import Footer from './footer'
import Header from './header'

// Por si acaso dejar un valor fijo para los parametros en este caso null
export default function Layout({ children, title = '', description = '' }) {
    return (
        <>
            <Head>
                {/* Hacer que el titulo sea dinamico */}
                <title>{`GuitarLA - ${title}`}</title>
                <meta name='description' content={description} />
            </Head>
            <Header />
            <div>{children}</div>
            <Footer />
        </>
    )
}
