const core = {
  errors: {
    generic: "Oops! That didn’t work. Try again later.",
  },
};

const auth = {
  signup: {
    accountCreated: "Verification email sent, check your inbox!",
  },
  password: {
    emailSent: "Password reset email sent, check your inbox!",
    passwordChanged: "Password changed successfully!",
  },
  errors: {
    notVerified: "Almost there! Please verify your account via the email we sent you.",
    wrongCredentials: "Oops! Those details don’t seem right.",
  },
};

const admin = {
  password: {
    passwordUpdated: "Password updated successfully!",
  },
};

const media = {
  uploaded: "Media uploaded successfully.",
  errors: {
    upload: "Oops! Something went wrong while uploading the media.",
    delete: "Oops! Something went wrong while deleting this media.",
  },
};


const content = {
  delete: {
    success: "Item deleted successfully!",
    error: "Oops! Something went wrong while deleting this item.",
  },
};

export default { core, auth, content, admin, media };
