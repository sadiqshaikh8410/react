import react from "react"
import light4 from "../assets/light4.jpg";
import avengars from "../assets/avengars.jpg";
import ruler from "../assets/ruler.jpg";
import transperate2 from "../assets/transperate2.jpg";
import spinner from "../assets/spinner.jpg";
import img from "../assets/img.jpg";
const Card = () => {
  return (
    <>
      <div class="Firstproduct">
        <div className="product-image-container">
          <img src={light4} />
        </div>
        <h1> LED light with Horn</h1>
        <h2>purchase product</h2>
        <h3>Price : 150</h3>
        <button>purchase</button>

      </div>

      <div class="Firstproduct">
        <div className="product-image-container">
          <img src={avengars} />
        </div>
        <h1> Cartoon dairy with pen </h1>
        <h2>purchase product</h2>
        <h3>Price : 50</h3>
        <button>purchase</button>

      </div>
      <div class="Firstproduct">
        <div className="product-image-container">
          <img src={ruler} />
        </div>
        <h1> Cartoon dairy with pen </h1>
        <h2>purchase product</h2>
        <h3>Price : 50</h3>
        <button>purchase</button>

      </div>
      <div class="Firstproduct">
        <div className="product-image-container">
          <img src={transperate2} />
        </div>
        <h1> Pancil Case </h1>
        <h2>purchase product</h2>
        <h3>Price : 100</h3>
        <button>purchase</button>

      </div>
      <div class="Firstproduct">
        <div className="product-image-container">
          <img src={spinner} />
        </div>
        <h1> Pancil Case with spinner </h1>
        <h2>purchase product</h2>
        <h3>Price : 100</h3>
        <button>purchase</button>

      </div>
      <div class="Firstproduct">
        <div className="product-image-container">
          <img src={img} />
        </div>
        <h1> Pancil Case </h1>
        <h2>purchase product</h2>
        <h3>Price : 150</h3>
        <button>purchase</button>

      </div>
    </>

  )
}

export default Card;