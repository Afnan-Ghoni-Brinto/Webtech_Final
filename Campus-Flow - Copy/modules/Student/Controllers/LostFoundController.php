<?php
class LostFoundController extends Controller
{
    public function index()
    {
        $lostFoundModel = new LostFound($this->conn);
        $items = $lostFoundModel->getOpenReports();

        $lostCount = 0;
        foreach ($items as $item) {
            if ($item['reportType'] === 'Lost') {
                $lostCount++;
            }
        }

        $this->view('lost-found', [
            'pageTitle' => 'Lost & Found',
            'styles' => ['css/student.css', 'css/lost-found.css'],
            'scripts' => ['js/lost-found.js'],
            'items' => $items,
            'lostCount' => $lostCount,
            'foundCount' => count($items) - $lostCount
        ]);
    }

    public function report()
    {
        $lostFoundModel = new LostFound($this->conn);
        $data = [
            'reportType' => $this->post('reportType'),
            'itemName' => $this->post('itemName'),
            'location' => $this->post('location'),
            'lfDate' => $this->post('lfDate'),
            'description' => $this->post('description')
        ];
        $error = $lostFoundModel->validate($data);

        if ($error !== '') {
            $this->setMessage($error, 'error');
        } elseif ($lostFoundModel->create($this->studentID, $data)) {
            $this->setMessage('Your item report has been submitted successfully.');
        } else {
            $this->setMessage('Your report could not be submitted. Please try again.', 'error');
        }

        $this->redirect('lost-found');
    }
}
