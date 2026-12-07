export const getAvatarUrl = (userId, avatarStyle = "male") => {
    const tags=avatarStyle === "female" ? "hairLength:long,!facialHair" : "hairLength:short";
    return `https://api.dicebear.com/11.x/adventurer/svg?seed=${encodeURIComponent(userId)}&tags=${encodeURIComponent(tags)}`;
};
