import { getAuth } from "firebase-admin/auth";
import db from "./db";

interface AuthorizedAdmin {
  uid: string;
}

export const requireAdmin = async (
  authorization?: string
): Promise<AuthorizedAdmin | null> => {
  const match = /^Bearer ([^\s]+)$/i.exec(authorization ?? "");
  if (!match) return null;

  void db;

  const decodedToken = await getAuth().verifyIdToken(match[1]);
  if (decodedToken.admin !== true && decodedToken.role !== "admin") {
    return null;
  }

  return { uid: decodedToken.uid };
};
