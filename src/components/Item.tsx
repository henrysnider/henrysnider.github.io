import { useEffect, useState, Fragment } from 'react';
import '../styles/home.css';
import type {MediaItem} from './Carousel.tsx';
import Carousel from './Carousel.tsx';

type ItemData = {
    title: string;
    description: string;
    bullets: {
        title?: string;
        bullets?: string[];
    }[];
    media?: MediaItem[];
};

const itemFiles = import.meta.glob<{ default: ItemData }>('../data/items/*.json');

function Item({ url }: { url: string }) {
    const [item, setItem] = useState<ItemData | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;
        const loadItem = itemFiles[`../data/items/${url}.json`];

        if (!loadItem) {
            setError(`No item data found for "${url}".`);
            return;
        }

        loadItem()
            .then(({ default: data }) => {
                if (!cancelled) {
                    setItem(data);
                }
            })
            .catch(() => {
                if (!cancelled) {
                    setError(`Unable to load item data for "${url}".`);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [url]);

    const mediaItems = item?.media ?? [];

    return (
        <div aria-busy={!item && !error} className="item">
            {error ? (
                <p role="alert">{error}</p>
            ) : item ? (
                <>
                    <div className="item-component item-header">
                        <h3 className="item-title">{item.title}</h3>
                        <p className="item-description">{item.description}</p>
                    </div>
                    <div className="item-component item-bullets">
                        
                        {item.bullets.map((bullet, index) => (
                            <Fragment key={index}>
                            <span>
                                {bullet.title && <strong className="bullet-title">{bullet.title}</strong>}
                                {bullet.bullets && (
                                    <ul>
                                        {bullet.bullets.map((subBullet) => (
                                            <li key={subBullet}>{subBullet}</li>
                                        ))}
                                    </ul>
                                )}
                            </span>
                            {index < item.bullets.length - 1 && <br />}
                            </Fragment>
                        ))}
                    </div>
                    {mediaItems.length > 0 && (
                        <Carousel mediaItems={mediaItems} />
                    )}
                </>
            ) : (
                <p>Loading...</p>
            )}
       </div>
    );
}

export default Item;