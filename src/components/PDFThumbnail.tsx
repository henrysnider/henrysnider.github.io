import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
).toString();

function PDFThumbnail({
    file,
    title,
    zoom = 2.5,
    pageNumber = 1,
}: {
    file: string;
    title: string;
    zoom?: number;
    pageNumber?: number;
}) {
    const [frame, setFrame] = useState({ width: 0, height: 0 });
    const [pageSize, setPageSize] = useState<{ width: number; height: number } | null>(null);
    const [error, setError] = useState<string | null>(null);
    const previewRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = previewRef.current;
        if (!element) {
            return;
        }

        const observer = new ResizeObserver(([entry]) => {
            setFrame({
                width: entry.contentRect.width,
                height: entry.contentRect.height,
            });
        });

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    const pageWidth = pageSize
        ? Math.min(frame.width, frame.height * pageSize.width / pageSize.height, 240)
        : 0;

    return (
        <div
            className="pdf-preview"
            ref={previewRef}
            role="img"
            aria-label={`Preview of ${title}`}
        >
            {error ? (
                <p role="alert">{error}</p>
            ) : (
                <Document
                    file={file}
                    loading={<p>Loading PDF preview...</p>}
                    onLoadSuccess={(document) => {
                        document.getPage(1)
                            .then((page) => {
                                const viewport = page.getViewport({ scale: 1 });
                                setPageSize({ width: viewport.width, height: viewport.height });
                            })
                            .catch((loadError: unknown) => {
                                const message = loadError instanceof Error
                                    ? loadError.message
                                    : String(loadError);
                                setError(`Unable to preview PDF: ${message}`);
                            });
                    }}
                    onLoadError={(loadError) =>
                        setError(`Unable to preview PDF: ${loadError.message}`)
                    }
                >
                    {pageWidth > 0 && (
                        <Page
                            pageNumber={pageNumber}
                            width={Math.floor(pageWidth)}
                            scale={zoom}
                            renderTextLayer={false}
                            renderAnnotationLayer={false}
                        />
                    )}
                </Document>
            )}
        </div>
    );
}

export default PDFThumbnail;
