import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ShadeShowcase } from "./shade-showcase";
import { shades } from "./shades";
import styles from "./storefront.module.css";

export default function Home() {
  return (
    <div className={styles.storefront}>
      <header className={styles.header} id="inicio">
        <a href="#inicio" className={styles.brand} aria-label="LIS Alaciados, inicio">
          LIS <span>ALACIADOS</span>
        </a>
        <nav aria-label="Navegación del catálogo" className={styles.navigation}>
          <a href="#inicio">Inicio</a>
          <a href="#tonos">Tonos</a>
        </nav>
        <a href="#catalogo" className={styles.headerLink}>Colección <ArrowDownRight size={15} /></a>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Extensiones premium</p>
            <h1 id="hero-title">Más largo.<br /><em>Más tú.</em></h1>
            <p className={styles.description}>Explora tonos de extensiones que complementan tu cabello y tu estilo.</p>
            <a href="#catalogo" className={buttonVariants({ size: "lg", className: styles.cta })}>
              Ver colección <ArrowDownRight />
            </a>
          </div>
          <ShadeShowcase />
        </section>

        <section id="catalogo" className={styles.collection} aria-labelledby="collection-title">
          <h2 id="collection-title">Encuentra tu tono</h2>
          <p>Muestrario ilustrativo</p>
          <ul className={styles.grid}>
            {shades.map((shade) => (
              <li key={shade.name}>
                <div className={styles.thumbnail} style={{ backgroundColor: shade.background }}>
                  <Image src="/lis-extension.png" alt="" width={1024} height={1536}
                    sizes="(max-width: 640px) 80vw, 30vw" style={{ filter: shade.filter }} />
                </div>
                <h3>{shade.name}</h3>
                <p>{shade.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>LIS Alaciados <a href="#inicio">Volver al inicio ↑</a></footer>
    </div>
  );
}
