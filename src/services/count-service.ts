import { Cars } from "../entity/Product";

class countService{
    async countCars(filter: string) {
        return await Cars
            .createQueryBuilder("cars")
            .andWhere(filter)
            .getCount();
    }
    async countCarsByName(make: string,  filter: string) {
        return await Cars
            .createQueryBuilder("cars")
            .where("cars.name ILIKE :make", { make: `%${make}%` })
            .andWhere(filter)
            .getCount();
    }
    async countCarsByNameAndModel(make: string, model: string, filter: string) {
        return await Cars
            .createQueryBuilder("cars")
            .where("cars.name ILIKE :make", { make: `%${make}%` })
            .andWhere("cars.name ILIKE :model", { model: `%${model}%` })
            .andWhere(filter)
            .getCount();
    }
    async countCarsByNameAndModelAndYear(make: string, model: string, year: string, filter: string) {
        return await Cars
            .createQueryBuilder("cars")
            .where("cars.name ILIKE :make", { make: `%${make}%` })
            .andWhere("cars.name ILIKE :model", { model: `%${model}%` })
            .andWhere("cars.name ILIKE :year", { year: `%${year}%` })
            .andWhere(filter)
            .getCount();
    }
}

export default new countService();