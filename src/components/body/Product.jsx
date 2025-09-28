import './product.css'

export default function Product({ image, title, subtitle, price, desc }) {
    return (
        <li className="product">
            <img className="product__image" src={image} alt={title} />
            <p className="product__price">{price}</p> {/* Moved price tag here */}

            <div className="product__content">
                <h3 className="product__title">{title}</h3>
                <h3 className="product__subtitle">{subtitle}</h3> {/* Changed to h4 for better semantics */}
                <p>{desc}</p>
                <button className="product__button">view details</button>
            </div>
        </li>
    )
}