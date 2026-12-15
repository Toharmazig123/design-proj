import { useNavigate } from "react-router";
import { useStore } from "./store";
import { Icon } from "./ui";

import {
  getProductImage,
  getProductPrice,
  type DatabaseProduct,
} from "./useProducts";

export default function DatabaseProductCard({
  product,
}: {
  product: DatabaseProduct;
}) {
  const navigate = useNavigate();

  const {
    saved,
    toggleSaved,
    addCart,
    compare,
    toggleCompare,
  } = useStore();

  const image = getProductImage(product);
  const price = getProductPrice(product);

  return (
    <article className="product">

      <button
        className="product-image"
        onClick={() =>
          navigate(`/product/${product.id}`)
        }
      >
        {image ? (
          <img src={image} alt={product.name} />
        ) : (
          <div
            style={{
              height: "100%",
              minHeight: "220px",
              display: "grid",
              placeItems: "center",
              background: "#eeeae3",
              color: "#968873",
            }}
          >
            תמונה תתווסף בקרוב
          </div>
        )}

        {product.is_customizable && (
          <span>ניתן להתאמה אישית</span>
        )}
      </button>

      <button
        className={
          saved.includes(product.id)
            ? "heart-button saved"
            : "heart-button"
        }
        onClick={() => toggleSaved(product.id)}
      >
        <Icon name="heart" size={18} />
      </button>

      <div className="product-info">
        <button
          onClick={() =>
            navigate(`/product/${product.id}`)
          }
        >
          <h3>{product.name}</h3>

          <p>
            {product.material} · {product.color}
          </p>
        </button>

        <div>
          {product.sale_price !== null && (
            <del>
              ₪{product.price.toLocaleString("he-IL")}
            </del>
          )}

          <strong>
            ₪{price.toLocaleString("he-IL")}
          </strong>
        </div>
      </div>

      <div className="product-actions">
        <button onClick={() => addCart(product.id)}>
          הוספה לסל
        </button>

        <button
          className={
            compare.includes(product.id)
              ? "selected"
              : ""
          }
          onClick={() => toggleCompare(product.id)}
        >
          <Icon name="compare" size={15} />
        </button>
      </div>

    </article>
  );
}