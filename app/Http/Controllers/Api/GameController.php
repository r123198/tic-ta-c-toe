<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Game;
use Illuminate\Http\Request;

class GameController extends Controller
{
    /**
     * Store a new game
     */
    public function store(Request $request)
    {
        $request->validate([
            'moves' => 'required|array',
            'outcome' => 'required|in:win,loss,draw',
            'winner' => 'nullable|string|in:X,O',
        ]);

        $game = Game::create([
            'user_id' => $request->user()->id,
            'moves' => $request->moves,
            'outcome' => $request->outcome,
            'winner' => $request->winner,
        ]);

        return response()->json($game, 201);
    }

    /**
     * Get user's games
     */
    public function index(Request $request)
    {
        $games = $request->user()->games()->orderBy('created_at', 'desc')->get();

        return response()->json($games);
    }
}
