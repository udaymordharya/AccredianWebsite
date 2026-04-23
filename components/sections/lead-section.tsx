import { Container } from "@/components/layout/container";
import LeadForm from "@/components/cards/lead";

export function LeadSection() {
    return (
        <section id="lead-form" className="py-12 md:py-20 bg-gray-50 border-t border-gray-200">
            <Container>
                <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                            Ready to Transform Your <span className="text-blue-600">Enterprise</span>?
                        </h2>
                        <p className="text-gray-600">
                            Fill out the form below and our advisors will get back to you with a customized training solution.
                        </p>
                    </div>

                    <LeadForm />
                </div>
            </Container>
        </section>
    );
}
