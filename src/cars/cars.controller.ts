import { Controller, Get, Param, NotFoundException, ParseIntPipe } from '@nestjs/common';
import { CarsService } from './cars.service';

@Controller('cars')
export class CarsController {

    constructor(
        private readonly carsService: CarsService,
    ) { }

    // @Get()
    // getAllCars() {
    //     return this.cars;
    // }
    @Get()
    getAllCars() {
        return this.carsService.findAll();
    }

    @Get(':id')
    getCarById(@Param('id', ParseIntPipe) id: string) {
        console.log({ id });

        const car = this.carsService.findOneById(parseInt(id));

        console.log({ car });

        if (!car) {
            throw new NotFoundException(`Car with id ${id} not found`);
        }

        return car;
    }
}
