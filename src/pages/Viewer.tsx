import { lazy, Suspense } from 'react';
import { useSearchParams } from 'react-router-dom';
import '../styles/viewer.css';

const PDFFileViewer = lazy(() => import('../components/PDFDocumentViewer.tsx'));

const pdfFiles = import.meta.glob<string>('../assets/*.pdf', {
    eager: true,
    query: '?url',
    import: 'default',
});

function Viewer() {
    const [searchParams] = useSearchParams();
    const pdfName = searchParams.get('pdf');
    const file = pdfName ? pdfFiles[`../assets/${pdfName}`] : undefined;

    return (
        <main className="pdf-viewer">
            {!pdfName ? (
                <p role="alert">Choose a PDF with the ?pdf=filename.pdf URL parameter.</p>
            ) : !file ? (
                <p role="alert">No PDF asset found for &quot;{pdfName}&quot;.</p>
            ) : (
                <Suspense fallback={<p>Loading PDF viewer...</p>}>
                    <PDFFileViewer key={file} pdfName={pdfName} file={file} />
                </Suspense>
            )}
        </main>
    );
}

export default Viewer;