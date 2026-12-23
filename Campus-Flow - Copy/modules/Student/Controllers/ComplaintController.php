<?php
class ComplaintController extends Controller
{
    public function index()
    {
        $complaintModel = new Complaint($this->conn);
        $complaints = $complaintModel->getByStudent($this->studentID);
        $resolvedCount = 0;

        foreach ($complaints as $key => $complaint) {
            if ($complaint['complaintStatus'] === 'Resolved') {
                $resolvedCount++;
            }
            $complaints[$key]['title'] = $complaintModel->getTitle($complaint);
        }

        $this->view('complaints', [
            'pageTitle' => 'Complaints',
            'styles' => ['css/student.css', 'css/complaints.css'],
            'scripts' => ['js/complaints.js'],
            'categories' => $complaintModel->categories,
            'complaints' => $complaints,
            'openCount' => $complaintModel->countActive($this->studentID),
            'resolvedCount' => $resolvedCount
        ]);
    }

    public function submit()
    {
        $complaintModel = new Complaint($this->conn);
        $data = [
            'title' => $this->post('title'),
            'category' => $this->post('category'),
            'location' => $this->post('location'),
            'description' => $this->post('description')
        ];
        $error = $complaintModel->validate($data);

        if ($error !== '') {
            $this->setMessage($error, 'error');
        } elseif ($complaintModel->create($this->studentID, $data)) {
            $this->setMessage('Your complaint has been submitted successfully.');
        } else {
            $this->setMessage('Your complaint could not be submitted. Please try again.', 'error');
        }

        $this->redirect('complaints');
    }
}
