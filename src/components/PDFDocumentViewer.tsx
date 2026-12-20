import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
).toString();

type PDFMetadata = {
    title: string;
    description: string
};

const pdfMetadataFiles = import.meta.glob<PDFMetadata>('../data/pdfmeta/*.json', {
    eager: true,
    import: 'default',
});

function PDFDocumentViewer({ pdfName, file }: { pdfName: string; file: string }) {
    const [pageNumber, setPageNumber] = useState(1);
    const [numPages, setNumPages] = useState<number | null>(null);
    const [pageWidth, setPageWidth] = useState(0);
    const [zoom, setZoom] = useState(100);
    const [error, setError] = useState<string | null>(null);
    const documentRef = useRef<HTMLDivElement>(null);
    const metadataName = pdfName.replace(/\.pdf$/i, '');
    const metadata = pdfMetadataFiles[`../data/pdfmeta/${metadataName}.json`];

    useEffect(() => {
        const element = documentRef.current;
        if (!element) {
            return;
        }

        const observer = new ResizeObserver(([entry]) => {
            setPageWidth(Math.min(entry.contentRect.width, 900));
        });

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            {metadata && metadata['description'] ? (
                <span className="pdf-description">{metadata['description']}</span>
            ) : null}
            <div className="pdf-viewer-toolbar">
                {metadata ? (
                    <h1>{metadata.title}</h1>
                ) : (
                    <h1>{pdfName.replace(/\.pdf$/i, '')}</h1>
                )}
                <div className="pdf-viewer-controls">
                    {numPages !== null && (
                        <>
                            <div className="pdf-page-controls" aria-label="PDF page controls">
                                <button
                                    className="button"
                                    type="button"
                                    onClick={() => setPageNumber((page) => Math.max(1, page - 1))}
                                    disabled={pageNumber <= 1}
                                    aria-label="Previous page"
                                >
                                    &lt;
                                </button>
                                <span aria-live="polite">
                                    Page {pageNumber} of {numPages}
                                </span>
                                <button
                                    className="button"
                                    type="button"
                                    onClick={() =>
                                        setPageNumber((page) => Math.min(numPages, page + 1))
                                    }
                                    disabled={pageNumber >= numPages}
                                    aria-label="Next page"
                                >
                                    &gt;
                                </button>
                            </div>
                            <div className="pdf-zoom-controls" aria-label="PDF zoom controls">
                                <button
                                    className="button"
                                    type="button"
                                    onClick={() => setZoom((current) => Math.max(50, current - 25))}
                                    disabled={zoom <= 50}
                                    aria-label="Zoom out"
                                >
                                    −
                                </button>
                                <span aria-live="polite">{zoom}%</span>
                                <button
                                    className="button"
                                    type="button"
                                    onClick={() => setZoom((current) => Math.min(200, current + 25))}
                                    disabled={zoom >= 200}
                                    aria-label="Zoom in"
                                >
                                    +
                                </button>
                            </div>
                        </>
                    )}
                    <a className="button download-button" href={file} download={pdfName}>
                        &#10515;
                    </a>
                </div>
            </div>
            <div className="pdf-document" ref={documentRef}>
                {error ? (
                    <p role="alert">{error}</p>
                ) : (
                    <Document
                        file={file}
                        loading={<p>Loading PDF...</p>}
                        onLoadSuccess={({ numPages: pageCount }) => setNumPages(pageCount)}
                        onLoadError={(loadError) =>
                            setError(`Unable to load PDF: ${loadError.message}`)
                        }
                    >
                        {pageWidth > 0 && (
                            <Page
                                pageNumber={pageNumber}
                                width={Math.round(pageWidth * zoom / 100)}
                                renderTextLayer={false}
                                renderAnnotationLayer={false}
                            />
                        )}
                    </Document>
                )}
            </div>
        </>
    );
}

export default PDFDocumentViewer;
