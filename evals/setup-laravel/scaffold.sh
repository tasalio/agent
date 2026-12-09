#!/usr/bin/env bash
set -euo pipefail
mkdir -p app/Http/Controllers app/Providers bootstrap config routes public
cat > composer.json <<'J'
{
  "name": "acme/billing",
  "type": "project",
  "require": { "php": "^8.3", "laravel/framework": "^12.0" },
  "autoload": { "psr-4": { "App\\": "app/" } }
}
J
printf '#!/usr/bin/env php\n<?php\n// Laravel artisan\n' > artisan
cat > bootstrap/app.php <<'J'
<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(web: __DIR__.'/../routes/web.php', health: '/up')
    ->withMiddleware(function (Middleware $middleware): void {})
    ->withExceptions(function (Exceptions $exceptions): void {})
    ->create();
J
cat > bootstrap/providers.php <<'J'
<?php

return [
    App\Providers\AppServiceProvider::class,
];
J
cat > app/Providers/AppServiceProvider.php <<'J'
<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void {}

    public function boot(): void {}
}
J
cat > config/services.php <<'J'
<?php

return [
    'postmark' => ['token' => env('POSTMARK_TOKEN')],
];
J
cat > routes/web.php <<'J'
<?php

use Illuminate\Support\Facades\Route;

Route::get('/', fn () => view('welcome'));
Route::post('/invoices', [App\Http\Controllers\InvoiceController::class, 'store']);
J
cat > app/Http/Controllers/InvoiceController.php <<'J'
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class InvoiceController
{
    public function store(Request $request)
    {
        return response()->json(['id' => 1], 201);
    }
}
J
printf 'APP_NAME=Billing\nAPP_ENV=local\nAPP_KEY=\n' > .env.example
printf '/vendor\n.env\n' > .gitignore
git init -q && git add -A && git -c user.name=eval -c user.email=eval@example.com commit -qm init
