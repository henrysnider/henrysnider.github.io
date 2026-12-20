import '../styles/category.css';
import type { ShortItemData } from '../data/Types.tsx';

const shortItemFiles = import.meta.glob<ShortItemData>('../data/short-items/*.json', {
    eager: true,
    import: 'default',
});

function ShortItem({ url }: { url: string }) {
    const item = shortItemFiles[`../data/short-items/${url.toLowerCase()}.json`];

    return (
        <span className="short-item">
            {item ? <a href={item.href} title={item.tooltip} target="_blank" rel="noopener noreferrer">{url}</a> : url}
        </span>
    );
}

export default ShortItem;
