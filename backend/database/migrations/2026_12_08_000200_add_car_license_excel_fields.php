<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('car_licenses', function (Blueprint $table): void {
            $table->string('car_type')->nullable();
            $table->string('owner_book_name')->nullable();
            $table->date('previous_expiry_date')->nullable();
            $table->date('extension_date')->nullable();
            $table->date('next_extension_date')->nullable();
            $table->unsignedTinyInteger('license_period')->nullable()->change();
            $table->date('issue_date')->nullable()->change();
            $table->string('office_branch', 150)->nullable()->change();
        });
    }

    public function down(): void
    {
        throw new RuntimeException('Car license dates and owner details require a reviewed recovery plan to preserve recorded data.');
    }
};
