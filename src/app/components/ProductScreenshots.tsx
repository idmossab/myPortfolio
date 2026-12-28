import { useEffect, useRef, useState } from "react";
import type { Media } from "../../content/portfolio";
import { useI18n } from "../i18n";


// Real listing screenshots; each one enlarges in a nested native dialog.
export function ProductScreenshots({
  shots,
  portrait = false,
  caption,
}: {
  shots: Media[];
  portrait?: boolean;
  caption?: string; // default: the store-listing note; "" shows none
}) {
  const images = shots;
  const v = useI18n().t.ui.visuals;
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (selected !== null) dialog.current?.showModal();
  }, [selected]);
  function close() {
    dialog.current?.close();
  }
  return (
    <div className={`screenshot-evidence${portrait ? " is-portrait" : ""}`}>
      <div className="screenshot-gallery">
        {images.map((image, index) => (
          <figure key={image.src}>
            <button
              aria-label={v.enlarge(image.alt)}
              onClick={(event) => {
                lastTrigger.current = event.currentTarget;
                setSelected(index);
              }}
            >
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
              />
            </button>
          </figure>
        ))}
      </div>
      {caption !== "" && (
        <p className="screenshot-source">
          {caption ?? v.gallery}
        </p>
      )}
      <dialog
        ref={dialog}
        className="image-dialog"
        aria-label={v.enlarged}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            close();
          }
        }}
        onCancel={(event) => {
          event.preventDefault();
          event.stopPropagation();
          close();
        }}
        onClose={(event) => {
          event.stopPropagation();
          setSelected(null);
          lastTrigger.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="dialog-toolbar">
          <p>{selected !== null ? images[selected].alt : ""}</p>
          <button onClick={close} autoFocus>
            {v.closeImage}
          </button>
        </div>
        {selected !== null && (
          <div className="image-view" tabIndex={0} role="group" aria-label={v.enlarged}>
            <img
              className={images[selected].width > images[selected].height ? "is-landscape" : undefined}
              src={images[selected].src}
              alt={images[selected].alt}
              width={images[selected].width}
              height={images[selected].height}
            />
          </div>
        )}
      </dialog>
    </div>
  );
}
