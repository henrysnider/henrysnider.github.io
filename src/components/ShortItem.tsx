type ShortItemData = {
    href: string;
    tooltip: string;
};

const shortItemFiles = import.meta.glob<ShortItemData>('../short-items/*.json', {
    eager: true,
    import: 'default',
});

function ShortItem({ url }: { url: string }) {
    const item = shortItemFiles[`../short-items/${url.toLowerCase()}.json`];

    return (
        <span>
            {item ? <a href={item.href} title={item.tooltip} target="_blank" rel="noopener noreferrer">{url}</a> : url}
        </span>
    );
}

export default ShortItem;
