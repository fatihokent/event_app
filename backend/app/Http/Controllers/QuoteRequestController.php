<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreQuoteRequest;
use App\Http\Requests\UpdateQuoteStatusRequest;
use App\Models\QuoteRequest;
use Illuminate\Http\Request;

class QuoteRequestController extends Controller
{
    public function store(StoreQuoteRequest $request)
    {
        $data = $request->validated();
        $data['status'] = QuoteRequest::STATUS_PENDING;
        $data['user_id'] = $request->user()?->id;

        return QuoteRequest::create($data);
    }

    public function index(Request $request)
    {
        $query = QuoteRequest::with('service')->latest();

        $status = $request->query('status');
        if ($status && in_array($status, QuoteRequest::ALLOWED_STATUSES, true)) {
            $query->where('status', $status);
        }

        $search = trim((string) $request->query('search', ''));
        if ($search !== '') {
            $query->where(function ($subQuery) use ($search) {
                $subQuery
                    ->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%");
            });
        }

        $perPage = min(max((int) $request->query('per_page', 20), 1), 100);

        return $query->limit($perPage)->get();
    }

    public function updateStatus($id, UpdateQuoteStatusRequest $request)
    {
        $quote = QuoteRequest::findOrFail($id);
        $nextStatus = $request->validated()['status'];

        if (! $quote->canTransitionTo($nextStatus)) {
            return response()->json([
                'message' => "Transition de statut invalide: {$quote->status} -> {$nextStatus}",
            ], 422);
        }

        $quote->status = $nextStatus;
        $quote->save();

        return $quote->load('service');
    }

    public function destroy($id)
    {
        return QuoteRequest::destroy($id);
    }
}
