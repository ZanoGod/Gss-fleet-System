<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('insurance_policies', function (Blueprint $table): void {
            $table->string('policy_number', 100)->nullable()->change();
            $table->string('car_type')->nullable();
            $table->string('owner_book_name')->nullable();
        });
    }

    public function down(): void
    {
        throw new RuntimeException('Insurance policy details require a reviewed recovery plan to preserve recorded data.');
    }
};
