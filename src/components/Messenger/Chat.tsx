import type { Contact } from '../../types';

interface ChatProps {
  contact: Contact;
  message: string;
  dispatch: (action: any) => void;
}

export default function Chat({ contact, message, dispatch }: ChatProps) {
  return (
    <section className="chat">
      <h3>和 {contact.name} 聊天</h3>
      <textarea
        value={message}
        placeholder={`和 ${contact.name} 聊天`}
        onChange={(e) => {
          dispatch({
            type: 'edited_message',
            message: e.target.value,
          });
        }}
        className="chat-textarea"
      />
      <br />
      <button
        onClick={() => {
          alert(`正在发送 "${message}" 到 ${contact.email}`);
          dispatch({
            type: 'sent_message',
          });
        }}
        className="send-button"
        disabled={!message.trim()}
      >
        发送到 {contact.email}
      </button>
    </section>
  );
}
