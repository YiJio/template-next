'use client';

// packages
import { createContext, useContext, useEffect, useRef, useState } from 'react';

interface ModalContextType {
	openModal: (modalContent: React.ReactNode) => void;
	closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | null | undefined>(undefined);

export function useModal(): ModalContextType {
	const context = useContext(ModalContext);
	if (context === undefined || context === null) {
		throw new Error('useModal must be used within a ModalProvider');
	}
	return context;
}

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
	const [modalContent, setModalContent] = useState<React.ReactNode>(null);

	const openModal = (content: React.ReactNode) => setModalContent(content);
	const closeModal = () => setModalContent(null);

	return (
		<ModalContext.Provider value={{ openModal, closeModal }}>
			{children}
			{modalContent && <Modal onClose={closeModal}>{modalContent}</Modal>}
		</ModalContext.Provider>
	);
}

// the native <dialog> handles focus and the Escape key
const Modal = ({ children, onClose }: { children: React.ReactNode; onClose: () => void }) => {
	const ref = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = ref.current;
		if (dialog && !dialog.open) dialog.showModal();
	}, []);

	return (
		<dialog ref={ref} onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
			<div>{children}</div>
		</dialog>
	);
}
