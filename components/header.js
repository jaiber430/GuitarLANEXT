import Image from 'next/image'
import Link from 'next/link'
// import logo from '../public/img/logo.jpg'
// Forma de traer imagenes png, jpg, etc.
// src = { logo.src }
import styles from '../styles/header.module.css'
// Obtener la ruta donde nos encontramos
import { useRouter } from 'next/router'

// Se importa al layout para que aparezca en todas las paginas
export default function Header() {
    const router = useRouter()
    // console.log(router)
    return (
        // Colocar clases en Next
        <header className={styles.header}>
            <div className={`contenedor ${styles.barra}`}>
                <Link href={'/'}>
                    {/* Importar tipo svg */}
                    <Image
                        src='/img/logo.svg'
                        width={300}
                        height={400}
                        alt='Imagen logotipo'
                    />
                </Link>
                <nav className={`${styles.navegacion}`}>
                    <Link href='/' className={router.pathname === '/' ? styles.active : ''}>
                        Inicio
                    </Link>
                    <Link href='/nosotros' className={router.pathname === '/nosotros' ? styles.active : ''}>
                        Nosotros
                    </Link>
                    <Link href='/tienda' className={router.pathname === '/tienda' ? styles.active : ''}>
                        Tienda
                    </Link>
                    <Link href='/blog' className={router.pathname === '/blog' ? styles.active : ''}>
                        Blog
                    </Link>
                    <Link href='/carrito'>
                        <Image
                            width={ 30}
                            height={25}
                            src='/img/carrito.png' alt='Imagen Carrito'
                        />
                    </Link>
                </nav>

            </div>
        </header>
    )
}
