// En caso de que la pagina cualquiera no exista
import Link from "next/link"
import Layout from "../components/layout"

export default function Pagina404() {
    return (
        <Layout
            title="Pagina no encontrada"
        >
            <p className="error">Pagina no encontrada</p>
            <Link href='/' className="error-enlace">
                Ir al inicio
            </Link>
        </Layout>
    )
}
