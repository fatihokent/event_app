<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $fillable = [
        'name', 'description', 'price', 'image'
    ];
    
    public function quotes()
    {
        return $this->hasMany(QuoteRequest::class);
    }
}
