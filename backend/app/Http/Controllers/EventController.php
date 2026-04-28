<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreEventRequest;
use App\Models\Event;

class EventController extends Controller
{
    public function index()
    {
        return Event::all();
    }

    public function store(StoreEventRequest $request)
    {
        return Event::create($request->validated());
    }

    public function update(StoreEventRequest $request, int $id)
    {
        $event = Event::findOrFail($id);
        $event->update($request->validated());

        return $event;
    }

    public function destroy(int $id)
    {
        Event::findOrFail($id)->delete();

        return response()->json(['message' => 'Evenement supprime.']);
    }
}
