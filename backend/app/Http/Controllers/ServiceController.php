<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreServiceRequest;
use App\Models\Service;

class ServiceController extends Controller
{
    public function index()
    {
        return Service::all();
    }

    public function store(StoreServiceRequest $request)
    {
        return Service::create($request->validated());
    }

    public function update(StoreServiceRequest $request, int $id)
    {
        $service = Service::findOrFail($id);
        $service->update($request->validated());

        return $service;
    }

    public function destroy(int $id)
    {
        Service::findOrFail($id)->delete();

        return response()->json(['message' => 'Service supprime.']);
    }
}
