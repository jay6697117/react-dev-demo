import { useReducer } from 'react';
import type { Contact } from '../../types';
import { messengerReducer, initialState } from '../../reducers/messengerReducer';
import Chat from './Chat';
import ContactList from './ContactList';
import './Messenger.css';

const contacts: Contact[] = [
  { id: 0, name: 'Taylor', email: 'taylor@mail.com' },
  { id: 1, name: 'Alice', email: 'alice@mail.com' },
  { id: 2, name: 'Bob', email: 'bob@mail.com' },
];

export default function Messenger() {
  const [state, dispatch] = useReducer(messengerReducer, initialState);
  const message = state.messages[state.selectedId];
  const contact = contacts.find((c) => c.id === state.selectedId);

  if (!contact) {
    return <div>联系人未找到</div>;
  }

  return (
    <div className="messenger">
      <h1>消息应用</h1>
      <div className="messenger-content">
        <ContactList
          contacts={contacts}
          selectedId={state.selectedId}
          dispatch={dispatch}
        />
        <Chat
          key={contact.id}
          message={message}
          contact={contact}
          dispatch={dispatch}
        />
      </div>
    </div>
  );
}
