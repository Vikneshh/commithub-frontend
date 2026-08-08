const tiers = {
  gold: {
    id: "gold",
    label: "Gold",
    emoji: "🥇",
    tick: "text-warning",
    ring: "ring-warning/70",
    chip: "border-warning/40 bg-warning/15 text-warning",
    card: "border-warning/40",
    glow: "from-warning/20 to-transparent",
  },
  silver: {
    id: "silver",
    label: "Silver",
    emoji: "🥈",
    tick: "text-info",
    ring: "ring-info/70",
    chip: "border-info/40 bg-info/15 text-info",
    card: "border-info/40",
    glow: "from-info/20 to-transparent",
  },
};

export const getMembership = (user) => {
  const type = String(user?.membershipType || "").toLowerCase();
  const isPremium = Boolean(user?.isPremium ?? (type && type !== "none"));

  if (!isPremium) return { isPremium: false, tier: null };

  return { isPremium: true, tier: tiers[type] || tiers.silver };
};

export const isGold = (user) => getMembership(user).tier?.id === "gold";
