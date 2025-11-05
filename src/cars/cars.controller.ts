import { Controller, Get, Param, NotFoundException, ParseIntPipe, Post, Body, Patch, Delete } from '@nestjs/common';
import { CarsService } from './cars.service';
import { ok } from 'assert';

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
    getCarById(@Param('id', ParseIntPipe) id: number) {
        console.log({ id });

        const car = this.carsService.findOneById(id);

        console.log({ car });

        if (!car) {
            throw new NotFoundException(`Car with id ${id} not found`);
        }
        // console.log({ car });

        return car;
    }

    @Post()
    createCar(@Body() body: any) {
        return body;
    }

    @Patch(':id')
    updateCar(@Body() body: any) {
        return body;
    }

    @Delete(':id')
    deleteCar(@Param('id', ParseIntPipe) id: number) {
        return {
            ok: true,
            message: 'Delete car - TODO',
            data: { id },
            method: 'DELETE',
            id,
        };
    }

}
