"use client";

import Image from "next/image";
import { useId, useRef, type MouseEvent } from "react";
import type { Certificate } from "@/lib/certificates";

const external = { target: "_blank", rel: "noopener noreferrer" };

/** Click to view the certificate full size. Without JavaScript the link opens the file itself. */
export function CertificateCard({ id, title, issuer, date, note, image, file, verify }: Certificate) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const open = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    dialogRef.current?.showModal();
  };
  const closeOnBackdrop = (e: MouseEvent) => {
    if (e.target === dialogRef.current) dialogRef.current.close();
  };

  return (
    <article id={id} className="certificate">
      {/* The button below does the same job, so keyboards and screen readers skip this one. */}
      <a href={file.href} onClick={open} tabIndex={-1} aria-hidden="true" data-reveal="mat" className="mat">
        <span className="sheet">
          <Image
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 440px, 74vw"
            className="h-auto w-full scale-[1.02]"
          />
        </span>
      </a>

      <div data-reveal className="mt-7">
        <h3 className="text-2xl font-semibold leading-tight tracking-tight">{title}</h3>
        <p className="mt-2 font-medium">{issuer}</p>
        <p className="text-base text-slate">{date}</p>
        <p className="mt-3 max-w-[52ch] text-slate">{note}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
          <a href={file.href} onClick={open} aria-haspopup="dialog" className="btn btn-ink">
            View certificate<span className="sr-only">: {title}</span>
          </a>
          {verify && (
            <a href={verify.href} {...external} className="link inline-flex min-h-11 items-center">
              {verify.label}
            </a>
          )}
        </div>
      </div>

      <dialog ref={dialogRef} aria-labelledby={titleId} onClick={closeOnBackdrop} className="certificate-dialog">
        <div className="sticky top-0 z-10 bg-paper px-5 py-3 sm:px-7">
          <div className="flex items-center justify-between gap-6">
            <h3 id={titleId} className="text-lg font-semibold leading-snug tracking-tight">
              {title}
            </h3>
            <button type="button" onClick={() => dialogRef.current?.close()} className="btn btn-ink shrink-0">
              Close
            </button>
          </div>
          <div className="flex flex-wrap gap-x-6">
            <a href={file.href} {...external} className="link inline-flex min-h-11 items-center">
              {file.label}
            </a>
            {verify && (
              <a href={verify.href} {...external} className="link inline-flex min-h-11 items-center">
                {verify.label}
              </a>
            )}
          </div>
        </div>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1024px) 960px, 100vw"
          className="h-auto w-full"
        />
      </dialog>
    </article>
  );
}
