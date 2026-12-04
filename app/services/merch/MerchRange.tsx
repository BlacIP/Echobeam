"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { includedList, includedRow } from "@/components/sections/IncludedSection";
import { range } from "@/content/merch";

export function MerchRange() {
  const [selected, setSelected] = useState<number | null>(null);
  const [preview, setPreview] = useState<{ index: number; x: number; y: number } | null>(null);

  function follow(event: PointerEvent<HTMLButtonElement>, index: number) {
    if (event.pointerType !== "mouse" || selected === index) return;
    const position = (cursor: number, viewport: number) =>
      Math.max(4, cursor + 176 <= viewport ? cursor + 16 : cursor - 176);
    setPreview({ index, x: position(event.clientX, window.innerWidth), y: position(event.clientY, window.innerHeight) });
  }

  return (
    <div onKeyDown={(event) => {
      if (event.key === "Escape") { setPreview(null); setSelected(null); }
    }}>
      <ul className={includedList}>
        {range.map((item, index) => (
          <li key={item.title} className="min-w-0">
            <button type="button" aria-expanded={selected === index} aria-controls={`merch-details-${index}`}
              className={`${includedRow} flex w-full items-center justify-between gap-3 text-left`}
              onPointerEnter={(event) => follow(event, index)}
              onPointerMove={(event) => follow(event, index)}
              onPointerLeave={() => setPreview(null)}
              onBlur={() => setPreview(null)}
              onClick={() => { setSelected(selected === index ? null : index); setPreview(null); }}>
              {item.title}
              <span aria-hidden className="text-muted md:hidden">{selected === index ? "−" : "+"}</span>
            </button>
            <div id={`merch-details-${index}`} hidden={selected !== index}>
              {selected === index && <>
                <div className="relative h-52">
                  <Image {...item.image} fill sizes="(min-width: 640px) 40vw, 92vw" className="object-contain object-left" />
                </div>
                <p className="py-4 text-sm text-muted">{item.examples}</p>
                {item.link && <Link href={item.link.href} className="mb-4 inline-block text-sm font-medium underline underline-offset-4">{item.link.label}</Link>}
              </>}
            </div>
          </li>
        ))}
      </ul>
      {preview && createPortal(
        <div aria-hidden="true" className="pointer-events-none fixed z-50 size-[160px] overflow-hidden rounded-2xl bg-paper shadow-lg" style={{ left: preview.x, top: preview.y }}>
          <Image src={range[preview.index].image.src} alt="" fill sizes="160px" className="object-cover" />
        </div>,
        document.body
      )}
    </div>
  );
}
