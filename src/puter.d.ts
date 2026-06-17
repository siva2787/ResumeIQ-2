declare const puter: {
  auth: {
    isSignedIn: () => Promise<boolean>;
    signIn: () => Promise<void>;
    signOut: () => Promise<void>;
    getUser: () => Promise<{ username: string; email?: string }>;
  };
  fs: {
    upload: (files: File[]) => Promise<{ path: string }[]>;
    delete: (path: string) => Promise<void>;
  };
  ai: {
    chat: (
      messages: any[],
      options?: { model?: string }
    ) => Promise<{
      message: {
        content: string | Array<{ text: string; type?: string }>;
      };
    }>;
  };
};
