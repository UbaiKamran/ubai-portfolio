import { AskPage } from "@/components/ask-page";
import { Title } from "@/components/motion";

/** Needs scripts, so it is hidden when they are off (see globals.css). */
export function AskSection() {
  return (
    <section id="ask" className="needs-scripts bg-wall py-24 sm:py-32" aria-labelledby="ask-title">
      <div className="wrap">
        <div className="grid gap-x-14 gap-y-6 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <Title id="ask-title">Ask this page</Title>
          <p data-reveal className="max-w-[56ch] text-lg">
            My projects show where their answers come from, so this page does too. Ask something about me and it finds
            the lines that answer you. It’s a keyword search in your browser, with no AI model, and nothing you type is
            sent anywhere.
          </p>
        </div>
        <AskPage />
      </div>
    </section>
  );
}
