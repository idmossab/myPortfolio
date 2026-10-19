import { useEffect, useRef, useState } from "react";

const images = [
  {
    file: "inspector-console.png",
    text: "A runtime error on a local test page.",
  },
  {
    file: "inspector-details.png",
    text: "An observable 401 response from 01Blog.",
  },
  {
    file: "inspector-panel.png",
    text: "Inactive outside local development URLs.",
  },
];
export function ProductScreenshots() {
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
    <div className="screenshot-evidence">
      <div className="screenshot-gallery">
        {images.map((image, index) => (
          <figure key={image.file}>
            <button
              aria-label={`Enlarge screenshot: ${image.text}`}
              onClick={(event) => {
                lastTrigger.current = event.currentTarget;
                setSelected(index);
              }}
            >
              <img
                src={`/media/${image.file}`}
                alt={image.text}
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </button>
            <figcaption>{image.text}</figcaption>
          </figure>
        ))}
      </div>
      <p className="screenshot-source">
        Actual screenshots from the{" "}
        <a
          href="https://chromewebstore.google.com/detail/smart-error-inspector/moogpbllhkfjegcnhnjidbijgjgahaod"
          target="_blank"
          rel="noopener noreferrer"
        >
          store listing
        </a>
        . Select to enlarge.
      </p>
      <dialog
        ref={dialog}
        className="image-dialog"
        aria-label="Enlarged product screenshot"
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
          <p>{selected !== null ? images[selected].text : ""}</p>
          <button onClick={close} autoFocus>
            Close ×
          </button>
        </div>
        {selected !== null && (
          <img
            src={`/media/${images[selected].file}`}
            alt={images[selected].text}
            width="1280"
            height="800"
          />
        )}
      </dialog>
    </div>
  );
}
