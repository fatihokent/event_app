<?php

namespace App\Http\Controllers;

use App\Models\QuoteRequest;
use Illuminate\Http\Request;

class QuoteRequestController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required',
            'email' => 'required|email',
            'message' => 'required',
            'phone' => 'required',
            'event_date' => 'required',
            'service_id' => 'nullable'
        ]);

        return QuoteRequest::create($data);
    }

    public function index()
    {
        return QuoteRequest::with('service')->latest()->get();
    }

    public function updateStatus($id, Request $request)
    {
        $quote = QuoteRequest::findOrFail($id);
        $quote->status = $request->status;
        $quote->save();

        return $quote;
    }
    public function destroy($id)
    {
        return QuoteRequest::destroy($id);
    }
}
