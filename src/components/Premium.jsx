import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { getErrorMessage } from "../utils/getErrorMessage";

const plans = [
  {
    id: "silver",
    name: "Silver",
    tagline: "For devs getting started",
    price: 499,
    period: "3 months",
    emoji: "🥈",
    accent: "secondary",
    features: [
      "Chat with your connections",
      "100 connection requests / day",
      "Silver badge on your profile",
      "Standard profile visibility",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    tagline: "For devs who ship daily",
    price: 899,
    period: "3 months",
    emoji: "🥇",
    accent: "primary",
    popular: true,
    features: [
      "Everything in Silver",
      "Unlimited connection requests",
      "Gold badge + priority in the feed",
      "See who viewed your profile",
      "Priority support",
    ],
  },
];

const accentClasses = {
  primary: {
    ring: "border-primary ring-2 ring-primary/30",
    text: "text-primary",
    btn: "btn-primary",
    glow: "from-primary/15 to-secondary/10",
    check: "text-primary",
  },
  secondary: {
    ring: "border-base-300",
    text: "text-secondary",
    btn: "btn-outline btn-secondary",
    glow: "from-secondary/10 to-accent/5",
    check: "text-secondary",
  },
};

const CheckIcon = ({ className }) => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
    className={`mt-0.5 h-4 w-4 shrink-0 ${className}`}
  >
    <path
      fillRule="evenodd"
      d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
      clipRule="evenodd"
    />
  </svg>
);

const ActiveMembershipCard = ({ plan }) => {
  const accent = accentClasses[plan.accent];

  return (
    <article
      className={`animate-fade-up card relative mx-auto max-w-2xl overflow-hidden border bg-base-200 shadow-md ${accent.ring}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 -top-24 h-48 bg-linear-to-b ${accent.glow} blur-2xl`}
      />

      <span className="badge badge-success absolute right-4 top-4 font-medium">
        Active
      </span>

      <div className="card-body relative gap-5 p-7">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{plan.emoji}</span>
          <div>
            <h2 className={`text-2xl font-bold ${accent.text}`}>
              {plan.name} membership
            </h2>
            <p className="mt-1 text-sm text-base-content/60">{plan.tagline}</p>
          </div>
        </div>

        <div className="divider my-0" />

        <p className="text-sm font-medium text-base-content/70">
          What you have unlocked
        </p>
        <ul className="grid gap-2.5 text-sm sm:grid-cols-2">
          {plan.features.map((feature) => (
            <li key={feature} className="flex gap-2">
              <CheckIcon className={accent.check} />
              <span className="text-base-content/80">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

const Payment = () => {
  const user = useSelector((store) => store.user);
  const [activeMembership, setActiveMembership] = useState(null);
  const [isCheckingMembership, setIsCheckingMembership] = useState(true);
  const [pendingPlan, setPendingPlan] = useState(null);
  const [error, setError] = useState("");

  const activePlan = plans.find((plan) => plan.id === activeMembership);

  const verifyUserPremium = () =>
    axios
      .get(`${BASE_URL}/payment/verify`, { withCredentials: true })
      .then((res) =>
        setActiveMembership(
          res.data.isPremium ? res.data.membershipType : null,
        ),
      )
      .catch((err) => console.error(err))
      .finally(() => setIsCheckingMembership(false));

  useEffect(() => {
    verifyUserPremium();
  }, []);

  const handleBuy = async (plan) => {
    setError("");
    setPendingPlan(plan.id);
    try {
      const order = await axios.post(
        `${BASE_URL}/payment/create`,
        { membershipType: plan.id },
        { withCredentials: true },
      );

      const { keyId, currency, amount, orderId, notes } = order.data;

      // Open Razorpay Checkout
      const options = {
        key: keyId,
        amount,
        currency,
        name: "CommitHub",
        description: "Where developers connect, one click at a time.",
        order_id: orderId,
        prefill: {
          name: `${notes.firstName}  ${notes.lastName}`,
          email: `${notes.email}`,
        },
        theme: {
          color: "#F37254",
        },
        // On successful payment on the opened dialog means this handler function will be called or else it wont
        handler: verifyUserPremium,
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      setError(getErrorMessage(err));
    } finally {
      setPendingPlan(null);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <header className="animate-fade-up mb-10 text-center">
        <span className="badge badge-ghost mb-4 gap-1">✨ Membership</span>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {activePlan ? (
            <>
              You&apos;re a{" "}
              <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                {activePlan.name}
              </span>{" "}
              member
            </>
          ) : (
            <>
              Upgrade your{" "}
              <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                CommitHub
              </span>{" "}
              experience
            </>
          )}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-base-content/70">
          {user?.firstName ? `Hey ${user.firstName}! ` : ""}
          {activePlan
            ? `Your ${activePlan.name} membership is active — everything below is already unlocked for you.`
            : "Pick a plan and unlock chat, unlimited requests and a badge that makes your profile stand out."}
        </p>
      </header>

      {error && (
        <div role="alert" className="alert alert-error mb-6">
          <span>{error}</span>
        </div>
      )}

      {isCheckingMembership ? (
        <div className="flex justify-center py-16">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : activePlan ? (
        <ActiveMembershipCard plan={activePlan} />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {plans.map((plan, index) => {
            const accent = accentClasses[plan.accent];
            const isPlanPending = pendingPlan === plan.id;

            return (
              <article
                key={plan.id}
                style={{ animationDelay: `${index * 80}ms` }}
                className={`hover-lift animate-fade-up card relative overflow-hidden border bg-base-200 shadow-md ${accent.ring}`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 -top-24 h-48 bg-linear-to-b ${accent.glow} blur-2xl`}
                />

                {plan.popular && (
                  <span className="badge badge-primary absolute right-4 top-4 font-medium">
                    Most popular
                  </span>
                )}

                <div className="card-body relative h-full gap-5 p-7">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{plan.emoji}</span>
                      <h2 className={`text-xl font-bold ${accent.text}`}>
                        {plan.name}
                      </h2>
                    </div>
                    <p className="mt-1 text-sm text-base-content/60">
                      {plan.tagline}
                    </p>
                  </div>

                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-extrabold tracking-tight">
                      ₹{plan.price}
                    </span>
                    <span className="mb-1 text-sm text-base-content/60">
                      / {plan.period}
                    </span>
                  </div>

                  <ul className="flex flex-1 flex-col gap-2.5 text-sm">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <CheckIcon className={accent.check} />
                        <span className="text-base-content/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handleBuy(plan)}
                    disabled={Boolean(pendingPlan)}
                    className={`btn mt-auto w-full ${accent.btn}`}
                  >
                    {isPlanPending ? (
                      <>
                        <span className="loading loading-spinner loading-sm" />
                        Redirecting…
                      </>
                    ) : (
                      `Get ${plan.name}`
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <p className="mt-8 text-center text-xs text-base-content/50">
        {activePlan
          ? "Thanks for supporting CommitHub. Questions about your membership? See our "
          : "Payments are processed securely. Cancel anytime — see our "}
        <a href="/refund-policy" className="link link-hover text-primary">
          refund policy
        </a>
        .
      </p>
    </section>
  );
};

export default Payment;
