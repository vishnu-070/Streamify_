export const getAvatarUrl = (userId, avatarStyle) => {
  const tags = avatarStyle === 'female' ? 'hairLength:long,!facialHair' : 'hairLength:short';
  return `https://api.dicebear.com/11.x/adventurer/svg?seed=${encodeURIComponent(userId || 'user')}&tags=${encodeURIComponent(tags)}`;
};
