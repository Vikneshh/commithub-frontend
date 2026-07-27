const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-base-200 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h1 className="text-4xl font-bold mb-6">
              Terms & Conditions
            </h1>

            <p className="mb-4">
              Last Updated: July 27, 2026
            </p>

            <p>
              By accessing and using this application, you agree to comply with
              these Terms and Conditions.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-2">
              User Responsibilities
            </h2>

            <ul className="list-disc ml-6 space-y-2">
              <li>Provide accurate account information.</li>
              <li>Do not misuse or abuse the platform.</li>
              <li>Respect other users.</li>
              <li>Do not attempt unauthorized access.</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-2">
              Premium Membership
            </h2>

            <p>
              Premium membership provides additional features within the
              application. Features may change or be updated at any time.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-2">
              Account Termination
            </h2>

            <p>
              We reserve the right to suspend or terminate accounts that violate
              these terms.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-2">
              Limitation of Liability
            </h2>

            <p>
              This application is provided on an "as is" basis without
              warranties of any kind.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-2">
              Changes to Terms
            </h2>

            <p>
              We may update these Terms and Conditions periodically. Continued
              use of the application constitutes acceptance of the updated
              terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;