import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/carousel.css';
import type { MediaData, PostData } from '../data/Types.tsx';

const PDFThumbnail = lazy(() => import('./PDFThumbnail.tsx'));

const postFiles = import.meta.glob<PostData>('../data/posts/*.json', {
    eager: true,
    import: 'default',
});

const mediaFiles = import.meta.glob<string>('../assets/*', {
    eager: true,
    query: '?url',
    import: 'default',
});

function Carousel({ mediaItems }: { mediaItems: MediaData[] }) {
    const [activeMediaIndex, setActiveMediaIndex] = useState(0);

    return (
        <div className="carousel" aria-label="Media carousel" role="group">
            {mediaItems.map((mediaItem, index) => {
                const post = mediaItem.type === 'post'
                    ? postFiles[`../data/posts/${mediaItem.src}`]
                    : undefined;
                const media = mediaItem.type === 'post' ? post?.snapshot : mediaItem;
                const key = `${mediaItem.src}-${index}`;

                if (!media) {
                    return (
                        <figure className="slide" key={key} hidden={index !== activeMediaIndex}>
                            <figcaption className="caption" role="alert">
                                Unable to load data for "{mediaItem.src}".
                            </figcaption>
                        </figure>
                    );
                }

                return (
                    <figure
                        className="slide"
                        key={key}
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
                            <div className="image-frame">
                                <img
                                    className="image"
                                    src={mediaFiles[`../assets/${media.src}`]}
                                    alt={media.alt}
                                    style={{ transform: `scale(${media.zoom ?? 1})` }}
                                />
                            </div>
                        )}
                        <figcaption className="caption">
                            <h4>
                                {media.type === 'pdf' ? (
                                    <Link to={`/viewer?pdf=${encodeURIComponent(media.src)}`}>
                                        {media.alt}
                                    </Link>
                                ) : mediaItem.type === 'post' ? (
                                    <Link to={`/post?id=${encodeURIComponent(mediaItem.src)}`}>
                                        {media.alt}
                                    </Link>
                                ) : (
                                    media.alt
                                )}
                            </h4>
                            <p>{media.description}</p>
                        </figcaption>
                    </figure>
                );
            })}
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