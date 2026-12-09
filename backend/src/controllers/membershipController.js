import {
  getMemberships,
  getMembershipBySlug,
} from "../model/membershipModel.js";
import { updateUserMembership } from "../model/userModel.js";
import { AppError } from "../utils/AppError.js";

export async function listMemberships(req, res) {
  const memberships = await getMemberships();
  res.json({ count: memberships.length, memberships });
}

export async function subscribeMembership(req, res) {
  const { tier_slug } = req.body ?? {};
  if (!tier_slug || typeof tier_slug !== "string") {
    throw new AppError("tier_slug is required", 400);
  }

  const tier = await getMembershipBySlug(tier_slug.trim());
  if (!tier) {
    throw new AppError("Membership tier not found", 404);
  }

  const user = await updateUserMembership(req.userId, tier.slug);
  res.json({
    message: `Subscribed to ${tier.name}`,
    membership: tier,
    user,
  });
}
