<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreGalleryRequest;
use App\Models\Gallery;

class GalleryController extends Controller
{
    public function index()
    {
        return Gallery::all();
    }

    public function store(StoreGalleryRequest $request)
    {
        return Gallery::create($request->validated());
    }
}
