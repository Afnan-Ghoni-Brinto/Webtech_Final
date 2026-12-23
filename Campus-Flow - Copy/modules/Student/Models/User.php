<?php
class User extends Model
{
    public function findById($userID)
    {
        return $this->fetchOne(
            "SELECT u.userID, u.userName, u.email, u.accountStatus,
                    r.roleName, d.departmentName
             FROM Users u
             LEFT JOIN Roles r ON u.roleID = r.roleID
             LEFT JOIN Department d ON u.departmentID = d.departmentID
             WHERE u.userID = ?",
            'i',
            [$userID]
        );
    }

    // Returns an error message, or an empty string when the data is valid.
    public function validateProfile($fullName, $email)
    {
        if (mb_strlen($fullName) < 3 || mb_strlen($fullName) > 100) {
            return 'Please enter a name between 3 and 100 characters.';
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 150) {
            return 'Please enter a valid email address.';
        }
        return '';
    }

    public function updateProfile($userID, $fullName, $email)
    {
        return $this->execute(
            "UPDATE Users SET userName = ?, email = ? WHERE userID = ?",
            'ssi',
            [$fullName, $email, $userID]
        ) !== false;
    }
}
