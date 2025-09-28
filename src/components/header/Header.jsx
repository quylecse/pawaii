import './header.css'
import logo from "../../assets/images/pawaii.pet-white.svg"
import cartIcon from "../../assets/images/cartIcon.svg"

function Header() {
    return (
        <header >
            <div className="top-bar">
                <img id='logo' src={logo} alt="logo" />
                <p id="slogan">Customized just for you!</p>
                <nav>
                    <a className="nav-link" href="/">Home</a>
                    <a className="nav-link" href="/about">About</a>
                    <a className="nav-link" href="/products">Products</a>
                    <img id="cart" src={cartIcon} alt="Shopping Cart" />
                </nav>

            </div>
        </header>
    )
}
export default Header