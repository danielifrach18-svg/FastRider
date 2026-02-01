import db from "../config/db.config";
import logger from "../config/logger";
import { PARK_CONFIG } from "../config/park.config";
import { FastRiderSlot } from "../fastRider/models/fastRiderSlot.model";
import { Area, Venue } from "../models";

const { DAILY_TICKET_GOAL, SLOT_INTERVAL_MINUTES, OPENING_HOUR, CLOSING_HOUR } =
  PARK_CONFIG.FAST_RIDER;

const generateSlotsData = (venueId: string) => {
  const totalSlots =
    ((CLOSING_HOUR - OPENING_HOUR) * 60) / SLOT_INTERVAL_MINUTES;
  const capacity = Math.floor(DAILY_TICKET_GOAL / totalSlots);

  return Array.from({ length: totalSlots }, (_, i) => {
    const startTime = new Date();
    startTime.setHours(OPENING_HOUR, i * SLOT_INTERVAL_MINUTES, 0, 0);

    const endTime = new Date(startTime);
    endTime.setMinutes(startTime.getMinutes() + SLOT_INTERVAL_MINUTES);

    return {
      venueId,
      startTime,
      endTime,
      capacity,
      remainingTickets: capacity,
    };
  });
};

export const seedDatabase = async () => {
  if ((await Area.count()) > 0) return;

  const t = await db.sequelize.transaction();
  try {
    const areasData = PARK_CONFIG.AREAS.map((name) => ({ name }));
    const createdAreas = await Area.bulkCreate(areasData, { transaction: t });

    const venues = await Venue.bulkCreate(
      [
        {
          name: "Monkey Coaster",
          type: "attraction",
          waitTime: 15,
          rating: 4.5,
          areaId: createdAreas[0].id,
          isFastRiderSupported: true,
        },
        {
          name: "Banana Shake",
          type: "food_stand",
          waitTime: 5,
          rating: 4.0,
          areaId: createdAreas[0].id,
          isFastRiderSupported: false,
        },
        {
          name: "High Climb",
          type: "attraction",
          waitTime: 45,
          rating: 5.0,
          areaId: createdAreas[1].id,
          isFastRiderSupported: true,
        },
      ],
      { transaction: t },
    );

    const allSlots = venues
      .filter((v) => v.isFastRiderSupported)
      .flatMap((v) => generateSlotsData(v.id));

    if (allSlots.length > 0) {
      await FastRiderSlot.bulkCreate(allSlots, { transaction: t });
    }

    await t.commit();
    logger.info("Database seeded with config values");
  } catch (error) {
    await t.rollback();
    logger.error("Seed failed:", error);
  }
};
