
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login | Campus Flow</title>

    <link rel="stylesheet" href="/Campus-Flow/public/assets/css/common.css">
    <link rel="stylesheet" href="/Campus-Flow/public/assets/css/auth.css">
</head>

<body>
    <main>
        <div class="login-container">
            <div class="login-card">

                <h1>Welcome Back</h1>
                <p>Please login to your account</p>

                <form action="/Campus-Flow/public/index.php?url=login"
                      method="POST">

                    <div>
                        <label for="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter your university email"
                            required
                        >
                    </div>

                    <div class="password-group">
                        <label for="password">Password</label>

                        <div class="password-input-wrapper">
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                required
                            >

                            <button type="button" id="togglePassword"></button>
                        </div>
                    </div>

                    <div class="login-options">
                        <label>
                            <input
                                type="checkbox"
                                id="rememberMe"
                                name="remember"
                            >
                            Remember me
                        </label>

                        <a href="#">Forgot password?</a>
                    </div>

                    <?php if (!empty($error)): ?>
                        <p id="loginMessage" class="error-message">
                            <?= htmlspecialchars($error) ?>
                        </p>
                    <?php else: ?>
                        <p id="loginMessage"></p>
                    <?php endif; ?>

                    <button class="btn-primary" type="submit">
                        Login
                    </button>

                </form>
            </div>
        </div>
    </main>

    <script src="/CampusFlow/public/assets/js/auth.js"></script>
</body>
</html>
