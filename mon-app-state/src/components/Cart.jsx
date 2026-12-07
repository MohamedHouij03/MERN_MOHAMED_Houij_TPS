import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, clearCart, applyPromoCode } from '../redux/cartSlice';

export default function Cart() {
  const { items, totalCount, totalPrice, discountPercent } = useSelector(
    (state) => state.cart
  );
  const dispatch = useDispatch();
  const [code, setCode] = useState(''); // état local : seul ce composant l'utilise

  const discountedPrice = totalPrice * (1 - discountPercent / 100);

  const handlePromo = (e) => {
    e.preventDefault();
    dispatch(applyPromoCode(code));
  };

  return (
    <section className="card">
      <h2>Mon panier Redux</h2>

      {items.length === 0 ? (
        <p className="vide">Le panier est actuellement vide.</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} className="ligne">
              <span>
                {item.name}{' '}
                <span className="prix">
                  ({item.price} DT x {item.quantity})
                </span>
              </span>
              <span>
                <button onClick={() => dispatch(removeItem(item.id))}>-</button>
                <span> {item.quantity} </span>
                <button onClick={() => dispatch(addItem(item))}>+</button>
              </span>
            </div>
          ))}

          <p>Nombre total d'articles : <strong>{totalCount}</strong></p>

          {/* Défi 2 : code promo */}
          <form onSubmit={handlePromo}>
            <input
              type="text"
              placeholder="Code promo"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <button type="submit">Appliquer</button>
          </form>

          {discountPercent > 0 ? (
            <>
              <p className="total">
                Montant Total : <s>{totalPrice} DT</s>
              </p>
              <p className="total remise">
                Après remise (-{discountPercent} %) : {discountedPrice.toFixed(2)} DT
              </p>
            </>
          ) : (
            <p className="total">Montant Total : {totalPrice} DT</p>
          )}

          <button onClick={() => dispatch(clearCart())}>Vider le panier</button>
        </>
      )}
    </section>
  );
}
