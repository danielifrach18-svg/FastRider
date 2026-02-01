import { FastRiderSlot, FastRiderTicket, Venue } from "../../models/index";
import { Op } from "sequelize";
import db from "../../config/db.config";

export const bookFastRiderTicket = async (userId: string, venueId: string) => {
  return await db.sequelize.transaction(async (t) => {
    const activeTicket = await FastRiderTicket.findOne({
      where: { userId, status: "active" },
      transaction: t,
    });
    if (activeTicket)
      throw new Error("User already has an active FastRider ticket");

    const venue = await Venue.findByPk(venueId, { transaction: t });
    if (!venue?.isFastRiderSupported)
      throw new Error("Venue does not support FastRider");

    const now = new Date();
    const slot = await FastRiderSlot.findOne({
      where: {
        venueId,
        startTime: { [Op.gt]: now },
        remainingTickets: { [Op.gt]: 0 },
      },
      order: [["startTime", "ASC"]],
      transaction: t,
      lock: t.LOCK.UPDATE,
    });

    if (!slot) throw new Error("No available slots for this venue today");

    const ticket = await FastRiderTicket.create(
      { userId, slotId: slot.id, status: "active" },
      { transaction: t },
    );

    await slot.decrement("remainingTickets", { by: 1, transaction: t });

    return ticket;
  });
};
