
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\MenuController;

Route::get('/categories/featured', [
    MenuController::class,
    'featuredCategories',
]);

Route::get('/menu', [
    MenuController::class,
    'index',
]);
