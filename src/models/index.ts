import { User } from "../user/models/user.model";
import { Area } from "../park/models/area.model";
import { Venue } from "../park/models/venue.model";
import { FastRiderSlot } from "../fastRider/models/fastRiderSlot.model";
import { FastRiderTicket } from "../fastRider/models/fastRiderTicket.model";

Area.hasMany(Venue, { foreignKey: "areaId", as: "venues" });
Venue.belongsTo(Area, { foreignKey: "areaId", as: "area" });

Venue.hasMany(FastRiderSlot, { foreignKey: "venueId" });
FastRiderSlot.belongsTo(Venue, { foreignKey: "venueId" });

User.hasMany(FastRiderTicket, { foreignKey: "userId" });
FastRiderTicket.belongsTo(User, { foreignKey: "userId" });

FastRiderSlot.hasMany(FastRiderTicket, { foreignKey: "slotId" });
FastRiderTicket.belongsTo(FastRiderSlot, { foreignKey: "slotId" });

export { User, Area, Venue, FastRiderSlot, FastRiderTicket };
