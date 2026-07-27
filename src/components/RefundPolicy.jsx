const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-base-200 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h1 className="text-4xl font-bold mb-6">
              Refund & Cancellation Policy
            </h1>

            <p className="mb-4">
              Last Updated: July 27, 2026
            </p>

            <p>
              This application is primarily intended for demonstration and
              educational purposes.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-2">
              Premium Membership
            </h2>

            <p>
              Premium membership purchases are generally non-refundable once
              activated.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-2">
              Failed Transactions
            </h2>

            <p>
              If an amount is deducted but the premium membership is not
              activated, please contact us. Eligible refunds will be processed
              after verification.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-2">
              Contact
            </h2>

            <p>
              For any payment-related concerns, please contact us through the
              support email available in the application.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;