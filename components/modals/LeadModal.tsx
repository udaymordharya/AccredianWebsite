"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import LeadForm from "@/components/cards/lead";
import { useModal } from "@/context/ModalContext";

export function LeadModal() {
    const { isOpen, closeModal } = useModal();

    return (
        <Dialog open={isOpen} onOpenChange={closeModal}>
            <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden border-none rounded-2xl shadow-2xl">
                <div className="bg-white p-8 md:p-12">
                    <DialogHeader className="mb-8">
                        <DialogTitle className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
                            Ready to Transform Your <span className="text-blue-600">Enterprise</span>?
                        </DialogTitle>
                        <p className="text-gray-600 text-center mt-2">
                            Fill out the form below and our advisors will get back to you.
                        </p>
                    </DialogHeader>
                    <LeadForm />
                </div>
            </DialogContent>
        </Dialog>
    );
}
