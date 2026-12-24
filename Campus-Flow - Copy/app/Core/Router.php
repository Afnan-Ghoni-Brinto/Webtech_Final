
<?php

class Router
{
    private $routes = [];

    // Register a GET route
    public function get($url, $controller, $method)
    {
        $this->routes['GET'][$this->normalizeUrl($url)] = [
            'controller' => $controller,
            'method' => $method
        ];
    }

    public function post($url, $controller, $method)
{
    $this->routes['POST'][$this->normalizeUrl($url)] = [
        'controller' => $controller,
        'method' => $method
    ];
}

    // Normalize URLs
    private function normalizeUrl($url)
    {
        $url = '/' . trim($url, '/');

        return $url === '/' ? '/' : $url;
    }

    // Match and execute a route
    public function dispatch()
    {
        $url = $_GET['url'] ?? '/';
        $url = $this->normalizeUrl($url);

        $method = $_SERVER['REQUEST_METHOD'];

        if (!isset($this->routes[$method][$url])) {
            http_response_code(404);
            die("404 - Page Not Found");
        }

        $route = $this->routes[$method][$url];

        $controllerName = $route['controller'];
        $controllerMethod = $route['method'];

        $controllerPath = dirname(__DIR__) .
            '/Controllers/' . $controllerName . '.php';

        if (!file_exists($controllerPath)) {
            die("Controller not found: " . $controllerName);
        }

        require_once __DIR__ . '/Controller.php';
        require_once $controllerPath;

        if (!class_exists($controllerName)) {
            die("Controller class not found.");
        }

        $controller = new $controllerName();

        if (!method_exists($controller, $controllerMethod)) {
            die("Controller method not found.");
        }

        $controller->$controllerMethod();
    }
}
