<?php
// Base model: common database functions used by all other models.
class Model
{
    protected $conn;
    protected $errorCode = 0;

    public function __construct($conn)
    {
        $this->conn = $conn;
    }

    // Run a SELECT query and return all rows as an array.
    protected function fetchAll($sql, $types = '', $values = [])
    {
        $stmt = $this->conn->prepare($sql);
        if ($types !== '') {
            $stmt->bind_param($types, ...$values);
        }
        $stmt->execute();
        $rows = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        $stmt->close();

        return $rows;
    }

    // Run a SELECT query and return the first row, or null if there is none.
    protected function fetchOne($sql, $types = '', $values = [])
    {
        $rows = $this->fetchAll($sql, $types, $values);
        return $rows[0] ?? null;
    }

    // Run a "SELECT COUNT(*) AS total" query and return the number.
    protected function fetchCount($sql, $types = '', $values = [])
    {
        $row = $this->fetchOne($sql, $types, $values);
        return (int) $row['total'];
    }

    // Run an INSERT or UPDATE query.
    // Returns the number of affected rows, or false if the query failed.
    protected function execute($sql, $types, $values)
    {
        $this->errorCode = 0;

        // PHP 8.1+ throws an exception when a query fails, so it must be caught.
        try {
            $stmt = $this->conn->prepare($sql);
            $stmt->bind_param($types, ...$values);
            $stmt->execute();
            $affectedRows = $stmt->affected_rows;
            $stmt->close();

            return $affectedRows;
        } catch (mysqli_sql_exception $error) {
            $this->errorCode = $error->getCode();
            return false;
        }
    }

    // True when the last INSERT or UPDATE broke a UNIQUE rule (MySQL error 1062).
    public function isDuplicateError()
    {
        return $this->errorCode === 1062;
    }

    // Check that a date or time string is real, e.g. isValidDate('2026-12-31', 'Y-m-d').
    protected function isValidDate($value, $format)
    {
        $date = DateTime::createFromFormat($format, $value);
        return $date && $date->format($format) === $value;
    }
}
