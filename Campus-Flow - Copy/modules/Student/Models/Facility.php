<?php
class Facility extends Model
{
    // Campus facilities together with the rooms that are not part of a facility.
    public function getFacilitiesAndRooms()
    {
        return $this->fetchAll(
            "SELECT
                'facility' AS itemType,
                f.facilityName AS itemName,
                f.facilityDescription AS itemDescription,
                f.facilityStatus AS itemStatus,
                f.contactEmail,
                r.roomNumber,
                r.floor,
                r.capacity,
                r.roomType,
                b.buildingName,
                (
                    SELECT GROUP_CONCAT(
                        CASE WHEN h.isClosed = 1 THEN CONCAT(h.dayOfWeek, ': Closed')
                             ELSE CONCAT(h.dayOfWeek, ': ', TIME_FORMAT(h.opensAt, '%h:%i %p'),
                                         ' - ', TIME_FORMAT(h.closesAt, '%h:%i %p'))
                        END
                        ORDER BY FIELD(h.dayOfWeek, 'Monday', 'Tuesday', 'Wednesday',
                                       'Thursday', 'Friday', 'Saturday', 'Sunday')
                        SEPARATOR '; '
                    )
                    FROM FacilityOpeningHours h
                    WHERE h.facilityID = f.facilityID
                ) AS openingHours
             FROM CampusFacility f
             LEFT JOIN Rooms r ON f.roomID = r.roomID
             LEFT JOIN Building b ON r.buildingID = b.buildingID

             UNION ALL

             SELECT
                'room' AS itemType,
                CONCAT(r.roomType, ' - ', r.roomNumber) AS itemName,
                CONCAT('Room ', r.roomNumber, ', floor ', r.floor,
                       '. Capacity: ', r.capacity, ' people.') AS itemDescription,
                r.roomStatus AS itemStatus,
                NULL AS contactEmail,
                r.roomNumber,
                r.floor,
                r.capacity,
                r.roomType,
                b.buildingName,
                NULL AS openingHours
             FROM Rooms r
             INNER JOIN Building b ON r.buildingID = b.buildingID
             WHERE NOT EXISTS (
                SELECT 1 FROM CampusFacility f WHERE f.roomID = r.roomID
             )
             ORDER BY buildingName, itemName"
        );
    }
}
