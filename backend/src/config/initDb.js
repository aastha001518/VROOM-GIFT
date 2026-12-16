import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../model/userModel.js";
import { createEventsTable, seedEvents } from "../model/eventModel.js";
import {
  createMerchandiseTable,
  seedMerchandise,
} from "../model/merchandiseModel.js";
import {
  createMembershipsTable,
  seedMemberships,
} from "../model/membershipModel.js";
import { createBookingsTable } from "../model/bookingModel.js";
import { createGiftsTable } from "../model/giftModel.js";
import { seedAdmin } from "./seedAdmin.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();

  await createUsersTable();
  await createEventsTable();
  await createMerchandiseTable();
  await createMembershipsTable();
  await createBookingsTable();
  await createGiftsTable();

  await seedEvents();
  await seedMerchandise();
  await seedMemberships();
  await seedAdmin();
}
