
<?php

class Controller
{
    protected function view($view, $data = [])
    {
        $viewPath = __DIR__ . '/../Views/' . $view . '.php';

        if (!file_exists($viewPath)) {
            die("View not found: " . $view);
        }

        extract($data);

        require $viewPath;
    }

    protected function redirect($url)
    {
        header("Location: " . $url);
        exit;
    }
}
