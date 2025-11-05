import { Controller, Get, Param, NotFoundException, ParseIntPipe } from '@nestjs/common';

@Controller('cars')
export class CarsController {

    private cars = [
        { id: 1, brand: 'Toyota', model: 'Corolla' },
        { id: 2, brand: 'Honda', model: 'Civic' },
        { id: 3, brand: 'Ford', model: 'Mustang' },
    ];

    @Get()
    getAllCars() {
        return this.cars;
    }

    @Get(':id')
    getCarById(@Param('id', ParseIntPipe) id: string) {
        console.log({ id });

        const car = this.cars.find(car => car.id === parseInt(id));

        console.log({ car });

        if (!car) {
            throw new NotFoundException(`Car with id ${id} not found`);
        }

        return car;
    }
}
