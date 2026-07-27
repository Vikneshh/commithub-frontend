const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-base-200 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>

            <p className="mb-4">
              Last Updated: July 27, 2026
            </p>

            <p className="mb-6">
              Your privacy is important to us. This Privacy Policy explains how
              we collect, use, and protect your information while using our
              application.
            </p>

            <h2 className="text-2xl font-semibold mt-4 mb-2">
              Information We Collect
            </h2>

            <ul className="list-disc ml-6 space-y-2">
              <li>Name</li>
              <li>Email Address</li>
              <li>Profile Photo (if provided)</li>
              <li>Basic profile information you choose to share</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-2">
              How We Use Your Information
            </h2>

            <ul className="list-disc ml-6 space-y-2">
              <li>Create and manage your account.</li>
              <li>Provide matching and networking features.</li>
              <li>Improve user experience.</li>
              <li>Communicate important service updates.</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-2">
              Payments
            </h2>

            <p>
              Premium membership payments are processed securely through
              Razorpay. We do not store your payment card details on our
              servers.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-2">
              Data Security
            </h2>

            <p>
              We take reasonable security measures to protect your personal
              information. However, no method of transmission over the Internet
              is completely secure.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-2">
              Contact
            </h2>

            <p>
              If you have any questions regarding this Privacy Policy, please
              contact us using the email provided in the application.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;