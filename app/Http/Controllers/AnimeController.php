<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Inertia\Response;

class AnimeController extends Controller
{
public function index(): Response
{
    try {
        $response = Http::timeout(6)->get('https://api.jikan.moe/v4/top/anime?type=ona', [
            'filter' => 'airing',
            'limit' => 6,
        ]);

        if (!$response->successful()) {
            \Log::error('API Jikan Gagal: ' . $response->status());
        }

        $animeData = $response->successful() ? $response->json('data') : [];

        return Inertia::render('welcome', [
            'trendingAnime' => $animeData,
        ]);
    } catch (\Exception $e) {
        \Log::error('Error Fetching: ' . $e->getMessage());
        return Inertia::render('welcome', [
            'trendingAnime' => [],
        ]);
    }
}
}