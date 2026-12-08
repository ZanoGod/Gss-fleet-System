<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        foreach (['cars', 'monthly_cars'] as $tableName) {
            $statuses = $tableName === 'monthly_cars'
                ? ['Available', 'Assigned', 'Maintenance', 'Inactive']
                : ['Available', 'Assigned', 'Maintenance'];

            Schema::table($tableName, function (Blueprint $table) use ($statuses): void {
                $table->string('model_name', 100)->nullable()->change();
                $table->unsignedTinyInteger('seat_capacity')->nullable()->default(null)->change();
                $table->enum('availability_status', $statuses)->nullable()->default(null)->change();
            });
        }
    }

    public function down(): void
    {
        throw new RuntimeException('Optional vehicle details require a reviewed recovery plan before restoring required fields.');
    }
};
