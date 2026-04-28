<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\QuoteRequestController;
use App\Http\Controllers\ServiceController;

Route::middleware('throttle:10,1')->group(function () {
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login']);
});

Route::middleware('auth.token')->group(function () {
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);
});

// Public read endpoints
Route::get('/events', [EventController::class, 'index']);
Route::get('/services', [ServiceController::class, 'index']);
Route::post('/quotes', [QuoteRequestController::class, 'store'])->middleware('throttle:15,1');
Route::get('/gallery', [GalleryController::class, 'index']);

// Admin-only write/management endpoints
Route::middleware(['auth.token', 'admin.only'])->group(function () {
    Route::post('/events', [EventController::class, 'store']);
    Route::put('/events/{id}', [EventController::class, 'update']);
    Route::delete('/events/{id}', [EventController::class, 'destroy']);

    Route::post('/services', [ServiceController::class, 'store']);
    Route::put('/services/{id}', [ServiceController::class, 'update']);
    Route::delete('/services/{id}', [ServiceController::class, 'destroy']);

    Route::post('/gallery', [GalleryController::class, 'store']);

    Route::get('/quotes', [QuoteRequestController::class, 'index']);
    Route::put('/quotes/{id}/status', [QuoteRequestController::class, 'updateStatus']);
    Route::delete('/quotes/{id}', [QuoteRequestController::class, 'destroy']);
});