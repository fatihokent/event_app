<?php

namespace Database\Seeders;

use App\Models\Event;
use App\Models\Gallery;
use App\Models\Service;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::updateOrCreate([
            'email' => 'admin@example.com',
        ], [
            'name' => 'Admin User',
            'role' => 'admin',
            'password' => Hash::make('Admin@12345'),
        ]);

        User::updateOrCreate([
            'email' => 'test@example.com',
        ], [
            'name' => 'Test User',
            'role' => 'client',
            'password' => Hash::make('Client@12345'),
        ]);

        Service::query()->delete();
        Event::query()->delete();
        Gallery::query()->delete();

        Service::insert([
            [
                'name' => 'Mariage premium',
                'description' => 'Organisation complete, coordination, decor floral et gestion fournisseurs.',
                'price' => 18000,
                'image' => 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Evenement corporate',
                'description' => 'Seminaire, conference et lancement de produit avec pilotage operationnel.',
                'price' => 22000,
                'image' => 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Soiree privee',
                'description' => 'Conception sur mesure, animation, sonorisation et experience invite premium.',
                'price' => 12000,
                'image' => 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        Event::insert([
            [
                'title' => 'Soiree Gala Caritative 2026',
                'description' => 'Evenement premium pour 450 invites avec scenographie immersive.',
                'date' => '2026-06-18 19:00:00',
                'location' => 'Casablanca - Hyatt Regency',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Summit Innovation Africa',
                'description' => 'Conference business internationale avec ateliers et stands partenaires.',
                'date' => '2026-09-03 09:00:00',
                'location' => 'Rabat - Centre International',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Destination Wedding Luxe',
                'description' => 'Mariage destination sur 3 jours avec coordination complete.',
                'date' => '2026-10-11 16:00:00',
                'location' => 'Marrakech - Palmeraie',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        Gallery::insert([
            [
                'image_url' => 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=80',
                'title' => 'Ceremonie exterieure',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'image_url' => 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80',
                'title' => 'Conference corporate',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'image_url' => 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=80',
                'title' => 'Soiree lounge',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
