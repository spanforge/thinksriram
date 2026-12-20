"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap section">
      <h1>We couldn’t load this page.</h1>
      <button className="button" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
