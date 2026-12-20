import { navigateTo } from '../utils/router';

export function NotFoundPage() {
  return (
    <main className="bg-[#FAF3F1] py-24">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8F533B]">
          404 · Route Not Found
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium text-[#231F1E]">
          This page does not exist.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#595350]">
          Return home to view Yassine’s biography, selected ventures, or send a private
          inquiry.
        </p>
        <div className="mt-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="inline-flex min-h-[44px] items-center justify-center bg-[#A66244] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8F5237]"
          >
            Return Home
          </a>
        </div>
      </div>
    </main>
  );
}
