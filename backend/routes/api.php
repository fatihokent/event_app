<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EventController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\QuoteRequestController;
use App\Http\Controllers\ServiceController;

Route::get('/events', [EventController::class, 'index']);
Route::post('/events', [EventController::class, 'store']);

Route::get('/services', [ServiceController::class, 'index']);
Route::post('/services', [ServiceController::class, 'store']);


Route::get('/quotes', [QuoteRequestController::class, 'index']);
Route::post('/quotes', [QuoteRequestController::class, 'store']);
Route::put('/quotes/{id}/status', [QuoteRequestController::class, 'updateStatus']);
Route::delete('/quotes/{id}', [QuoteRequestController::class, 'destroy']);

Route::get('/gallery', [GalleryController::class, 'index']);
Route::post('/gallery', [GalleryController::class, 'store']);