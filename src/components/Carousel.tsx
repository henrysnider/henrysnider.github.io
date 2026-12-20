import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/carousel.css';

const PDFThumbnail = lazy(() => import('./PDFThumbnail.tsx'));

export type MediaItem = {
    type: string;
    src: string;
    alt: string;
    description: string;
    zoom?: number;
    page?: number;
};

const mediaFiles = import.meta.glob<string>('../assets/*', {
    eager: true,
    query: '?url',
    import: 'default',
});

function Carousel({ mediaItems }: { mediaItems: MediaItem[] }) {
    const [activeMediaIndex, setActiveMediaIndex] = useState(0);

    return (
        <div className="carousel" aria-label="Media carousel" role="group">
            {mediaItems.map((media, index) => (
                <figure
                    className="slide"
                    key={`${media.src}-${index}`}
                    hidden={index !== activeMediaIndex}
                >
                    {media.type === 'pdf' ? (
                        <Suspense fallback={<div className="pdf-preview">Loading preview...</div>}>
                            <PDFThumbnail
                                file={mediaFiles[`../assets/${media.src}`]}
                                title={media.alt}
                                zoom={media.zoom}
                                pageNumber={media.page}
                            />
                        </Suspense>
                    ) : (
                        <img
                            className="image"
                            src={mediaFiles[`../assets/${media.src}`]}
                            alt={media.alt}
                        />
                    )}
                    <figcaption className="caption">
                        <h4>
                            {media.type === 'pdf' ? (
                                <Link to={`/viewer?pdf=${encodeURIComponent(media.src)}`}>
                                    {media.alt}
                                </Link>
                            ) : (
                                media.alt
                            )}
                        </h4>
                        <p>{media.description}</p>
                    </figcaption>
                </figure>
            ))}
            {mediaItems.length > 1 && (
                <>
                    <button
                        aria-label="Previous photo"
                        className="button previous"
                        onClick={() => setActiveMediaIndex((index : number) =>
                            (index - 1 + mediaItems.length) % mediaItems.length
                        )}
                        type="button"
                    >
                        &lt;
                    </button>
                    <button
                        aria-label="Next photo"
                        className="button next"
                        onClick={() => setActiveMediaIndex((index : number) =>
                            (index + 1) % mediaItems.length
                        )}
                        type="button"
                    >
                        &gt;
                    </button>
                </>
            )}
        </div>
    );
}

export default Carousel;