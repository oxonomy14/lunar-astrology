'use client';

import { useEffect } from 'react';
import { LuX } from 'react-icons/lu';
import styles from './VideoModal.module.css';

type VideoModalProps = {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
};

export default function VideoModal({
  isOpen,
  onClose,
  videoUrl,
}: VideoModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.backdrop}
      onMouseDown={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label="Привітальне відео"
      >
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Закрити відео"
        >
          <LuX />
        </button>

        <video
          className={styles.video}
          controls
          autoPlay
          playsInline
          preload="none"
        >
          <source src={videoUrl} type="video/mp4" />
          Ваш браузер не підтримує відтворення відео.
        </video>
      </div>
    </div>
  );
}
