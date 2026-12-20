let lockCount = 0;
let savedHtmlOverflow: string | null = null;
let savedBodyOverflow: string | null = null;

/**
 * Reference-counted scroll lock for the document.
 *
 * Multiple components (e.g. letter, timeline, gallery modals) can call
 * `lockScroll` independently. Scrolling is only re-enabled once every
 * caller has released its lock via `unlockScroll`, so one modal can never
 * accidentally unlock the page while another modal is still open.
 *
 * The previous inline `overflow` values on `document.documentElement` and
 * `document.body` are saved and restored exactly, so calling this from
 * several components or on repeated open/close cycles never leaves the page
 * locked or permanently alters the stylesheet.
 */
export function lockScroll(): void {
  if (typeof document === "undefined") return;

  if (lockCount === 0) {
    savedHtmlOverflow = document.documentElement.style.overflow;
    savedBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  }

  lockCount += 1;
}

export function unlockScroll(): void {
  if (typeof document === "undefined") return;

  if (lockCount > 0) {
    lockCount -= 1;

    if (lockCount === 0) {
      document.documentElement.style.overflow = savedHtmlOverflow ?? "";
      document.body.style.overflow = savedBodyOverflow ?? "";
      savedHtmlOverflow = null;
      savedBodyOverflow = null;
    }
  }
}

export function isScrollLocked(): boolean {
  return lockCount > 0;
}
