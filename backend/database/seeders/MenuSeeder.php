<?php

namespace Database\Seeders;


use App\Models\Category;
use App\Models\MenuItem;
use Illuminate\Database\Seeder;

class MenuSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Mezzés Froids',
                'description' => 'Découvrez nos mezzés froids traditionnels.',
                'image' => null,
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'Mezzés Chauds',
                'description' => 'Nos spécialités libanaises chaudes.',
                'image' => null,
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Grillades',
                'description' => 'Nos grillades traditionnelles libanaises.',
                'image' => null,
                'is_featured' => true,
                'sort_order' => 3,
            ],
        ];

        foreach ($categories as $categoryData) {
            $category = Category::updateOrCreate(
                ['name' => $categoryData['name']],
                $categoryData
            );

            $items = match ($category->name) {
                'Mezzés Froids' => [
                    ['name' => 'Hummus', 'price' => 6.50],
                    ['name' => 'Taboulé', 'price' => 7.00],
                    ['name' => 'Moutabal', 'price' => 6.50],
                ],

                'Mezzés Chauds' => [
                    ['name' => 'Falafel', 'price' => 7.00],
                    ['name' => 'Sambousek', 'price' => 8.00],
                    ['name' => 'Kibbeh', 'price' => 9.00],
                ],

                'Grillades' => [
                    ['name' => 'Kafta', 'price' => 15.00],
                    ['name' => 'Chich Taouk', 'price' => 16.00],
                    ['name' => 'Chawarma', 'price' => 17.00],
                ],

                default => [],
            };

            foreach ($items as $index => $itemData) {
                MenuItem::updateOrCreate(
                    [
                        'category_id' => $category->id,
                        'name' => $itemData['name'],
                    ],
                    [
                        'description' => null,
                        'price' => $itemData['price'],
                        'image' => null,
                        'is_available' => true,
                        'sort_order' => $index + 1,
                    ]
                );
            }
        }
    }
}
