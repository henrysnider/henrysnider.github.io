import '../styles/category.css';
import Item from './Item';

function Category({ name, items }: { name: string, items: string[] }) {
    return (
        <div className="category">
            <h2 className="category-name">{name}</h2>
            <hr className="item-divider category-divider" />
            <div className="category-items">
                {items.map((url, index) => (
                    <div key={index}>
                        <Item url={url} />
                        {index < items.length - 1 && <hr className="item-divider" />}
                    </div>
                ))}
            <hr className="item-divider category-divider" />
            </div>
        </div>
    );
}

export default Category;