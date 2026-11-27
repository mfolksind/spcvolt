import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Background Image */}
      <div className="bg" aria-hidden="true" />

      {/* Page Content */}
      <div className="page">
        {/* Brand */}
        <header className="brand">
          <Image
            src="/logo.png"
            alt="Shivpriya Cables logo"
            width={300}
            height={101}
            priority
          />
        </header>

        {/* Main Section */}
        <main>
          <h1>
            COMING
            <span>SOON</span>
          </h1>

          <p>
          For more Inquiry send us a email. 
          </p>

          <div className="actions">
            <a className="btn primary" href="mailto:info@spcvolt.com">
            info@spcvolt.com
            </a>

          </div>
        </main>

        {/* Footer */}
      </div>
    </>
  );
}
