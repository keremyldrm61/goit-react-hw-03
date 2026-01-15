import css from "./Contact.module.css";
import { MdAccountCircle } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";

export default function Contact({ contact, onDelete }) {
  return (
    <div className={css.contactCard}>
      <div className={css.contactInfo}>
        <div>
          <div className={css.name}>
            <MdAccountCircle style={{ fontSize: "26px" }} />
            {contact.name}
          </div>
          <div className={css.phone}>
            <BsFillTelephoneFill style={{ fill: "black", fontSize: "20px" }} />
            {contact.number}
          </div>
        </div>
      </div>
      <button onClick={onDelete} className={css.deleteButton}>
        Delete
      </button>
    </div>
  );
}
