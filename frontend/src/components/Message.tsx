import styles from './Message.module.css';

interface MessageProps {
  message?: string;
}

function Message({ message }: MessageProps) {
  return (
    <div className={styles.banner}>
      <p>{ message }</p>
    </div>
  );
}

export default Message;
