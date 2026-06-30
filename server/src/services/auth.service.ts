import { Credentials } from "google-auth-library";

class AuthService {

    private tokens: Credentials | null = null;

    saveTokens(tokens: Credentials) {
        console.log("✅ Tokens saved");

        this.tokens = tokens;
    }

    getTokens() {

        console.log("Current Tokens:", this.tokens);

        return this.tokens;
    }
}

export default new AuthService();