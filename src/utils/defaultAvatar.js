// the placeholder for anyone without a photo, or whose photo won't load. one per
// gender, the svgs are in public/default-avatars and the backend uses the same ones
export const defaultAvatar = (gender) =>
  `/default-avatars/${gender === "male" || gender === "female" ? gender : "other"}.svg`;
