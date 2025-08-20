import type { Contact } from '../../types';

interface ContactListProps {
  contacts: Contact[];
  selectedId: number;
  dispatch: (action: any) => void;
}

export default function ContactList({ contacts, selectedId, dispatch }: ContactListProps) {
  return (
    <section className="contact-list">
      <h3>联系人</h3>
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <button
              className={`contact-button ${selectedId === contact.id ? 'active' : ''}`}
              onClick={() => {
                dispatch({
                  type: 'changed_selection',
                  contactId: contact.id,
                });
              }}
            >
              {selectedId === contact.id ? <b>{contact.name}</b> : contact.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
