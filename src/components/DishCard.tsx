import type { Dish } from "../types";
import { buildWhatsAppOrderLink } from "../data/site";
import "./DishCard.css";

interface Props {
  dish: Dish;
}

export default function DishCard({ dish }: Props) {
  return (
    <article className="ticket reveal">
      <div className="ticket__image-wrap">
        <img src={dish.image} alt={dish.name} loading="lazy" />
        {dish.popular && <span className="ticket__badge">Guest favourite</span>}
        {dish.spicy && <span className="ticket__spicy" title="Spicy" aria-label="Spicy">Spicy</span>}
      </div>

      <div className="ticket__perforation" aria-hidden="true" />

      <div className="ticket__body">
        <div className="ticket__row">
          <h3 className="ticket__name">{dish.name}</h3>
          <span className="ticket__price">{dish.price}</span>
        </div>
        <p className="ticket__desc">{dish.description}</p>

        <a
          href={buildWhatsAppOrderLink(dish.name, dish.price)}
          target="_blank"
          rel="noreferrer"
          className="ticket__cta"
        >
          <span className="ticket__cta-stamp">Send order →</span>
          <span className="ticket__cta-sub">Opens WhatsApp</span>
        </a>
      </div>
    </article>
  );
}