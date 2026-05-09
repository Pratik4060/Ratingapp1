export const getDefaultRoute = (role: string): string => {
  switch (role) {
    case "SYSTEM_ADMIN":
      return "/admin";
    case "STORE_OWNER":
      return "/owner";
    default:
      return "/stores";
  }
};

export const isAuthorized = (
  userRole: string,
  allowedRoles: string[],
): boolean => {
  if (allowedRoles.length === 0) return true;
  return allowedRoles.includes(userRole);
};
