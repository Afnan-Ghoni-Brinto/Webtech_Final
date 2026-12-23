<?php
class FacilityController extends Controller
{
    public function index()
    {
        $facilityModel = new Facility($this->conn);
        $items = $facilityModel->getFacilitiesAndRooms();

        $availableCount = 0;
        $buildings = [];
        foreach ($items as $item) {
            if ($item['itemStatus'] === 'Available') {
                $availableCount++;
            }
            if ($item['buildingName'] && !in_array($item['buildingName'], $buildings, true)) {
                $buildings[] = $item['buildingName'];
            }
        }
        sort($buildings);

        $this->view('facilities-rooms', [
            'pageTitle' => 'Facilities & Rooms',
            'styles' => ['css/student.css', 'css/facilities.css'],
            'scripts' => ['js/facilities.js'],
            'items' => $items,
            'buildings' => $buildings,
            'totalCount' => $this->twoDigits(count($items)),
            'availableCount' => $this->twoDigits($availableCount)
        ]);
    }
}
