import './body.css'
import mainImg from "../../assets/images/slogan-image.png"
import Product from './Product'
import { data } from '../../assets/data'

export default function Body() {



    return (
        <>
            <section className="hero">
                <img className="hero__img" src={mainImg} alt="Main Image" />
                <div className="hero__content">
                    <p className="hero__title">A warm welcome to all who wander.</p>
                    <p className="hero__desc">pawaii is a team of young people who love to made art.</p>
                </div>

            </section>
            <section className="mission">
                <h3 className='mission__title'>misson</h3>
                <h3 className="mission__sub-title">to help you craft a BRAND that is as AUTHENTIC as your ORIGIN STORY</h3>
                <p className='mission__desc'>We are a multidisciplinary design studio that specialises in creating intentional and impactful brand experiences for new and seasoned businesses around the world.</p>
            </section>

            <section className="products">
                <h2>our products</h2>
                {/* <ul>
                    <Product image={data[0].image} title={data[0].title} subtitle={data[0].subtitle} desc={data[0].desc} price={data[0].price} />
                    <Product image={data[1].image} title={data[1].title} subtitle={data[1].subtitle} desc={data[1].desc} price={data[1].price} />
                    <Product image={data[2].image} title={data[2].title} subtitle={data[2].subtitle} desc={data[2].desc} price={data[2].price} />
                </ul> */}
                <ul>
                    <Product {...data[0]} />
                    <Product {...data[1]} />
                    <Product {...data[2]} />
                </ul>
            </section>
        </>
    )
}