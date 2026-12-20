import '../styles/category.css';
import { Fragment } from 'react';
import ShortItem from './ShortItem';
import Item from './Item';

function Category({ name, type, items }: { name: string, type?: string, items: string[] }) {
    return (
        <div className="category">
            <h2 className="category-name" id={name.toLowerCase()}>{name}</h2>
            {type === "long" && <hr className="item-divider category-divider" />}
            <div>
                {items.map((url, index) => (
                    <Fragment key={index}>
                        {type === "long" ? (
                            <>
                                <Item url={url} />
                                {index < items.length - 1 && <hr className="item-divider" />}
                            </>
                        ) : type === "short" ? (
                            <>
                                <ShortItem url={url} />
                                {index < items.length - 1 && (
                                    <span aria-hidden="true">{', '}</span>
                                )}
                            </>
                        ) : null}
                    </Fragment>
                ))}
                {type === "long" && <hr className="item-divider category-divider" />}
            </div>
        </div>
    );
}

export default Category;