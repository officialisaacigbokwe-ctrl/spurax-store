const CONTACT_EMAIL = "spurax.store@gmail.com";

export default function DataDeletionPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold">Delete your data</h1>
      <p className="mt-4 leading-7 text-gray-600">
        To delete your Spurax Global Marketplace account and data, email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-black underline">
          {CONTACT_EMAIL}
        </a>{" "}
        from the address on your account, with the subject
        &quot;Delete my account&quot;.
      </p>
      <p className="mt-4 leading-7 text-gray-600">
        We will confirm your request and delete your data within 30 days.
        Some records, such as payment history, may be kept where the law
        requires it.
      </p>
    </main>
  );
}