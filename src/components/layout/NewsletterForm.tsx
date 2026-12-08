"use client";

export function NewsletterForm() {
  return (
    <form
      className="flex max-w-sm gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: connect to the newsletter provider.
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Email"
        className="min-w-0 flex-1 border border-[#00303D]/25 bg-white px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted focus:border-secondary"
      />
      <button
        type="submit"
        className="rounded-tv bg-[#00303D] px-4 text-sm font-semibold text-white transition-colors hover:bg-secondary"
      >
        Subscribe
      </button>
    </form>
  );
}
