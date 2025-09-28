import './header.css'
import logo from "../../assets/images/pawaii.pet-white.svg"
import cartIcon from "../../assets/images/cartIcon.svg"

function Header() {

    const date = new Date();
    let today = date.toLocaleDateString();
    return (
        <header >
            <div className="topbar">
                <img id='logo' src={logo} alt="logo" />
                <p id="slogan">Customized just for you!</p>
                <nav>
                    <a className="nav-link" href="/">Home</a>
                    <a className="nav-link" href="/about">About</a>
                    <a className="nav-link" href="/products">Products</a>
                    <img id="cart" src={cartIcon} alt="Shopping Cart" />
                </nav>
            </div>
            <div className="today">
                Today: <strong>{today}</strong>
            </div>
        </header>
    )



}
export default Header