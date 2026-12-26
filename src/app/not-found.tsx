import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "480px" }}>
        <p className="eyebrow">404 · Page Not Found</p>
        <h1 className="sectionTitle" style={{ marginBottom: "0.75rem" }}>
          This route doesn&apos;t exist.
        </h1>
        <p className="sectionLead" style={{ marginBottom: "2rem" }}>
          Head back to the TechSMG studio home page or jump straight to our
          project query builder.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btnPrimary">
            Back to Home
          </Link>
          <Link href="/#query" className="btnSecondary">
            Start a Query
          </Link>
        </div>
      </div>
    </main>
  );
}
