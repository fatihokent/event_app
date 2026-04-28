<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuoteRequest extends Model
{
    public const STATUS_PENDING = 'pending';
    public const STATUS_REVIEWED = 'reviewed';
    public const STATUS_APPROVED = 'approved';
    public const STATUS_REJECTED = 'rejected';

    public const ALLOWED_STATUSES = [
        self::STATUS_PENDING,
        self::STATUS_REVIEWED,
        self::STATUS_APPROVED,
        self::STATUS_REJECTED,
    ];

    protected $fillable = [
        'name',
        'email',
        'message',
        'status',
        'event_date',
        'phone',
        'service_id',
        'user_id'
    ];

    public function service()
    {
        return $this->belongsTo(Service::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function canTransitionTo(string $nextStatus): bool
    {
        $transitions = [
            self::STATUS_PENDING => [self::STATUS_REVIEWED, self::STATUS_APPROVED, self::STATUS_REJECTED],
            self::STATUS_REVIEWED => [self::STATUS_APPROVED, self::STATUS_REJECTED],
            self::STATUS_APPROVED => [],
            self::STATUS_REJECTED => [],
        ];

        $current = $this->status ?: self::STATUS_PENDING;

        if ($current === $nextStatus) {
            return true;
        }

        return in_array($nextStatus, $transitions[$current] ?? [], true);
    }
}
