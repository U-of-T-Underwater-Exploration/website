import React, { useEffect, useRef, useState } from "react";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf";

// The worker file is copied into /public so it loads from the site itself.
pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.js`;

// One page: reserves its space immediately (so the scrollbar is right), and only
// draws when it comes near the screen. Redraws sharply if the width changes.
const PdfPage = ({ doc, n, total }) => {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const [ratio, setRatio] = useState(1.414);
  const [visible, setVisible] = useState(false);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    let live = true;
    doc.getPage(n).then((p) => {
      const v = p.getViewport({ scale: 1 });
      if (live) setRatio(v.height / v.width);
    });
    return () => {
      live = false;
    };
  }, [doc, n]);

  useEffect(() => {
    const el = wrap.current;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), {
      rootMargin: "1200px 0px",
    });
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    io.observe(el);
    ro.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!visible || !width) return undefined;
    let task;
    let live = true;
    doc.getPage(n).then((p) => {
      if (!live) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const base = p.getViewport({ scale: 1 });
      const vp = p.getViewport({ scale: (width / base.width) * dpr });
      const c = canvas.current;
      c.width = Math.floor(vp.width);
      c.height = Math.floor(vp.height);
      task = p.render({ canvasContext: c.getContext("2d"), viewport: vp });
      task.promise.catch(() => {});
    });
    return () => {
      live = false;
      if (task) task.cancel();
    };
  }, [doc, n, visible, width]);

  return (
    <div
      ref={wrap}
      className="relative w-full overflow-hidden rounded-[3px] bg-navy/10 shadow-xl"
      style={{ aspectRatio: `1 / ${ratio}` }}
    >
      <canvas
        ref={canvas}
        role="img"
        aria-label={`Page ${n} of ${total}`}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
};

// Renders every page of a PDF as a scrolling document.
const PdfPages = ({ url, fallbackHref }) => {
  const [doc, setDoc] = useState(null);
  const [state, setState] = useState({ status: "loading", loaded: 0, total: 0 });

  useEffect(() => {
    setDoc(null);
    setState({ status: "loading", loaded: 0, total: 0 });
    const task = pdfjs.getDocument({ url });
    task.onProgress = ({ loaded, total }) => setState((s) => ({ ...s, loaded, total: total || s.total }));
    let live = true;
    task.promise.then(
      (d) => {
        if (!live) return;
        setDoc(d);
        setState((s) => ({ ...s, status: "ready" }));
      },
      () => live && setState((s) => ({ ...s, status: "error" }))
    );
    return () => {
      live = false;
      task.destroy();
    };
  }, [url]);

  if (state.status === "error") {
    return (
      <div className="rounded-[3px] border border-navy/20 bg-white p-8 text-navy">
        <p className="font-display text-d-4">The newsletter couldn't be displayed here.</p>
        <p className="mt-2 text-navy/80">
          Your browser may be blocking it. You can still{" "}
          <a href={fallbackHref} className="link-under text-lake" target="_blank" rel="noopener noreferrer">
            open the PDF directly
          </a>
          .
        </p>
      </div>
    );
  }

  if (!doc) {
    const mb = (b) => (b / 1048576).toFixed(1);
    const pct = state.total ? Math.round((state.loaded / state.total) * 100) : null;
    return (
      <div aria-live="polite" className="rounded-[3px] bg-white/60 p-8 text-navy">
        <p className="font-display text-d-4">Loading the newsletter…</p>
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-navy/15">
          <div
            className="h-full rounded-full bg-lake transition-[width]"
            style={{ width: pct === null ? "15%" : `${pct}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-navy/70">
          {state.total ? `${mb(state.loaded)} of ${mb(state.total)} MB` : state.loaded ? `${mb(state.loaded)} MB` : "Starting"}
        </p>
      </div>
    );
  }

  return (
    <ol className="space-y-6 md:space-y-8" aria-label="Newsletter pages">
      {Array.from({ length: doc.numPages }, (_, i) => (
        <li key={i}>
          <PdfPage doc={doc} n={i + 1} total={doc.numPages} />
        </li>
      ))}
    </ol>
  );
};

export default PdfPages;
