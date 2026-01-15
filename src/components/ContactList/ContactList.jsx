import Contact from "../Contact/Contact";
import css from "./ContactList.module.css";

export default function ContactList({ contacts, onDeleteContact }) {
  return (
    <div className={css.listContainer}>
      {contacts.length === 0 ? (
        <p>No contacts found.</p>
      ) : (
        <ul className={css.list}>
          <li>
            {contacts.map((contact) => (
              <Contact
                key={contact.id}
                contact={contact}
                onDelete={() => onDeleteContact(contact.id)}
              />
            ))}
          </li>
        </ul>
      )}
    </div>
  );
}
