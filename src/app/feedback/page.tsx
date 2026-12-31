import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { RequestForm } from "@/components/shared/request-form";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { feedbackRequests } from "@/data/requests";

export const metadata: Metadata = { title: "Feedback", description: "Suggestions, complaints and corrections for MSSN EKSU." };

export default function FeedbackPage() {
  return (
    <>
      <PageHero title="Tell us straight" lead="A Society that serves students has to hear from them, including when it gets something wrong." />
      <section className="bg-white"><div className="mx-auto max-w-[46rem] px-5 pb-24 pt-12 md:pb-32 md:pt-16">
        <h2 className="sr-only">Your feedback</h2>
        <RequestForm kinds={feedbackRequests} legend="What kind of feedback?" />
        <p className="mt-10 border-t border-line pt-6 text-muted">This is not anonymous. WhatsApp shows your number and email shows your address, even if you leave your name out.</p>
        <ConfirmNote className="mt-6">Who handles complaints, and how soon people should expect a reply.</ConfirmNote>
      </div></section>
    </>
  );
}
