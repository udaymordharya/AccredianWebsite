"use client";

import { Button } from "@/components/ui/button";
import { useModal } from "@/context/ModalContext";

type Props = {
    text?: string;
};

export function CTAButton({ text = "Enquire Now" }: Props) {
    const { openModal } = useModal();

    return (
        <Button
            onClick={openModal}
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-3 text-lg font-semibold rounded-lg"
        >
            {text}
        </Button>
    );
}