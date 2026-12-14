"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { shades } from "./shades";
import styles from "./storefront.module.css";

export function ShadeShowcase() {
  const [active, setActive] = useState(0);
  const shade = shades[active];

  function move(step: number) {
    setActive((current) => (current + step + shades.length) % shades.length);
  }

  return (
    <div id="tonos" className={styles.showcase} aria-label="Explorador de tonos">
      <div className={styles.swatches} role="group" aria-label="Seleccionar tono">
        {shades.map((option, index) => (
          <button key={option.name} type="button" aria-label={option.name}
            aria-pressed={active === index} onClick={() => setActive(index)}>
            <span style={{ backgroundColor: option.color }} />
          </button>
        ))}
      </div>
      <div className={styles.stage}>
        {shades.map((option, index) => {
          const position = (index - active + shades.length) % shades.length;
          return (
            <Image key={option.name} src="/lis-extension.png" alt={position === 0 ? `Extensión en tono ${option.name}` : ""}
              className={styles.product} data-position={position} width={1024} height={1536}
              sizes="(max-width: 700px) 55vw, 36vw" loading={index === 0 ? "eager" : "lazy"}
              style={{ filter: option.filter }} />
          );
        })}
      </div>
      <div className={styles.controls}>
        <Button type="button" size="icon" variant="outline" aria-label="Tono anterior" onClick={() => move(-1)}>
          <ArrowLeft />
        </Button>
        <p aria-live="polite">{shade.name} <span>{shade.description}</span></p>
        <Button type="button" size="icon" variant="outline" aria-label="Tono siguiente" onClick={() => move(1)}>
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
