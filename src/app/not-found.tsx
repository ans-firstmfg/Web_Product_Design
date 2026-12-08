import Link from "next/link";
export default function NotFound() {
  return (
    <main className="not-found" id="main-content">
      <span className="eyebrow">A LITTLE OFF THE BEATEN PATH</span>
      <h1>
        This page
        <br />
        <em>got curious.</em>
      </h1>
      <p>Let’s get you back to something good.</p>
      <Link className="button button-dark" href="/">
        Back to the portfolio
      </Link>
    </main>
  );
}
