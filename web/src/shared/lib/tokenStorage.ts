let accessToken : string | null = null;

export const tokenStorage = {
  getAccess: () => accessToken,
  setAccess: (token: string) => { accessToken = token; }, 
  clear: () => { accessToken = null; },
};