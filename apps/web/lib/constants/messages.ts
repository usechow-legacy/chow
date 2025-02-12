const core = {
  errors: {
    generic: "Oops! That didn’t work. Try again later.",
  },
};

const auth = {
  signup: {
    accountCreated: "Verification email sent, check your inbox!",
  },
  errors: {
    notVerified: "Almost there! Please verify your account via the email we sent you.",
    wrongCredentials: "Oops! Those details don’t seem right.",
  },
};

export default { core, auth };
