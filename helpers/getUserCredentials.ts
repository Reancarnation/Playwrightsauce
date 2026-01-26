import { UserRole } from "./users";
import { requireEnv } from "./requireEnv";

type Credentials = {
  username: string;
  password: string;
};

export function getUserCredentials(role: UserRole): Credentials {
  switch (role) {
    case "standard_user":
      return {
        username: requireEnv("STANDARD_USER"),
        password: requireEnv("PASSWORD"),
      };

    case "locked_out_user":
      return {
        username: requireEnv("LOCKED_OUT_USER"),
        password: requireEnv("PASSWORD"),
      };

    case "problem_user":
      return {
        username: requireEnv("PROBLEM_USER"),
        password: requireEnv("PASSWORD"),
      };

    case "performance_glitch_user":
      return {
        username: requireEnv("PERFORMANCE_GLITCH_USER"),
        password: requireEnv("PASSWORD"),
      };

    default:
      throw new Error(`Unknown user role: ${role}`);
  }
}