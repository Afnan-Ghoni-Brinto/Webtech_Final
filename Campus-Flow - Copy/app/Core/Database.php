
<?php

class Database
{
    private static $connection = null;

    public static function connect()
    {
        if (self::$connection === null) {

            require __DIR__ . '/../../config/database.php';

            self::$connection = $conn;
        }

        return self::$connection;
    }
}
