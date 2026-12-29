import type { NextFunction, Response } from "express";
import type { IAuthenticatedRequest } from "../@types/index.d.ts";
import { getAuthenticatedUser } from "../controllers/utils.ts";

// --------------------------------
// middleware : le compte connecté existe-t-il encore, est-il actif ? → sinon 401 ou 403
// à placer entre isConnected et checkRoles
// Le jeton reste valide 24 h, même si le compte a changé depuis la connexion :
// on relit donc le compte en BDD, et son rôle actuel remplace celui du jeton
// --------------------------------
export async function isActiveAccount(
  req: IAuthenticatedRequest,
  _res: Response,
  next: NextFunction,
) {
  // compte supprimé → 401, compte désactivé → 403 (erreurs lancées par getAuthenticatedUser)
  const account = await getAuthenticatedUser(req);
  req.userRole = account.role;

  next();
}
