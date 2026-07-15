<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('portfolios', function (Blueprint $table) {
            // Repeatable image blocks (each: up to 4 images + a description)
            if (!Schema::hasColumn('portfolios', 'image_blocks')) {
                $table->longText('image_blocks')->nullable()->after('content');
            }
            // Additional thumbnails referenced by the existing store/update code
            if (!Schema::hasColumn('portfolios', 'thumbnail_image_2')) {
                $table->string('thumbnail_image_2', 255)->nullable()->after('thumbnail_image');
            }
            if (!Schema::hasColumn('portfolios', 'thumbnail_image_3')) {
                $table->string('thumbnail_image_3', 255)->nullable()->after('thumbnail_image_2');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('portfolios', function (Blueprint $table) {
            $table->dropColumn(['image_blocks', 'thumbnail_image_2', 'thumbnail_image_3']);
        });
    }
};
