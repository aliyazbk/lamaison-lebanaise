<?php

namespace App\Http\Controllers\Api;


use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\JsonResponse;

class MenuController extends Controller
{
    /**
     * Get featured categories for the homepage.
     */
    public function featuredCategories(): JsonResponse
    {
        $categories = Category::query()
            ->where('is_featured', true)
            ->orderBy('sort_order')
            ->get()
            ->map(function (Category $category) {
                return [
                    'id' => $category->id,
                    'name' => $category->name,
                    'description' => $category->description,
                    'image_url' => $category->image_url,
                ];
            });

        return response()->json([
            'success' => true,
            'data' => $categories,
        ]);
    }

    /**
     * Get the complete menu.
     */
    public function index(): JsonResponse
    {
        $categories = Category::query()
            ->with([
                'menuItems' => function ($query) {
                    $query->where('is_available', true)
                        ->orderBy('sort_order');
                },
            ])
            ->orderBy('sort_order')
            ->get()
            ->map(function (Category $category) {
                return [
                    'id' => $category->id,
                    'name' => $category->name,
                    'description' => $category->description,
                    'image_url' => $category->image_url,

                    'items' => $category->menuItems->map(
                        function ($item) {
                            return [
                                'id' => $item->id,
                                'name' => $item->name,
                                'description' => $item->description,
                                'price' => $item->price,
                                'image_url' => $item->image_url,
                            ];
                        }
                    ),
                ];
            });

        return response()->json([
            'success' => true,
            'data' => $categories,
        ]);
    }
}

